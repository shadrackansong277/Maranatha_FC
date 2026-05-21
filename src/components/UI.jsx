import { useEffect, useRef, useState } from 'react';

// ── Avatar ──────────────────────────────────────────────
const AVATAR_COLORS = [
  { bg: 'rgba(200,255,0,0.12)',   fg: '#C8FF00' },
  { bg: 'rgba(56,182,255,0.12)',  fg: '#38b6ff' },
  { bg: 'rgba(255,60,60,0.12)',   fg: '#ff6b6b' },
  { bg: 'rgba(255,170,0,0.12)',   fg: '#ffaa00' },
  { bg: 'rgba(180,100,255,0.12)', fg: '#c87aff' },
];
export function Avatar({ name, size = 38, id = 1 }) {
  const c = AVATAR_COLORS[(id - 1) % AVATAR_COLORS.length];
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  return (
    <div className="avatar" style={{ width: size, height: size, background: c.bg, color: c.fg, fontSize: size * 0.36 }}>
      {initials}
    </div>
  );
}

// ── AnimatedNumber ───────────────────────────────────────
export function AnimatedNumber({ value, decimals = 0, suffix = '' }) {
  const [display, setDisplay] = useState(0);
  const raf = useRef(null);
  useEffect(() => {
    const target = parseFloat(value);
    const start = 0;
    const duration = 900;
    const startTime = performance.now();
    const tick = (now) => {
      const p = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(+(start + (target - start) * eased).toFixed(decimals));
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [value]);
  return <>{display.toFixed(decimals)}{suffix}</>;
}

// ── Tag ─────────────────────────────────────────────────
export function Tag({ children, color = 'lime' }) {
  return <span className={`tag tag-${color}`}>{children}</span>;
}

// ── PosBadge ────────────────────────────────────────────
export function PosBadge({ pos }) {
  const map = { fw:'FW', mf:'MF', df:'DF', gk:'GK' };
  return <span className={`pos pos-${pos}`}>{map[pos] || pos.toUpperCase()}</span>;
}

// ── StatusTag ────────────────────────────────────────────
export function StatusTag({ status }) {
  const map = { Fit:'lime', Recovering:'amber', Injured:'red', Suspended:'amber' };
  return <Tag color={map[status] || 'dim'}>{status}</Tag>;
}

// ── Card ─────────────────────────────────────────────────
export function Card({ children, style, className = 'card', onClick }) {
  return <div className={className} style={style} onClick={onClick}>{children}</div>;
}

// ── CardLabel ────────────────────────────────────────────
export function CardLabel({ children, style }) {
  return <div className="card-label" style={style}>{children}</div>;
}

// ── Btn ──────────────────────────────────────────────────
export function Btn({ children, lime, ghost, icon, onClick, style, type = 'button', disabled, full }) {
  const cls = ['btn', lime ? 'btn-lime' : '', ghost ? 'btn-ghost' : '', full ? 'btn-full' : ''].filter(Boolean).join(' ');
  return (
    <button type={type} className={cls} onClick={onClick} style={{ width: full ? '100%' : undefined, opacity: disabled ? 0.5 : 1, ...style }} disabled={disabled}>
      {icon && <i className={`ti ti-${icon}`} style={{ fontSize: 15 }} />}
      {children}
    </button>
  );
}

// ── IconBtn ──────────────────────────────────────────────
export function IconBtn({ icon, onClick, style }) {
  return (
    <button className="btn btn-icon btn-ghost" onClick={onClick} style={style}>
      <i className={`ti ti-${icon}`} style={{ fontSize: 18 }} />
    </button>
  );
}

// ── FormGroup ────────────────────────────────────────────
export function FormGroup({ label, children, full, style }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, gridColumn: full ? '1/-1' : undefined, ...style }}>
      <label className="form-label">{label}</label>
      {children}
    </div>
  );
}

// ── RatingBar ────────────────────────────────────────────
export function RatingBar({ value, max = 10 }) {
  return (
    <div className="rating-wrap">
      <span className="rating-num">{value}</span>
      <div className="rating-track">
        <div className="rating-fill" style={{ width: `${(value / max) * 100}%` }} />
      </div>
    </div>
  );
}

// ── SkillBar ─────────────────────────────────────────────
export function SkillBar({ name, value }) {
  const color = value >= 80 ? 'var(--lime)' : value >= 60 ? 'var(--amber)' : 'var(--red)';
  return (
    <div className="skill-row">
      <div className="skill-name">{name}</div>
      <div className="skill-track">
        <div className="skill-fill" style={{ width: `${value}%`, background: color }} />
      </div>
      <div className="skill-val" style={{ color }}>{value}</div>
    </div>
  );
}

// ── SectionHead ──────────────────────────────────────────
export function SectionHead({ title, children }) {
  return (
    <div className="section-head">
      <div className="section-title">{title}</div>
      {children}
    </div>
  );
}

// ── Divider ──────────────────────────────────────────────
export function Divider({ style }) {
  return <div className="divider" style={style} />;
}

// ── MatchResult ──────────────────────────────────────────
export function MatchResult({ match, isMaranatha = true }) {
  const marHome = match.home === 'Maranatha FC';
  const mScore  = marHome ? match.hg : match.ag;
  const oScore  = marHome ? match.ag : match.hg;
  const won     = mScore > oScore;
  const drew    = mScore === oScore;
  const resultColor = won ? 'var(--lime)' : drew ? 'var(--amber)' : 'var(--red)';
  const resultTag   = won ? 'lime' : drew ? 'amber' : 'red';
  const label       = won ? 'W' : drew ? 'D' : 'L';
  const opp = marHome ? match.away : match.home;

  return (
    <div className="match-card fade-up" style={{ marginBottom: 10 }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 10 }}>
        <div style={{ fontSize:11, color:'var(--muted)', fontFamily:'var(--font-data)', letterSpacing:'0.06em' }}>
          {match.comp} · {new Date(match.date).toLocaleDateString('en-GB',{day:'numeric',month:'short'})}
        </div>
        <Tag color={resultTag}>{label}</Tag>
      </div>
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        <div style={{ flex:1, textAlign: marHome ? 'left' : 'right' }}>
          <div style={{ fontFamily:'var(--font-display)', fontSize:13, letterSpacing:'0.06em', color:'var(--lime)' }}>MARANATHA FC</div>
        </div>
        <div style={{ fontFamily:'var(--font-display)', fontSize:28, letterSpacing:'0.04em', color: resultColor, textAlign:'center', minWidth:80 }}>
          {marHome ? `${match.hg} – ${match.ag}` : `${match.ag} – ${match.hg}`}
        </div>
        <div style={{ flex:1, textAlign: marHome ? 'right' : 'left' }}>
          <div style={{ fontFamily:'var(--font-display)', fontSize:13, letterSpacing:'0.06em', color:'var(--muted)', textTransform:'uppercase' }}>{opp}</div>
        </div>
      </div>
      <div style={{ textAlign:'center', marginTop:6, fontSize:11, color:'var(--muted)', fontFamily:'var(--font-data)' }}>
        {match.venue} · {match.stadium || 'Koforidua Sports Stadium'}
      </div>
    </div>
  );
}

// ── PlayerChip ───────────────────────────────────────────
export function PlayerChip({ player, onClick, stat, statLabel }) {
  return (
    <div className="player-chip" onClick={onClick} style={{ marginBottom: 8 }}>
      <Avatar name={`${player.first} ${player.last}`} size={40} id={player.id} />
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontWeight:600, fontSize:13, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>
          {player.first} {player.last}
        </div>
        <div style={{ fontSize:11, color:'var(--muted)', display:'flex', alignItems:'center', gap:6, marginTop:2 }}>
          <PosBadge pos={player.pos} />
          <span>#{player.num}</span>
        </div>
      </div>
      {stat !== undefined && (
        <div style={{ textAlign:'right' }}>
          <div style={{ fontFamily:'var(--font-display)', fontSize:22, color:'var(--lime)' }}>{stat}</div>
          <div style={{ fontSize:10, color:'var(--muted)', fontFamily:'var(--font-data)', letterSpacing:'0.06em', textTransform:'uppercase' }}>{statLabel}</div>
        </div>
      )}
    </div>
  );
}

// ── FormRow (shorthand) ──────────────────────────────────
export function FormRow({ children }) {
  return <div className="form-grid">{children}</div>;
}

// ── Alert ────────────────────────────────────────────────
export function Alert({ children, color = 'lime', icon = 'circle-check', onClose }) {
  return (
    <div className={`alert alert-${color}`} style={{ animation: 'fadeUp 0.3s ease' }}>
      <i className={`ti ti-${icon}`} style={{ fontSize:16, flexShrink:0 }} />
      <span style={{ flex:1 }}>{children}</span>
      {onClose && <i className="ti ti-x" style={{ fontSize:14, cursor:'pointer', flexShrink:0 }} onClick={onClose} />}
    </div>
  );
}

// ── EmptyState ───────────────────────────────────────────
export function EmptyState({ icon = 'mood-empty', message = 'Nothing here yet' }) {
  return (
    <div className="empty-state">
      <i className={`ti ti-${icon}`} />
      <p>{message}</p>
    </div>
  );
}

// ── Donut chart (canvas) ─────────────────────────────────
export function DonutChart({ segments, size = 90 }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext('2d');
    const total = segments.reduce((a, s) => a + s.value, 0);
    let start = -Math.PI / 2;
    const cx = size / 2, cy = size / 2, r = size * 0.42, inner = size * 0.26;
    ctx.clearRect(0, 0, size, size);
    segments.forEach(s => {
      const angle = (s.value / total) * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, start + angle);
      ctx.closePath(); ctx.fillStyle = s.color; ctx.fill();
      start += angle;
    });
    ctx.beginPath(); ctx.arc(cx, cy, inner, 0, Math.PI * 2);
    ctx.fillStyle = '#131514'; ctx.fill();
  }, [segments, size]);
  return <canvas ref={ref} width={size} height={size} style={{ flexShrink: 0 }} />;
}

// ── StatCard ─────────────────────────────────────────────
export function StatCard({ label, value, sub, subUp, accentColor, decimals = 0, suffix = '', delay = 0 }) {
  return (
    <div className={`stat-card fade-up-${delay}`}>
      <div className="stat-accent" style={{ background: accentColor || 'var(--lime)' }} />
      <div className="stat-label">{label}</div>
      <div className="stat-value" style={{ color: accentColor || 'var(--lime)' }}>
        <AnimatedNumber value={value} decimals={decimals} suffix={suffix} />
      </div>
      {sub && (
        <div className="stat-sub" style={{ color: subUp ? 'var(--lime)' : 'var(--muted)' }}>
          {subUp && <i className="ti ti-trending-up" style={{ fontSize:11 }} />}
          {sub}
        </div>
      )}
    </div>
  );
}
