'use client';

import { useState } from 'react';
import { PORTFOLIO_BASE } from '@/lib/assets';

const CATS = [['all', 'All'], ['web', 'Websites'], ['shop', 'Online Stores'], ['app', 'Web Apps']] as const;

const PROJECTS = [
  { img: 'website4', cat: 'web', title: 'Stoney Mountain Land Management', note: 'Forestry mulching & land management', c1: '#1C2A1B', c2: '#E58A12' },
  { img: 'website8', cat: 'shop', title: 'Her Sugar Kisses', note: 'Beauty & cosmetics online store', c1: '#F2B6CF', c2: '#E4007C' },
  { img: 'website10', cat: 'web', title: 'LOADS-R-US Freight Dispatch', note: 'Logistics & freight dispatch', c1: '#0D2244', c2: '#2F7BEA' },
  { img: 'website5', cat: 'shop', title: 'Vagrant Automotive Racing', note: 'Motorsport apparel online store', c1: '#3A0608', c2: '#E0252B' },
  { img: 'website6', cat: 'web', title: 'Clark Vincent Global Beauty', note: 'Hair, makeup & grooming salon', c1: '#141414', c2: '#C79A3E' },
  { img: 'website1', cat: 'shop', title: 'Feyha', note: "Women's footwear online store", c1: '#3B2A20', c2: '#B89478' },
  { img: 'website7', cat: 'web', title: 'Ever Shield', note: 'Sealcoating & pavement services', c1: '#111111', c2: '#F2B705' },
  { img: 'website3', cat: 'web', title: 'HomeSmart Real Estate', note: 'Real estate team website', c1: '#0B2C4A', c2: '#4A90C2' },
  { img: 'website2', cat: 'web', title: 'J.M. Kraner', note: 'Author & book website', c1: '#3D1D3F', c2: '#C25A8A' },
  { img: 'website9', cat: 'web', title: 'Shark Daddy', note: 'Memoir & book website', c1: '#14100A', c2: '#C98A2E' },
  { img: 'webapp1', cat: 'app', title: 'Newlista', note: 'Commercial real estate investor network', c1: '#061233', c2: '#6D3BF5' },
  { img: 'webapp2', cat: 'app', title: 'EcomineX', note: 'Crypto mining hosting platform', c1: '#06150C', c2: '#10B981' },
  { img: 'webapp3', cat: 'app', title: 'Hot & Toned Pilates', note: 'Pilates studio with class booking', c1: '#2E4A5A', c2: '#A9C4CF' },
  { img: 'webapp4', cat: 'app', title: 'Semi Solutions Hub', note: 'Trucking products & services platform', c1: '#111111', c2: '#F7C600' },
  { img: 'webapp5', cat: 'app', title: 'SAGAN', note: 'Online cash gifting platform', c1: '#5A0E1B', c2: '#F2A0AE' },
];

export default function PortfolioFilter() {
  const [cat, setCat] = useState<string>('all');
  return (
    <>
      <div className="pf-tabs" role="group" aria-label="Filter projects">
        {CATS.map(([id, label]) => <button type="button" key={id} className={cat === id ? 'active' : ''} aria-pressed={cat === id} onClick={() => setCat(id)}>{label}</button>)}
      </div>
      <div className="projects">
        {PROJECTS.filter(p => cat === 'all' || p.cat === cat).map(p => (
          <a href="/contact" className="project pf" key={p.img} style={{ '--c1': p.c1, '--c2': p.c2 } as React.CSSProperties}>
            <div className="cover">
              <span className="cover-tag">{CATS.find(c => c[0] === p.cat)?.[1]}</span>
              <div className="frame"><div className="fbar"><i></i><i></i><i></i></div><div className="scr"><img src={`${PORTFOLIO_BASE}/${p.img}.webp`} alt={`${p.title} – ${p.note}`} loading="lazy" /></div></div>
            </div>
            <div className="ptop"><div><h3>{p.title}</h3><span className="shot-note">{p.note}</span></div></div>
          </a>
        ))}
      </div>
    </>
  );
}
