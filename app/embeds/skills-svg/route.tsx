import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { type Icon } from '@/lib/types';
import { technicalSkills } from '@/lib/data/skills';
import { NextResponse } from 'next/server';

/** Built with the site: the logos are fetched once and stored inside the SVG. */
export const dynamic = 'force-static';

function escapeXml(unsafe: string) {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '&':
        return '&amp;';
      case "'":
        return '&apos;';
      case '"':
        return '&quot;';
    }
    return c;
  });
}

function iconUrl({ type, value }: Icon) {
  if (type === 'simple') return `https://cdn.simpleicons.org/${value}`;
  const [name, variant = 'original'] = value.split(':');
  return `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-${variant}.svg`;
}

async function fetchAndEncodeIcon(icon: Icon): Promise<string> {
  if (icon.type === 'local') {
    const file = await readFile(join(process.cwd(), 'public', icon.value));
    const type = icon.value.endsWith('.svg') ? 'svg+xml' : 'webp';
    return `data:image/${type};base64,${file.toString('base64')}`;
  }
  const url = iconUrl(icon);
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to fetch icon: ${url}`);
    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64 = buffer.toString('base64');
    const contentType = response.headers.get('content-type') || 'image/svg+xml';
    return `data:${contentType};base64,${base64}`;
  } catch (error) {
    console.warn(`Error fetching icon ${url}:`, error);
    return url; // Fallback to URL if fetch fails
  }
}

export async function GET() {
  const width = 800;
  const padding = 20;
  const categoryGap = 40;
  const iconSize = 40;
  const iconGap = 20;
  const titleHeight = 30;

  // Calculate generic height
  let currentY = padding;
  let totalHeight = padding;

  // Measurement pass
  technicalSkills.forEach((category) => {
    currentY += titleHeight + 10; // Title + margin
    const iconsPerRow = Math.floor((width - 2 * padding) / (iconSize + iconGap));
    const rows = Math.ceil(category.icons.length / iconsPerRow);
    currentY += rows * (iconSize + iconGap);
    currentY += categoryGap;
  });
  totalHeight = currentY;

  const categoriesContent = await Promise.all(
    technicalSkills.map(async (category, catIndex) => {
      let catY = padding;
      // Calculate Y offset based on previous categories
      for (let i = 0; i < catIndex; i++) {
        const prevCat = technicalSkills[i];
        const iconsPerRow = Math.floor((width - 2 * padding) / (iconSize + iconGap));
        const rows = Math.ceil(prevCat.icons.length / iconsPerRow);
        catY += titleHeight + 10 + rows * (iconSize + iconGap) + categoryGap;
      }

      // Center the title
      const categoryTitle = `<text x="50%" y="${catY + 20}" class="title" text-anchor="middle">${escapeXml(category.name)}</text>`;

      const iconsPerRow = Math.floor((width - 2 * padding) / (iconSize + iconGap));

      // Calculate the actual number of columns this category's grid uses
      const actualCols = Math.min(category.icons.length, iconsPerRow);

      // Calculate active width of the grid based on actual columns
      const gridWidth = actualCols * (iconSize + iconGap) - iconGap;
      const startX = (width - gridWidth) / 2;

      const iconsContent = await Promise.all(
        category.icons.map(async (icon, iconIndex) => {
          const row = Math.floor(iconIndex / iconsPerRow);
          const col = iconIndex % iconsPerRow;
          const x = startX + col * (iconSize + iconGap);
          const y = catY + titleHeight + 10 + row * (iconSize + iconGap);

          const base64Icon = await fetchAndEncodeIcon(icon);

          return `
            <g transform="translate(${x}, ${y})">
              <image href="${base64Icon}" width="${iconSize}" height="${iconSize}" />
            </g>
          `;
        })
      );

      return categoryTitle + iconsContent.join('');
    })
  );

  const svgContent = `
    <svg width="${width}" height="${totalHeight}" viewBox="0 0 ${width} ${totalHeight}" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
      <style>
        .title { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 18px; font-weight: bold; fill: #333; }
        .icon-label { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 10px; fill: #666; text-anchor: middle; }
        @media (prefers-color-scheme: dark) {
          .title { fill: #fff; }
          .icon-label { fill: #ccc; }
          rect { fill: #0d1117; }
        }
      </style>
      <rect width="100%" height="100%" fill="transparent" />
      ${categoriesContent.join('')}
    </svg>
  `;

  return new NextResponse(svgContent, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
