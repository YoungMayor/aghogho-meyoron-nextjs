import { BrandStamp } from '@/components/brand-stamp';
import { Icon } from '@/components/icon';
import { logoTile } from '@/lib/data/logo';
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
          <div
            className="[&>svg]:size-full"
            dangerouslySetInnerHTML={{ __html: logoTile('#ffc24b', '#0e5a42', '#fff') }}
          />
        }
      />
    </footer>
  );
}
