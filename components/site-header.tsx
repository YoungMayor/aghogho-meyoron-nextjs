'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const LINKS = [
  ['work', 'Work'],
  ['apps', 'Apps'],
  ['games', 'Games'],
  ['open-source', 'Open source'],
  ['clients', 'Clients'],
  ['experience', 'Experience'],
  ['about', 'About'],
] as const;

/** The menu marks the section on screen, and shows the name once the big one has scrolled away. */
export function SiteHeader({ name }: { name: string }) {
  const [current, setCurrent] = useState('');
  const pathname = usePathname();
  const [pastName, setPastName] = useState(pathname !== '/');

  useEffect(() => {
    const heading = document.querySelector('#top h1');
    const sections = [...document.querySelectorAll<HTMLElement>('main section[id]')];
    const update = () => {
      setPastName(!heading || heading.getBoundingClientRect().bottom < 64);
      const line = window.innerHeight * 0.4;
      const here = sections.findLast((s) => s.getBoundingClientRect().top <= line);
      setCurrent(here?.dataset.menu ?? here?.id ?? '');
    };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => {
      removeEventListener('scroll', update);
      removeEventListener('resize', update);
    };
  }, [pathname]);

  return (
    <header className="top">
      <div className="wrap">
        <Link className={`me${pastName ? '' : ' waiting'}`} href="/#top">
          {name}
        </Link>
        <nav aria-label="Sections">
          {LINKS.map(([id, label]) => (
            <Link key={id} href={`/#${id}`} aria-current={current === id ? 'true' : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <a href="#contact">Contact</a>
      </div>
    </header>
  );
}
