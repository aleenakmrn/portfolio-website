import Link from 'next/link';
import { Github, Linkedin, Mail } from 'lucide-react';

const navigation = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'BLANK', href: '/case-studies/blank' },
  { label: 'Otter Wise', href: '/case-studies/otter-wise' },
  { label: 'Halden', href: '/case-studies/halden' },
  { label: 'Kerb', href: '/case-studies/kerb' },
];

const socialLinks = [
  { label: 'Email', href: 'mailto:hello@aleenakamran.com', icon: Mail },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/aleena-kamran-2476b2261/',
    icon: Linkedin,
  },
  { label: 'GitHub', href: 'https://github.com/aleenakmrn', icon: Github },
];

export default function EditorialFooter() {
  return (
    <footer className="editorial-footer">
      <div className="editorial-container editorial-footer-main">
        <div>
          <Link className="editorial-brand" href="/">Aleena Kamran</Link>
          <p className="editorial-footer-caption">Designing thoughtful digital experiences.</p>
        </div>
        <div>
          <h2 className="editorial-footer-label">Navigation</h2>
          <ul className="editorial-footer-links">
            {navigation.map((item) => (
              <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="editorial-footer-label">Connect</h2>
          <ul className="editorial-social-links">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <Icon aria-hidden="true" size={17} strokeWidth={1.6} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="editorial-container editorial-copyright">
        © {new Date().getFullYear()} Aleena Kamran. Designed and built with intention.
      </div>
    </footer>
  );
}
