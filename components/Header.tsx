export type NavItem = { href: string; label: string; children?: { href: string; label: string }[] };

export default function Header({ nav, cta, hideContact }: { nav: NavItem[]; cta?: { label: string; href: string }; hideContact?: boolean }) {
  return (
    <header className="header" id="header">
      <div className="container nav">
        <a href="/" className="logo" aria-label="Web Design Spectrum home">
          <img className="logo-img" src="/brand/logo.png" alt="Web Design Spectrum" width="800" height="103" />
        </a>
        <ul className="nav-links" id="navLinks">
          {nav.map((item) => (
            <li key={item.href} className={item.children ? 'has-sub' : undefined}>
              <a href={item.href}>{item.label}</a>
              {item.children && (
                <ul className="sub">
                  {item.children.map((c) => (
                    <li key={c.href}><a href={c.href}>{c.label}</a></li>
                  ))}
                </ul>
              )}
            </li>
          ))}
          {!hideContact && <li><a href="/contact">Contact</a></li>}
        </ul>
        <div className="nav-right">
          <a className="nav-phone" href="tel:+13072183240" aria-label="Call (307) 218-3240">
            <svg className="ring-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>
            (307) 218-3240
          </a>
          <a href={cta?.href ?? '#quote'} className="btn btn-pink btn-sm" data-cta="header">
            {cta?.label ?? 'Free Quote'}{' '}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>
          </a>
          <button className="menu-toggle" id="menuToggle" aria-label="Open menu" aria-expanded="false" aria-controls="navLinks">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
