import Header, { type NavItem } from '@/components/Header';
import Footer from '@/components/shared/Footer';

/** Header sits outside the ScrollSmoother wrapper so it stays fixed. */
export default function PageShell({ nav, children }: { nav: NavItem[]; children: React.ReactNode }) {
  return (
    <>
      <Header nav={nav} />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main id="top">{children}</main>
          <Footer />
        </div>
      </div>
    </>
  );
}
