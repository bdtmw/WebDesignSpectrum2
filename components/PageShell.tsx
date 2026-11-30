import Header, { type NavItem } from '@/components/Header';
import Footer from '@/components/shared/Footer';

/** Header sits outside the ScrollSmoother wrapper so it stays fixed. */
export default function PageShell({ nav, cta, hideContact, footerFrom, children }: { nav: NavItem[]; cta?: { label: string; href: string }; hideContact?: boolean; footerFrom?: string; children: React.ReactNode }) {
  return (
    <>
      <Header nav={nav} cta={cta} hideContact={hideContact} />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main id="top">{children}</main>
          <Footer from={footerFrom} />
        </div>
      </div>
    </>
  );
}
