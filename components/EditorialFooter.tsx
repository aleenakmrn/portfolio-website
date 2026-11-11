import Link from 'next/link';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

const navigation = [
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'BLANK case study', href: '/case-studies/blank' },
  { label: 'Otter Wise case study', href: '/case-studies/otter-wise' },
];

const socialLinks = [
  { label: 'Email', href: 'mailto:hello@aleenakamran.com', icon: Mail },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/aleenakamran', icon: Linkedin },
  { label: 'GitHub', href: 'https://github.com/aleenakamran', icon: Github },
  { label: 'Twitter', href: 'https://twitter.com/aleenakamran', icon: Twitter },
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
                <a href={href} aria-label={label}>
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
