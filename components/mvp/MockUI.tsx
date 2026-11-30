import type { Variant } from './data';

const R = '#A31621', N = '#141232', S = '#F6F5FA', L = '#E7E6EF', M = '#9A98B0';

/** Original, brand-coloured app-screen illustration (no third-party artwork). */
export function MockScreen({ variant, title = 'Dashboard' }: { variant: Variant; title?: string }) {
  return (
    <svg viewBox="0 0 640 400" role="img" aria-label={`${title} application preview`} className="mvp-screen">
      <rect width="640" height="400" fill="#fff" />
      <rect width="104" height="400" fill={N} />
      <rect x="20" y="22" width="26" height="26" rx="7" fill={R} />
      {[0, 1, 2, 3, 4].map(i => (
        <g key={i}><rect x="20" y={84 + i * 40} width="14" height="14" rx="4" fill={i === 0 ? R : '#3a3860'} /><rect x="42" y={88 + i * 40} width={i === 0 ? 46 : 38} height="7" rx="3.5" fill={i === 0 ? '#fff' : '#5a5880'} /></g>
      ))}
      <rect x="104" y="0" width="536" height="56" fill="#fff" />
      <line x1="104" y1="56" x2="640" y2="56" stroke={L} />
      <text x="128" y="34" fontSize="16" fontWeight="600" fill={N} fontFamily="Poppins, Arial, sans-serif">{title}</text>
      <rect x="500" y="19" width="92" height="22" rx="11" fill={S} stroke={L} />
      <circle cx="612" cy="30" r="12" fill={R} />
      {variant === 'dashboard' && (
        <g>
          {[0, 1, 2].map(i => (
            <g key={i}><rect x={128 + i * 170} y="76" width="154" height="74" rx="10" fill={S} /><rect x={142 + i * 170} y="92" width="52" height="7" rx="3.5" fill={M} /><rect x={142 + i * 170} y="112" width="78" height="16" rx="5" fill={i === 0 ? R : N} /></g>
          ))}
          <rect x="128" y="166" width="316" height="206" rx="10" fill="#fff" stroke={L} />
          {[0, 1, 2, 3, 4, 5, 6].map(i => <rect key={i} x={150 + i * 40} y={340 - [60, 100, 80, 130, 110, 150, 120][i]} width="24" height={[60, 100, 80, 130, 110, 150, 120][i]} rx="5" fill={i === 5 ? R : '#E9C9CD'} />)}
          <rect x="460" y="166" width="156" height="206" rx="10" fill="#fff" stroke={L} />
          {[0, 1, 2, 3].map(i => <g key={i}><circle cx="484" cy={198 + i * 44} r="12" fill={i % 2 ? N : R} /><rect x="506" y={190 + i * 44} width="80" height="7" rx="3.5" fill={N} /><rect x="506" y={204 + i * 44} width="52" height="6" rx="3" fill={L} /></g>)}
        </g>
      )}
      {variant === 'calendar' && (
        <g>
          {[0, 1, 2, 3, 4].map(i => <g key={i}><rect x={128 + i * 100} y="76" width="92" height="28" rx="8" fill={i === 1 ? R : S} /><rect x={146 + i * 100} y="86" width="56" height="7" rx="3.5" fill={i === 1 ? '#fff' : M} /></g>)}
          {[0, 1, 2, 3, 4].map(i => <rect key={i} x={128 + i * 100} y="114" width="92" height="258" rx="8" fill="#fff" stroke={L} />)}
          {[[0, 130, 56], [1, 150, 70], [1, 270, 48], [2, 124, 44], [2, 220, 64], [3, 170, 80], [4, 140, 50], [4, 250, 56]].map(([c, y, h], i) => <rect key={i} x={134 + c * 100} y={y} width="80" height={h} rx="7" fill={i % 3 === 0 ? R : i % 3 === 1 ? N : '#E9C9CD'} />)}
        </g>
      )}
      {variant === 'list' && (
        <g>
          <rect x="128" y="76" width="300" height="32" rx="10" fill={S} stroke={L} />
          <rect x="528" y="76" width="88" height="32" rx="10" fill={R} />
          {[0, 1, 2, 3, 4, 5].map(i => (
            <g key={i}><rect x="128" y={124 + i * 42} width="488" height="36" rx="9" fill={i % 2 ? '#fff' : S} /><circle cx="150" cy={142 + i * 42} r="10" fill={i % 3 === 0 ? R : N} /><rect x="172" y={135 + i * 42} width="110" height="7" rx="3.5" fill={N} /><rect x="172" y={148 + i * 42} width="70" height="5" rx="2.5" fill={M} /><rect x="400" y={137 + i * 42} width="70" height="9" rx="4.5" fill={L} /><rect x="540" y={133 + i * 42} width="58" height="18" rx="9" fill={i % 2 ? '#E9C9CD' : '#D9D8EA'} /></g>
          ))}
        </g>
      )}
      {variant === 'cards' && (
        <g>
          <rect x="128" y="72" width="220" height="28" rx="14" fill={S} stroke={L} />
          {[0, 1, 2].map(c => [0, 1].map(r => (
            <g key={`${c}${r}`}><rect x={128 + c * 168} y={116 + r * 132} width="156" height="120" rx="10" fill="#fff" stroke={L} /><rect x={128 + c * 168} y={116 + r * 132} width="156" height="66" rx="10" fill={(c + r) % 3 === 0 ? '#E9C9CD' : (c + r) % 3 === 1 ? '#D9D8EA' : '#F1E6D8'} /><rect x={140 + c * 168} y={192 + r * 132} width="86" height="7" rx="3.5" fill={N} /><rect x={140 + c * 168} y={208 + r * 132} width="56" height="6" rx="3" fill={M} /><rect x={226 + c * 168} y={206 + r * 132} width="46" height="16" rx="8" fill={R} /></g>
          )))}
        </g>
      )}
    </svg>
  );
}

export function MockPhone({ variant = 'cards', title = 'App' }: { variant?: Variant; title?: string }) {
  return (
    <svg viewBox="0 0 220 440" role="img" aria-label={`${title} mobile preview`} className="mvp-screen">
      <rect width="220" height="440" fill="#fff" />
      <rect width="220" height="56" fill={N} />
      <text x="16" y="34" fontSize="14" fontWeight="600" fill="#fff" fontFamily="Poppins, Arial, sans-serif">{title}</text>
      <circle cx="194" cy="28" r="10" fill={R} />
      <rect x="16" y="72" width="188" height="30" rx="15" fill={S} stroke={L} />
      {[0, 1, 2].map(i => (
        <g key={i}><rect x="16" y={116 + i * 96} width="188" height="86" rx="12" fill={variant === 'calendar' ? (i === 0 ? R : S) : '#fff'} stroke={L} />{variant !== 'calendar' && <rect x="26" y={126 + i * 96} width="56" height="66" rx="8" fill={i % 2 ? '#D9D8EA' : '#E9C9CD'} />}<rect x={variant === 'calendar' ? 30 : 94} y={134 + i * 96} width="86" height="8" rx="4" fill={variant === 'calendar' && i === 0 ? '#fff' : N} /><rect x={variant === 'calendar' ? 30 : 94} y={152 + i * 96} width="60" height="6" rx="3" fill={variant === 'calendar' && i === 0 ? '#F3C9CE' : M} /><rect x={variant === 'calendar' ? 30 : 94} y={172 + i * 96} width="48" height="16" rx="8" fill={variant === 'calendar' && i === 0 ? '#fff' : R} /></g>
      ))}
      <rect x="0" y="400" width="220" height="40" fill="#fff" stroke={L} />
      {[0, 1, 2, 3].map(i => <circle key={i} cx={36 + i * 49} cy="420" r="7" fill={i === 0 ? R : L} />)}
    </svg>
  );
}

export function Laptop({ variant, title }: { variant: Variant; title?: string }) {
  return (
    <div className="mvp-laptop"><div className="mvp-laptop-lid"><MockScreen variant={variant} title={title} /></div><div className="mvp-laptop-base" /></div>
  );
}

export function Phone({ variant, title }: { variant?: Variant; title?: string }) {
  return <div className="mvp-phone"><MockPhone variant={variant} title={title} /></div>;
}
