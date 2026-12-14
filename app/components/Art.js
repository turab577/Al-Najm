// Inline SVG illustrations in the site palette (navy, gold, teal).
const G = "#D9AE5F", G2 = "#F0D49B", T = "#2A9D8F";

const Defs = ({ id }) => (
  <defs>
    <linearGradient id={`bg${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1C3166" /><stop offset="1" stopColor="#0A1633" /></linearGradient>
    <radialGradient id={`glow${id}`}><stop offset="0" stopColor={G2} stopOpacity=".55" /><stop offset="1" stopColor={G2} stopOpacity="0" /></radialGradient>
    <linearGradient id={`gold${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={G2} /><stop offset="1" stopColor={G} /></linearGradient>
  </defs>
);

const Stars = () => (
  <g fill={G2}>
    {[[60, 60, 2], [140, 40, 1.5], [520, 70, 2], [470, 30, 1.2], [560, 150, 1.5], [90, 160, 1.2], [420, 110, 1]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} opacity=".8" />)}
    <path d="M500 190l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" opacity=".9" />
    <path d="M110 110l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" opacity=".7" />
  </g>
);

function Quran({ id }) {
  return (
    <>
      <rect width="600" height="450" fill={`url(#bg${id})`} />
      <Stars />
      {/* arch window */}
      <path d="M190 450V210c0-70 50-120 110-150 60 30 110 80 110 150v240" fill="#0A1633" stroke={G} strokeOpacity=".5" strokeWidth="2" />
      <path d="M212 450V215c0-58 40-100 88-126 48 26 88 68 88 126v235" fill="none" stroke={G} strokeOpacity=".25" strokeWidth="1.5" />
      <circle cx="300" cy="300" r="170" fill={`url(#glow${id})`} />
      {/* hanging lantern */}
      <g transform="translate(470 0)">
        <line x1="0" y1="0" x2="0" y2="120" stroke={G} strokeWidth="1.5" />
        <circle cx="0" cy="170" r="55" fill={`url(#glow${id})`} />
        <path d="M-14 120h28l10 18-6 48-12 14h-12l-12-14-6-48z" fill={`url(#gold${id})`} />
        <path d="M-8 140h16l4 40-6 8h-12l-6-8z" fill="#FFF6DD" opacity=".9" />
        <path d="M-6 214h12l-6 14z" fill={G} />
      </g>
      {/* rehal stand */}
      <g stroke={`url(#gold${id})`} strokeWidth="14" strokeLinecap="round">
        <line x1="215" y1="345" x2="385" y2="420" />
        <line x1="385" y1="345" x2="215" y2="420" />
      </g>
      {/* open book */}
      <path d="M300 268c-40-22-95-26-140-12v92c45-14 100-10 140 12z" fill="#FBF3E2" />
      <path d="M300 268c40-22 95-26 140-12v92c-45-14-100-10-140 12z" fill="#F4E6C6" />
      <path d="M160 256v92c45-14 100-10 140 12 40-22 95-26 140-12v-92" fill="none" stroke={G} strokeWidth="3" />
      <line x1="300" y1="268" x2="300" y2="360" stroke={G} strokeWidth="2" />
      <g stroke={G} strokeOpacity=".55" strokeWidth="2.5" strokeLinecap="round">
        {[0, 1, 2, 3, 4].map((i) => <g key={i}><line x1="178" y1={280 + i * 13} x2={285} y2={286 + i * 13 - i * 0.5} /><line x1="315" y1={286 + i * 13 - i * 0.5} x2="422" y2={280 + i * 13} /></g>)}
      </g>
      {/* ribbon */}
      <path d="M300 360v40l-7-8-7 8v-36" fill={T} />
    </>
  );
}

function Mosque({ id }) {
  return (
    <>
      <rect width="600" height="450" fill={`url(#bg${id})`} />
      <Stars />
      {/* crescent */}
      <circle cx="140" cy="95" r="38" fill={G2} />
      <circle cx="156" cy="85" r="34" fill="#1A2E60" />
      <circle cx="300" cy="300" r="220" fill={`url(#glow${id})`} opacity=".6" />
      {/* minarets */}
      {[150, 450].map((x) => (
        <g key={x} fill="#0A1633" stroke={G} strokeOpacity=".7" strokeWidth="2">
          <rect x={x - 12} y="180" width="24" height="200" />
          <rect x={x - 17} y="225" width="34" height="8" />
          <path d={`M${x - 12} 180l12-40 12 40z`} />
          <line x1={x} y1="140" x2={x} y2="122" stroke={G} />
        </g>
      ))}
      {/* main dome + body */}
      <g fill="#0A1633" stroke={G} strokeWidth="2.5">
        <path d="M210 260c0-60 40-95 90-110 50 15 90 50 90 110z" />
        <rect x="190" y="260" width="220" height="120" />
        <path d="M270 380v-55c0-18 14-30 30-36 16 6 30 18 30 36v55" fill="#13224A" />
      </g>
      <line x1="300" y1="150" x2="300" y2="118" stroke={G} strokeWidth="2.5" />
      <circle cx="300" cy="112" r="6" fill={G} />
      {[220, 360].map((x) => <path key={x} d={`M${x} 345v-30c0-9 6-15 10-18 4 3 10 9 10 18v30z`} fill="#FFF6DD" opacity=".85" />)}
      {/* ground */}
      <rect x="0" y="380" width="600" height="70" fill="#081129" />
      <line x1="0" y1="380" x2="600" y2="380" stroke={G} strokeOpacity=".4" strokeWidth="2" />
    </>
  );
}

function Online({ id }) {
  return (
    <>
      <rect width="600" height="450" fill={`url(#bg${id})`} />
      <Stars />
      <circle cx="300" cy="230" r="200" fill={`url(#glow${id})`} opacity=".5" />
      {/* laptop */}
      <rect x="150" y="110" width="300" height="190" rx="12" fill="#0A1633" stroke={G} strokeWidth="3" />
      <rect x="165" y="125" width="270" height="160" rx="6" fill="#13224A" />
      {/* tutor on screen */}
      <circle cx="245" cy="185" r="22" fill={G2} />
      <path d="M205 270c0-30 18-50 40-50s40 20 40 50z" fill={T} />
      <path d="M223 180c2-20 14-28 22-28s20 8 22 28c-6-10-14-14-22-14s-16 4-22 14z" fill="#FBF3E2" />
      {/* lesson panel */}
      <rect x="310" y="150" width="105" height="110" rx="8" fill="#FBF3E2" />
      <text x="362" y="222" textAnchor="middle" fontSize="54" fill="#1C3166" fontFamily="Amiri, serif">ب</text>
      <rect x="325" y="238" width="75" height="5" rx="2.5" fill={G} />
      <path d="M120 300h360l22 30H98z" fill={`url(#gold${id})`} />
      <rect x="270" y="306" width="60" height="6" rx="3" fill="#0A1633" opacity=".35" />
      {/* speech bubble */}
      <g transform="translate(455 70)">
        <rect width="90" height="56" rx="14" fill={T} />
        <path d="M18 56l-6 16 22-16z" fill={T} />
        <text x="45" y="38" textAnchor="middle" fontSize="24" fill="#fff" fontFamily="Amiri, serif">اقرأ</text>
      </g>
      {/* small book */}
      <g transform="translate(70 330)">
        <path d="M60 10c-18-10-42-12-60-6v42c18-6 42-4 60 6 18-10 42-12 60-6V4c-18-6-42-4-60 6z" fill="#FBF3E2" stroke={G} strokeWidth="2" />
        <line x1="60" y1="10" x2="60" y2="52" stroke={G} strokeWidth="2" />
      </g>
    </>
  );
}

const scenes = { quran: Quran, mosque: Mosque, online: Online };

export default function Art({ scene = "quran", id = scene, className, label }) {
  const S = scenes[scene] || Quran;
  return (
    <svg viewBox="0 0 600 450" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label={label || scene} style={{ width: "100%", height: "100%", display: "block" }}>
      <Defs id={id} />
      <S id={id} />
    </svg>
  );
}
