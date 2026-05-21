import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { skillsData, feedbackData } from '../data/mockData';
import { Avatar, Tag, StatusTag, PosBadge, RatingBar, SkillBar, Card, CardLabel, Btn, SectionHead, Divider, EmptyState } from '../components/UI';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip } from 'chart.js';
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

const POS_FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'fw',  label: 'Forwards'   },
  { key: 'mf',  label: 'Midfielders'},
  { key: 'df',  label: 'Defenders'  },
  { key: 'gk',  label: 'GKs'        },
];
const SORT_OPTIONS = [
  { key:'rating', label:'Rating'  },
  { key:'goals',  label:'Goals'   },
  { key:'assists',label:'Assists' },
  { key:'apps',   label:'Apps'    },
];

// ── Player Detail ────────────────────────────────────────
export function PlayerDetail() {
  const { id } = useParams();
  const { players, feedback, updatePlayerStatus } = useApp();
  const navigate = useNavigate();

  const player = players.find(p => p.id === parseInt(id));
  if (!player) return (
    <div style={{ padding: 40, textAlign: 'center' }}>
      <p style={{ color: 'var(--muted)' }}>Player not found.</p>
      <Btn onClick={() => navigate('/players')} style={{ marginTop: 12 }}>← Back to Squad</Btn>
    </div>
  );

  const fullName = `${player.first} ${player.last}`;
  const skills = skillsData[player.id];
  const fb = feedback[player.id] || feedbackData[player.id] || [];

  const performanceData = {
    labels: ['Aug','Sep','Oct','Nov','Dec','Jan'],
    datasets: [{ data: [1,2,1,3,2,3].map(v => v * (player.goals / 12 || 0.5)), backgroundColor: 'rgba(200,255,0,0.25)', borderRadius: 3 }],
  };

  return (
    <div>
      <Btn ghost icon="arrow-left" onClick={() => navigate('/players')} style={{ marginBottom: 16, fontSize: 12 }}>Back to Squad</Btn>

      {/* Hero */}
      <div className="profile-hero" data-num={player.num} style={{ marginBottom: 14 }}>
        <Avatar name={fullName} size={72} id={player.id} />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily:'var(--font-display)', fontSize:32, letterSpacing:'0.04em', lineHeight:1 }}>{fullName.toUpperCase()}</div>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginTop:8, flexWrap:'wrap' }}>
            <PosBadge pos={player.pos} />
            <span style={{ fontFamily:'var(--font-data)', color:'var(--muted)', fontSize:12 }}>#{player.num}</span>
            <span style={{ fontFamily:'var(--font-data)', color:'var(--muted)', fontSize:12 }}>{player.squad} Team</span>
            <StatusTag status={player.status} />
          </div>
          {player.rating > 0 && (
            <div style={{ marginTop:10, maxWidth:200 }}>
              <RatingBar value={player.rating} />
            </div>
          )}
        </div>
        <div style={{ display:'flex', gap:8, flexShrink:0 }}>
          <select
            value={player.status}
            onChange={e => updatePlayerStatus(player.id, e.target.value)}
            style={{ fontSize:12, padding:'6px 10px', width:'auto' }}
          >
            {['Fit','Recovering','Injured','Suspended'].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10, marginBottom:14 }}>
        {[
          { label:'Goals',    val: player.goals,   color:'var(--lime)'  },
          { label:'Assists',  val: player.assists,  color:'var(--sky)'   },
          { label:'Tackles',  val: player.tackles,  color:'var(--amber)' },
          { label:'Apps',     val: player.apps,     color:'var(--snow)'  },
        ].map(s => (
          <Card key={s.label} style={{ padding:'12px 14px' }}>
            <div style={{ fontSize:10, color:'var(--muted)', fontFamily:'var(--font-data)', letterSpacing:'0.1em', marginBottom:6 }}>{s.label}</div>
            <div style={{ fontFamily:'var(--font-display)', fontSize:30, color: s.color }}>{s.val}</div>
          </Card>
        ))}
      </div>

      <div className="grid-2" style={{ gap: 14 }}>
        {/* Personal info */}
        <Card>
          <CardLabel>Personal Information</CardLabel>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px 20px', fontSize:13 }}>
            {[
              { label:'Full Name',   val: fullName },
              { label:'Date of Birth', val: player.dob ? new Date(player.dob).toLocaleDateString('en-GB') : '—' },
              { label:'Nationality', val: player.nation || 'Ghanaian' },
              { label:'Blood Type',  val: player.blood || '—' },
              { label:'Preferred Foot', val: player.foot },
              { label:'Phone',       val: player.phone },
              { label:'Address',     val: player.addr || '—' },
              { label:'Emergency',   val: player.ename ? `${player.ename} · ${player.ephone}` : '—' },
            ].map(r => (
              <div key={r.label}>
                <div style={{ fontSize:10, color:'var(--muted)', fontFamily:'var(--font-data)', letterSpacing:'0.08em', marginBottom:2 }}>{r.label}</div>
                <div style={{ fontWeight:500 }}>{r.val}</div>
              </div>
            ))}
          </div>
          {player.medNotes && player.medNotes !== 'None' && (
            <>
              <Divider />
              <div style={{ fontSize:11, color:'var(--amber)', fontFamily:'var(--font-data)', letterSpacing:'0.06em', marginBottom:6 }}>⚠ MEDICAL NOTES</div>
              <div style={{ fontSize:13, lineHeight:1.6 }}>{player.medNotes}</div>
            </>
          )}
        </Card>

        {/* Skills */}
        <Card>
          <CardLabel>Skill Assessment</CardLabel>
          {skills ? Object.entries(skills).map(([k, v]) => (
            <SkillBar key={k} name={k} value={v} />
          )) : <EmptyState icon="chart-bar" message="No skill data recorded yet" />}
        </Card>

        {/* Performance chart */}
        <Card>
          <CardLabel>Monthly Goal Contributions</CardLabel>
          <div style={{ height: 140 }}>
            <Bar data={performanceData} options={{
              responsive: true, maintainAspectRatio: false,
              plugins: { legend: { display: false }, tooltip: { backgroundColor:'#191c1a', borderColor:'#2a2f2a', borderWidth:1, titleColor:'#f2f5f2', bodyColor:'#6b7a6e' } },
              scales: {
                x: { grid: { color:'rgba(255,255,255,0.04)' }, ticks: { color:'#6b7a6e', font:{ size:11 } } },
                y: { grid: { color:'rgba(255,255,255,0.04)' }, ticks: { color:'#6b7a6e', font:{ size:11 } }, beginAtZero:true },
              },
            }} />
          </div>
        </Card>

        {/* Coach feedback */}
        <Card>
          <CardLabel>Coach Feedback</CardLabel>
          {fb.length === 0
            ? <EmptyState icon="message" message="No feedback recorded yet" />
            : fb.map((f, i) => (
              <div key={i} className="feedback-item" style={{ marginBottom: i < fb.length - 1 ? 10 : 0 }}>
                <div className="feedback-meta">
                  <span style={{ fontSize:11, color:'var(--lime)', fontFamily:'var(--font-data)' }}>{f.coach}</span>
                  <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                    <span style={{ fontFamily:'var(--font-data)', fontSize:11, color:'var(--muted)' }}>{f.date}</span>
                    <span style={{ fontFamily:'var(--font-display)', fontSize:16, color:'var(--lime)' }}>{f.rating}/10</span>
                  </div>
                </div>
                <div className="feedback-text">{f.text}</div>
              </div>
            ))
          }
        </Card>
      </div>
    </div>
  );
}

// ── Players List ─────────────────────────────────────────
export default function Players() {
  const { players } = useApp();
  const navigate = useNavigate();
  const [posFilter, setPosFilter] = useState('all');
  const [sortKey, setSortKey] = useState('rating');
  const [search, setSearch] = useState('');

  const filtered = players
    .filter(p => posFilter === 'all' || p.pos === posFilter)
    .filter(p => {
      const q = search.toLowerCase();
      return !q || `${p.first} ${p.last}`.toLowerCase().includes(q) || String(p.num).includes(q);
    })
    .sort((a, b) => b[sortKey] - a[sortKey]);

  return (
    <div>
      {/* Controls */}
      <div style={{ display:'flex', gap:10, marginBottom:16, flexWrap:'wrap', alignItems:'center' }}>
        <div style={{ position:'relative', flex:1, minWidth:200 }}>
          <i className="ti ti-search" style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'var(--muted)', fontSize:15, pointerEvents:'none' }} />
          <input
            placeholder="Search by name or number..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ paddingLeft: 38 }}
          />
        </div>
        <select value={sortKey} onChange={e => setSortKey(e.target.value)} style={{ width:'auto', minWidth:130 }}>
          {SORT_OPTIONS.map(o => <option key={o.key} value={o.key}>Sort: {o.label}</option>)}
        </select>
        <Btn lime icon="user-plus" onClick={() => navigate('/register')}>Add Player</Btn>
      </div>

      {/* Position filter tabs */}
      <div className="tabs" style={{ marginBottom:14 }}>
        {POS_FILTERS.map(f => (
          <button key={f.key} className={`tab${posFilter === f.key ? ' active' : ''}`} onClick={() => setPosFilter(f.key)}>
            {f.label} {f.key !== 'all' && `(${players.filter(p => p.pos === f.key).length})`}
          </button>
        ))}
      </div>

      {/* Table (desktop) */}
      <Card className="card" style={{ display:'block', overflowX:'auto' }}>
        {filtered.length === 0
          ? <EmptyState icon="users" message="No players match your filters" />
          : (
            <div className="tbl-wrap">
              <table>
                <thead>
                  <tr>
                    <th>#</th><th>Player</th><th>Pos</th><th>Age</th>
                    <th>Apps</th><th>Goals</th><th>Assists</th><th>Tackles</th>
                    <th>Rating</th><th>Status</th><th></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(p => (
                    <tr key={p.id} onClick={() => navigate(`/players/${p.id}`)}>
                      <td style={{ fontFamily:'var(--font-data)', color:'var(--muted)', fontWeight:500 }}>{p.num}</td>
                      <td>
                        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                          <Avatar name={`${p.first} ${p.last}`} size={32} id={p.id} />
                          <div>
                            <div style={{ fontWeight:600, fontSize:13 }}>{p.first} {p.last}</div>
                            <div style={{ fontSize:11, color:'var(--muted)' }}>{p.squad} Team</div>
                          </div>
                        </div>
                      </td>
                      <td><PosBadge pos={p.pos} /></td>
                      <td style={{ fontFamily:'var(--font-data)' }}>{p.age}</td>
                      <td style={{ fontFamily:'var(--font-data)' }}>{p.apps}</td>
                      <td style={{ fontFamily:'var(--font-display)', fontSize:18, color:'var(--lime)' }}>{p.goals}</td>
                      <td style={{ fontFamily:'var(--font-display)', fontSize:18, color:'var(--sky)' }}>{p.assists}</td>
                      <td style={{ fontFamily:'var(--font-display)', fontSize:18, color:'var(--amber)' }}>{p.tackles}</td>
                      <td style={{ minWidth:100 }}><RatingBar value={p.rating} /></td>
                      <td><StatusTag status={p.status} /></td>
                      <td>
                        <Btn ghost style={{ padding:'6px 10px', fontSize:12 }}>
                          <i className="ti ti-arrow-right" style={{ fontSize:14 }} />
                        </Btn>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        }
      </Card>

      {/* Summary footer */}
      <div style={{ display:'flex', gap:16, marginTop:12, flexWrap:'wrap' }}>
        {[
          { label:'Fit',        count: players.filter(p=>p.status==='Fit').length,        color:'var(--lime)'  },
          { label:'Recovering', count: players.filter(p=>p.status==='Recovering').length, color:'var(--amber)' },
          { label:'Injured',    count: players.filter(p=>p.status==='Injured').length,    color:'var(--red)'   },
          { label:'Suspended',  count: players.filter(p=>p.status==='Suspended').length,  color:'var(--muted)' },
        ].map(s => (
          <div key={s.label} style={{ fontSize:12, color:'var(--muted)', display:'flex', alignItems:'center', gap:6, fontFamily:'var(--font-data)' }}>
            <div style={{ width:8, height:8, borderRadius:'50%', background: s.color }} />
            {s.count} {s.label}
          </div>
        ))}
      </div>
    </div>
  );
}
