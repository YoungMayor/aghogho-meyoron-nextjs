'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { type ReactNode, useEffect, useRef, useState } from 'react';

const LINKS = [
  ['work', 'Work'],
  ['apps', 'Apps'],
  ['games', 'Games'],
  ['open-source', 'Open source'],
  ['clients', 'Clients'],
  ['experience', 'Experience'],
  ['about', 'About'],
] as const;

/** How far down the home page the header appears, in pixels: two or three turns of a mouse wheel. */
const SHOW_AFTER = 260;

/**
 * A floating bar that arrives once you scroll and marks the section on screen. Other pages show it
 * from the start, as it is their only way home. On small screens the links fold into a menu.
 */
export function SiteHeader({ name, logo }: { name: string; logo: ReactNode }) {
  const pathname = usePathname();
  const [shown, setShown] = useState(pathname !== '/');
  const [current, setCurrent] = useState('');
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('main section[id]')];
    const update = () => {
      setShown(pathname !== '/' || window.scrollY > SHOW_AFTER);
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

  // Moves the highlight behind the current link, and again if the links change size.
  useEffect(() => {
    const list = nav.current;
    if (!list) return;
    const place = () => {
      const link = list.querySelector<HTMLElement>('[aria-current]');
      list.style.setProperty('--w', `${link?.offsetWidth ?? 0}px`);
      if (link) list.style.setProperty('--x', `${link.offsetLeft}px`);
    };
    const watcher = new ResizeObserver(place);
    watcher.observe(list);
    return () => watcher.disconnect();
  }, [current]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onPress = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    addEventListener('keydown', onKey);
    addEventListener('pointerdown', onPress);
    return () => {
      removeEventListener('keydown', onKey);
      removeEventListener('pointerdown', onPress);
    };
  }, [open]);

  const close = () => setOpen(false);
  // On the home page the browser does the scrolling: Next's Link changed the address and stayed put.
  const To = pathname === '/' ? 'a' : Link;
  const base = pathname === '/' ? '' : '/';

  return (
    <header ref={header} className={`top${shown || open ? ' shown' : ''}${open ? ' open' : ''}`}>
      <div className="bar">
        <To className="me" href={`${base}#top`} aria-label={`${name}, home`} onClick={close}>
          {logo}
        </To>
        <nav ref={nav} id="menu" aria-label="Sections">
          <span className="glider" aria-hidden="true" />
          {LINKS.map(([id, label]) => (
            <To
              key={id}
              href={`${base}#${id}`}
              aria-current={current === id ? 'true' : undefined}
              onClick={close}
            >
              {label}
            </To>
          ))}
        </nav>
        <div className="bar-end">
          <a className="cta" href="#contact" onClick={close}>
            Contact
          </a>
          <button
            type="button"
            className="burger"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
