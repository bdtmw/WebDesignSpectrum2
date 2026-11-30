import SiteEffects from '@/components/SiteEffects';
import { PlaceholderBanner, Curtain, MobileBar } from '@/components/chrome/Chrome';

const motionMode = `(function(){var r=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;r.classList.add(rm?'no-gsap':'gsap-on');setTimeout(function(){if(!window.__wdsMotionReady&&r.classList.contains('gsap-on')){r.classList.remove('gsap-on');r.classList.add('no-gsap');}},4000);})();`;

/** Marketing-site chrome: placeholder banner, intro curtain, mobile call bar and GSAP motion.
 *  The MVP landing page lives in a separate route group and skips all of this for speed. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: motionMode }} />
      <PlaceholderBanner />
      <Curtain />
      {children}
      <MobileBar />
      <SiteEffects />
    </>
  );
}
