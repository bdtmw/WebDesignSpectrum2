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
          <a className="nav-phone" href="tel:+13072183240">(307) 218-3240</a>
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
