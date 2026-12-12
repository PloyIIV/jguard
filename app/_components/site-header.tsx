import Link from 'next/link';

type SiteHeaderProps = { page: 'home' | 'jcenter' | 'about' | 'contact' };

export function SiteHeader({ page }: SiteHeaderProps) {
  const links = [
    { label: 'หน้าหลัก', href: '/', active: page === 'home' },
    { label: 'JCENTER', href: '/jcenter', active: page === 'jcenter' },
    { label: 'เกี่ยวกับเรา', href: '/about', active: page === 'about' },
    { label: 'ติดต่อเรา', href: '/contact', active: page === 'contact' },
  ];

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" prefetch={page !== 'home'} className="site-brand">
          <img src="/assets/c2ca6c203f732197.png" alt="โลโก้ JGUARD" width="40" height="40" />
          <strong>JGUARD</strong>
        </Link>
        <nav className="site-nav" aria-label="เมนูหลัก">
          {links.map(({ label, href, active }) => (
            <Link
              key={label}
              href={href}
              prefetch={href === '/' ? !active : undefined}
              aria-current={active ? 'page' : undefined}
              className={active ? 'active' : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
