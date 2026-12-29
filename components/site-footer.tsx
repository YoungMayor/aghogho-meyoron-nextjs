import { BrandStamp } from '@/components/brand-stamp';
import { Icon } from '@/components/icon';
import { profile } from '@/lib/data/profile';
import { socialLinks } from '@/lib/data/social_links';
import { getVisibleItems } from '@/lib/utils/data';

export function SiteFooter() {
  return (
    <footer className="contact" id="contact">
      <div className="wrap">
        <h2>{profile.contact.message}</h2>
        <a className="mail" href={`mailto:${profile.contact.email}`}>
          {profile.contact.email}
        </a>
        <ul className="socials">
          {getVisibleItems(socialLinks).map((link) => (
            <li key={link.platform}>
              <a href={link.url}>
                <Icon icon={link.icon} size={22} />
                {link.platform}
              </a>
            </li>
          ))}
        </ul>
        <p className="fine">
          © {profile.copyright.year} {profile.copyright.creator_name}
        </p>
      </div>
      <BrandStamp
        wordmark="Aghogho"
        background="var(--panel)"
        outline="rgb(255 255 255 / 0.3)"
        wordmarkClassName="font-extrabold tracking-[-0.04em]"
        mark={
          <svg viewBox="0 0 64 64" role="presentation">
            <rect width="64" height="64" rx="14" fill="#ffc24b" />
            <path
              d="M10 46 22 18l12 28M14.500 37h15M36 46V22l9 14 9-14v24"
              fill="none"
              stroke="#0e5a42"
              strokeWidth="5"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        }
      />
    </footer>
  );
}
