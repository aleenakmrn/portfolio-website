import Link from 'next/link';

export default function EditorialNavbar({
  contactHref = '/#contact',
}: {
  contactHref?: string;
}) {
  const navItems = [
    { label: 'Work', href: '/work' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: contactHref },
  ];

  return (
    <header className="editorial-container editorial-header">
      <Link className="editorial-brand" href="/" aria-label="Aleena Kamran, home">
        Aleena Kamran
      </Link>
      <nav className="editorial-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <Link key={item.label} href={item.href}>
            {item.label}
            {item.label === 'Contact' && <span aria-hidden="true"> ↗</span>}
          </Link>
        ))}
      </nav>
    </header>
  );
}
