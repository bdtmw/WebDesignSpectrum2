import './mvp.css';
import MetaPixel from '@/components/mvp/MetaPixel';

/** Lean layout for the paid-traffic landing page: no intro curtain, no GSAP, no site chrome. */
export default function MvpLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mvp">
      <a href="#start" className="mvp-skip">Skip to the form</a>
      {children}
      <MetaPixel />
    </div>
  );
}
