import type { WorkItem } from '@/lib/content';

/**
 * Stylised illustration of each build type, shown until real screenshots are
 * added (set `image` on the item in lib/content.ts). Clearly labelled as an
 * illustration so it is never mistaken for client work.
 */
export default function WorkPreview({ item }: { item: WorkItem }) {
  if (item.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={item.image} alt={`${item.title}: screenshot`} className="wp-img" loading="lazy" />;
  }
  return (
    <div className="wp">
      <svg viewBox="0 0 400 240" className="wp-svg" aria-hidden>{art(item.kind)}</svg>
      <span className="wp-label">Illustration · project screenshot to be added</span>
    </div>
  );
}

const B = '#2B5BFF', S = '#46B8FF', L = '#DCE3F2', W = '#fff', G = '#3DDC97';

function art(kind: WorkItem['kind']) {
  switch (kind) {
    case 'Workflow':
      return (
        <g>
          <rect x="150" y="14" width="100" height="26" rx="8" fill={B} />
          <path d="M200 40v18M200 58H110v16M200 58h90v16" stroke={S} strokeWidth="2" fill="none" className="wp-flow" />
          {[[60, 'SMS'], [240, 'Email']].map(([x]) => <rect key={x as number} x={x as number} y="74" width="100" height="24" rx="8" fill={W} stroke={L} />)}
          <path d="M110 98v18h90M290 98v18h-90M200 116v16" stroke={S} strokeWidth="2" fill="none" className="wp-flow" />
          <rect x="150" y="132" width="100" height="26" rx="8" fill={S} />
          <path d="M200 158v16M200 174H120v14M200 174h80v14" stroke={S} strokeWidth="2" fill="none" className="wp-flow" />
          <rect x="70" y="188" width="100" height="24" rx="8" fill={W} stroke={L} />
          <rect x="230" y="188" width="100" height="24" rx="8" fill={G} />
          <circle cx="200" cy="58" r="4" fill={B} className="wp-dot" />
        </g>
      );
    case 'Website':
      return (
        <g>
          <rect x="40" y="16" width="320" height="208" rx="12" fill={W} stroke={L} />
          <path d="M40 40h320" stroke={L} /><circle cx="56" cy="28" r="3.5" fill={B} /><circle cx="68" cy="28" r="3.5" fill={S} /><circle cx="80" cy="28" r="3.5" fill={L} />
          <rect x="64" y="58" width="150" height="14" rx="4" fill={B} className="wp-grow" /><rect x="64" y="80" width="110" height="10" rx="4" fill={L} />
          <rect x="64" y="100" width="70" height="20" rx="10" fill={S} />
          <rect x="236" y="54" width="100" height="80" rx="10" fill="#EAF1FF" />
          {[64, 160, 256].map((x, i) => <rect key={x} x={x} y="150" width="80" height="54" rx="8" fill={W} stroke={L} className="wp-grow" style={{ animationDelay: `${i * 0.2}s` }} />)}
        </g>
      );
    case 'Pipeline':
      return (
        <g>
          {[0, 1, 2, 3].map((c) => (
            <g key={c}>
              <rect x={24 + c * 92} y="16" width="84" height="208" rx="10" fill="#F4F7FD" />
              <rect x={32 + c * 92} y="26" width="50" height="8" rx="4" fill={c === 3 ? G : B} opacity=".8" />
              {Array.from({ length: 4 - c }).map((_, r) => <rect key={r} x={32 + c * 92} y={44 + r * 42} width="68" height="34" rx="7" fill={W} stroke={L} className={r === 0 && c === 1 ? 'wp-move' : undefined} />)}
            </g>
          ))}
        </g>
      );
    case 'Dashboard':
      return (
        <g>
          {[0, 1, 2].map((i) => <rect key={i} x={24 + i * 122} y="16" width="110" height="52" rx="10" fill={W} stroke={L} />)}
          {[0, 1, 2].map((i) => <rect key={i} x={36 + i * 122} y="30" width={40 + i * 10} height="10" rx="4" fill={i === 2 ? G : B} />)}
          <rect x="24" y="80" width="352" height="144" rx="12" fill={W} stroke={L} />
          {[50, 80, 60, 110, 90, 130, 120].map((h, i) => <rect key={i} x={48 + i * 46} y={210 - h} width="26" height={h} rx="5" fill={i % 2 ? S : B} opacity=".85" className="wp-bar" style={{ animationDelay: `${i * 0.08}s` }} />)}
        </g>
      );
    case 'Email':
    default:
      return (
        <g>
          <rect x="90" y="10" width="220" height="220" rx="12" fill={W} stroke={L} />
          <rect x="90" y="10" width="220" height="50" rx="12" fill={B} />
          <rect x="110" y="28" width="70" height="12" rx="4" fill={W} opacity=".9" />
          <rect x="110" y="78" width="160" height="12" rx="4" fill="#0A0F1F" opacity=".8" />
          {[100, 116, 132].map((y, i) => <rect key={y} x="110" y={y} width={180 - i * 30} height="8" rx="4" fill={L} />)}
          <rect x="110" y="156" width="100" height="26" rx="13" fill={S} className="wp-grow" />
          <rect x="110" y="198" width="180" height="6" rx="3" fill={L} />
        </g>
      );
  }
}
