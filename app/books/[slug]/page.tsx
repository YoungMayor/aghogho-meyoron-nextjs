import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { books } from '@/lib/data/books';
import { getVisibleItems } from '@/lib/utils/data';
import { generateBookSchema, generateBreadcrumbSchema, jsonLd } from '@/lib/utils/structured-data';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getVisibleItems(books).map(({ slug }) => ({ slug }));
}

const findBook = async (params: Props['params']) => {
  const { slug } = await params;
  return getVisibleItems(books).find((book) => book.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const book = await findBook(params);
  if (!book) return {};
  return {
    title: book.title,
    description: book.short_description,
    keywords: [...book.seo_keywords, ...book.tags],
    alternates: { canonical: `/books/${book.slug}` },
    openGraph: {
      type: 'book',
      title: book.title,
      description: book.short_description,
      url: `/books/${book.slug}`,
      images: [{ url: book.cover_image, width: 900, height: 1350, alt: book.title }],
    },
  };
}

export default async function BookPage({ params }: Props) {
  const book = await findBook(params);
  if (!book) notFound();
  const text = await readFile(
    join(process.cwd(), 'lib/data/content', book.description_file),
    'utf8'
  );

  return (
    <main id="main" className="wrap book-page">
      {[
        generateBookSchema(book),
        generateBreadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: book.title, url: `/books/${book.slug}` },
        ]),
      ].map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
        />
      ))}
      <aside>
        <Image
          src={book.cover_image}
          width={900}
          height={1350}
          sizes="320px"
          alt={`Cover of ${book.title}`}
          preload
        />
        <p className="price">
          <b>{book.sale_price ?? book.price}</b>
          {book.sale_price && <s>{book.price}</s>}
        </p>
        <div className="actions">
          <a className="btn solid" href={book.link}>
            {book.link_title}
          </a>
        </div>
      </aside>
      <div>
        <h1>{book.title}</h1>
        <p className="lead">{book.short_description}</p>
        <div className="markdown">
          <Markdown remarkPlugins={[remarkGfm]}>{text}</Markdown>
        </div>
        {book.screenshots && (
          <div className="pages">
            {book.screenshots.map((page) => (
              <Image
                key={page.url}
                src={page.url}
                width={800}
                height={1200}
                sizes="(max-width: 960px) 45vw, 340px"
                alt={page.alt}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
