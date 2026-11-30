const LOGOS: Record<string, React.ReactNode> = {
  Clutch: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#17313B" fillRule="evenodd" d="M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21Zm0 4.2a6.3 6.3 0 1 1 0 12.6 6.3 6.3 0 0 1 0-12.6Z" /><circle cx="12" cy="12" r="2.6" fill="#EF4335" /></svg>
  ),
  G2: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#FF492C" d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24Zm.122 5.143c.45 0 .9.044 1.342.132l-1.342 2.806C9.962 8.08 8.203 9.84 8.203 12s1.76 3.92 3.92 3.92c.937 0 1.844-.338 2.553-.951l1.483 2.572A6.856 6.856 0 0 1 5.266 12a6.856 6.856 0 0 1 6.856-6.856Zm3.498.49a1.262 1.262 0 0 1 .026 0c.427 0 .792.113 1.101.34.31.229.466.546.466.946 0 .639-.36 1.03-1.035 1.376l-.377.191c-.403.204-.602.385-.657.706h2.05v.85h-3.101v-.144c0-.526.103-.96.314-1.306.211-.345.576-.65 1.102-.917l.242-.117c.427-.216.538-.401.538-.625 0-.266-.228-.458-.6-.458-.44 0-.773.228-1.004.694l-.592-.595c.13-.279.338-.502.619-.675a1.7 1.7 0 0 1 .908-.266Zm-2.094 5.388h3.394l1.697 2.937-1.697 2.94-1.697-2.94H11.83l1.696-2.937Z" /></svg>
  ),
  GoodFirms: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#00AEEF" /><path fill="#fff" d="M12.3 5.2a6.8 6.8 0 1 0 6.7 7.9h-6.2v-2.4h8.7a9.3 9.3 0 1 1-2.7-6.3l-1.8 1.7a6.7 6.7 0 0 0-4.7-1.9Z" transform="translate(-1.6 .1) scale(.95)" /></svg>
  ),
  Trustpilot: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#00B67A" d="M17.227 16.67l2.19 6.742-7.413-5.388 5.223-1.354zM24 9.31h-9.165L12.005.589l-2.84 8.723L0 9.3l7.422 5.397-2.84 8.714 7.422-5.388 4.583-3.326L24 9.311z" /></svg>
  ),
};

const SITES = [
  { name: 'Clutch', href: 'https://clutch.co/profile/web-design-spectrum-0' },
  { name: 'G2', href: 'https://www.g2.com/products/web-design-spectrum/reviews' },
  { name: 'GoodFirms', href: 'https://www.goodfirms.co/company/web-design-spectrum' },
  { name: 'Trustpilot', href: 'https://www.trustpilot.com/review/webdesignspectrum.com' },
];

export default function Marquee() {
  return (
    <div className="marquee" aria-label="Find Web Design Spectrum on review platforms">
      <span className="marquee-label">Find us on</span>
      <div className="marquee-track">
        {[0, 1, 2, 3].flatMap(copy =>
          SITES.map(s => (
            <a
              key={`${copy}-${s.name}`}
              className="marquee-item"
              href={s.href}
              target="_blank"
              rel="noopener"
              {...(copy > 0 ? { 'aria-hidden': true, tabIndex: -1 } : {})}
            >
              <span className="mlogo">{LOGOS[s.name]}</span>
              {s.name}
            </a>
          ))
        )}
      </div>
    </div>
  );
}
