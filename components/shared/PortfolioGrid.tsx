import Image from 'next/image';
import { PORTFOLIO_BASE } from '@/lib/assets';

export default function PortfolioGrid() {
  return (
    <>
    <div className="projects">
      <a href="/portfolio" className="project pf" data-cat="web" style={{"--c1":"#1C2A1B","--c2":"#E58A12"} as React.CSSProperties}>
        <div className="cover">
          <span className="cover-tag">Website</span>
          <div className="frame"><div className="fbar"><i></i><i></i><i></i></div><div className="scr"><Image src={`${PORTFOLIO_BASE}/website4.webp`} alt="Stoney Mountain Land Management website designed by Web Design Spectrum" width={1920} height={9844} sizes="(max-width: 700px) 100vw, 50vw" /></div></div>
        </div>
        <div className="ptop"><div><h3>Stoney Mountain Land Management</h3><span className="shot-note">Forestry mulching &amp; land management</span></div><span className="go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17L17 7M8 7h9v9" /></svg></span></div>
      </a>
      <a href="/portfolio" className="project pf" data-cat="shop" style={{"--c1":"#F2B6CF","--c2":"#E4007C"} as React.CSSProperties}>
        <div className="cover">
          <span className="cover-tag">Ecommerce</span>
          <div className="frame"><div className="fbar"><i></i><i></i><i></i></div><div className="scr"><Image src={`${PORTFOLIO_BASE}/website8.webp`} alt="Her Sugar Kisses cosmetics online store designed by Web Design Spectrum" width={1920} height={7711} sizes="(max-width: 700px) 100vw, 50vw" /></div></div>
        </div>
        <div className="ptop"><div><h3>Her Sugar Kisses</h3><span className="shot-note">Beauty &amp; cosmetics online store</span></div><span className="go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17L17 7M8 7h9v9" /></svg></span></div>
      </a>
      <a href="/portfolio" className="project pf" data-cat="web" style={{"--c1":"#0D2244","--c2":"#2F7BEA"} as React.CSSProperties}>
        <div className="cover">
          <span className="cover-tag">Website</span>
          <div className="frame"><div className="fbar"><i></i><i></i><i></i></div><div className="scr"><Image src={`${PORTFOLIO_BASE}/website10.webp`} alt="LOADS-R-US freight dispatch website designed by Web Design Spectrum" width={1920} height={9643} sizes="(max-width: 700px) 100vw, 50vw" /></div></div>
        </div>
        <div className="ptop"><div><h3>LOADS-R-US Freight Dispatch</h3><span className="shot-note">Logistics &amp; freight dispatch</span></div><span className="go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17L17 7M8 7h9v9" /></svg></span></div>
      </a>
      <a href="/portfolio" className="project pf" data-cat="web" style={{"--c1":"#141414","--c2":"#C79A3E"} as React.CSSProperties}>
        <div className="cover">
          <span className="cover-tag">Website</span>
          <div className="frame"><div className="fbar"><i></i><i></i><i></i></div><div className="scr"><Image src={`${PORTFOLIO_BASE}/website6.webp`} alt="Clark Vincent Global Beauty salon website designed by Web Design Spectrum" width={1920} height={10336} sizes="(max-width: 700px) 100vw, 50vw" /></div></div>
        </div>
        <div className="ptop"><div><h3>Clark Vincent Global Beauty</h3><span className="shot-note">Hair, makeup &amp; grooming salon</span></div><span className="go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17L17 7M8 7h9v9" /></svg></span></div>
      </a>
    </div>

    </>
  );
}
