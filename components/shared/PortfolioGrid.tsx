import Image from 'next/image';
import { PORTFOLIO_BASE } from '@/lib/assets';

export default function PortfolioGrid() {
  return (
    <>
    <div className="projects">
      <a href="/portfolio" className="project pf" data-cat="web" style={{"--c1":"#1C2A1B","--c2":"#E58A12"} as React.CSSProperties}>
        <div className="cover">
          <span className="cover-tag">Website</span>
          <div className="frame"><div className="fbar"><i></i><i></i><i></i></div><div className="scr"><Image src={`${PORTFOLIO_BASE}/website4.png`} alt="Stoney Mountain Land Management website designed by Web Design Spectrum" width={1920} height={9844} sizes="(max-width: 700px) 100vw, 50vw" /></div></div>
        </div>
        <div className="ptop"><div><h3>Stoney Mountain Land Management</h3><span className="shot-note">Forestry mulching &amp; land management</span></div><span className="go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17L17 7M8 7h9v9" /></svg></span></div>
      </a>
      <a href="/portfolio" className="project pf" data-cat="shop" style={{"--c1":"#F2B6CF","--c2":"#E4007C"} as React.CSSProperties}>
        <div className="cover">
          <span className="cover-tag">Ecommerce</span>
          <div className="frame"><div className="fbar"><i></i><i></i><i></i></div><div className="scr"><Image src={`${PORTFOLIO_BASE}/website8.png`} alt="Her Sugar Kisses cosmetics online store designed by Web Design Spectrum" width={1920} height={7711} sizes="(max-width: 700px) 100vw, 50vw" /></div></div>
        </div>
        <div className="ptop"><div><h3>Her Sugar Kisses</h3><span className="shot-note">Beauty &amp; cosmetics online store</span></div><span className="go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17L17 7M8 7h9v9" /></svg></span></div>
      </a>
      <a href="/portfolio" className="project pf" data-cat="web" style={{"--c1":"#0D2244","--c2":"#2F7BEA"} as React.CSSProperties}>
        <div className="cover">
          <span className="cover-tag">Website</span>
          <div className="frame"><div className="fbar"><i></i><i></i><i></i></div><div className="scr"><Image src={`${PORTFOLIO_BASE}/website10.png`} alt="LOADS-R-US freight dispatch website designed by Web Design Spectrum" width={1920} height={9643} sizes="(max-width: 700px) 100vw, 50vw" /></div></div>
        </div>
        <div className="ptop"><div><h3>LOADS-R-US Freight Dispatch</h3><span className="shot-note">Logistics &amp; freight dispatch</span></div><span className="go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17L17 7M8 7h9v9" /></svg></span></div>
      </a>
      <a href="/portfolio" className="project pf" data-cat="web" style={{"--c1":"#141414","--c2":"#C79A3E"} as React.CSSProperties}>
        <div className="cover">
          <span className="cover-tag">Website</span>
          <div className="frame"><div className="fbar"><i></i><i></i><i></i></div><div className="scr"><Image src={`${PORTFOLIO_BASE}/website6.png`} alt="Clark Vincent Global Beauty salon website designed by Web Design Spectrum" width={1920} height={10336} sizes="(max-width: 700px) 100vw, 50vw" /></div></div>
        </div>
        <div className="ptop"><div><h3>Clark Vincent Global Beauty</h3><span className="shot-note">Hair, makeup &amp; grooming salon</span></div><span className="go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17L17 7M8 7h9v9" /></svg></span></div>
      </a>
      <a href="/portfolio" className="project pf pf-wide" data-cat="web" aria-label="Case study: 1271 Construction Inc., Bakersfield general and tile contractor" style={{"--c1":"#141232","--c2":"#A31621"} as React.CSSProperties}>
        <div className="cover cover-wide">
          <span className="cover-tag">Case study · Website</span>
          <div className="wide-copy"><h3>1271 Construction Inc.</h3><p>General building &amp; tile contractor · Bakersfield, CA</p>
            <div className="wide-stats"><div><strong>Est. 2007</strong>in business</div><div><strong className="ph">[+X%]</strong>quote requests</div><div><strong className="ph">[X]</strong>weeks to launch</div></div></div>
          <div className="frame frame-side"><div className="fbar"><i></i><i></i><i></i></div><div className="scr scr-empty"><span className="ph">[Add 1271 Construction screenshot]</span></div></div>
        </div>
        <div className="ptop"><div><h3>1271 Construction Inc.</h3><span className="shot-note">Trades &amp; contractors · Featured case study</span></div><span className="go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17L17 7M8 7h9v9" /></svg></span></div>
      </a>
    </div>

    </>
  );
}
