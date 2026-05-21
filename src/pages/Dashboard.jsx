import { useNavigate } from 'react-router-dom';
import { Bar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend } from 'chart.js';
import { useApp } from '../contexts/AppContext';
import { matches, upcoming, monthlyData, standingsData } from '../data/mockData';
import { StatCard, Card, CardLabel, Tag, PosBadge, Avatar, PlayerChip, MatchResult, DonutChart, SectionHead, Btn } from '../components/UI';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const chartDefaults = {
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: false }, tooltip: { backgroundColor: '#191c1a', borderColor: '#2a2f2a', borderWidth: 1, titleColor: '#f2f5f2', bodyColor: '#6b7a6e', padding: 10 } },
  scales: {
    x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#6b7a6e', font: { family: "'DM Mono', monospace", size: 11 } } },
    y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#6b7a6e', font: { family: "'DM Mono', monospace", size: 11 } }, beginAtZero: true },
  },
};

function FormDot({ result }) {
  const color = result === 'W' ? '#C8FF00' : result === 'D' ? '#ffaa00' : '#ff3c3c';
  return (
    <div style={{ width: 20, height: 20, borderRadius: '50%', background: color, display:'flex', alignItems:'center', justifyContent:'center', fontSize:9, fontWeight:700, color: result === 'W' ? '#080909' : '#fff', fontFamily:'var(--font-data)' }}>
      {result}
    </div>
  );
}

export default function Dashboard() {
  const { players } = useApp();
  const navigate = useNavigate();

  const totalGoals = players.reduce((s, p) => s + p.goals, 0);
  const injuredCount = players.filter(p => p.status === 'Injured' || p.status === 'Recovering').length;
  const topScorer = [...players].sort((a, b) => b.goals - a.goals)[0];
  const wins = 17, draws = 4, losses = 3;

  const barData = {
    labels: monthlyData.labels,
    datasets: [{
      data: monthlyData.goals,
      backgroundColor: monthlyData.goals.map((_, i) => i === monthlyData.goals.length - 1 ? '#C8FF00' : 'rgba(200,255,0,0.2)'),
      borderRadius: 4,
      borderSkipped: false,
    }],
  };

  const recentFive = [...matches].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
  const topScorers = [...players].sort((a, b) => b.goals - a.goals).slice(0, 5);

  return (
    <div>
      {/* Hero stats */}
      <div className="stat-grid fade-up">
        <StatCard label="Total Players" value={players.length} sub="Registered squad" accentColor="var(--lime)" delay={1} />
        <StatCard label="Season Goals" value={totalGoals} sub={`+${monthlyData.goals[5]} this month`} subUp accentColor="var(--lime)" delay={2} />
        <StatCard label="Win Rate" value={Math.round((wins / (wins + draws + losses)) * 100)} suffix="%" sub="+8% vs last season" subUp accentColor="var(--sky)" delay={3} />
        <StatCard label="Unavailable" value={injuredCount} sub="Injured / Recovering" accentColor="var(--red)" delay={4} />
      </div>

      {/* Main grid */}
      <div className="grid-3-1" style={{ gap: 14 }}>
        {/* LEFT */}
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>

          {/* Goals chart */}
          <Card className="card fade-up-2">
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14 }}>
              <CardLabel style={{ marginBottom:0 }}>Goals Per Month — 2024/25</CardLabel>
              <Tag color="lime">Season</Tag>
            </div>
            <div style={{ height: 120 }}>
              <Bar data={barData} options={{ ...chartDefaults, plugins: { ...chartDefaults.plugins } }} />
            </div>
          </Card>

          {/* Recent results */}
          <Card className="card fade-up-3">
            <SectionHead title="Recent Results">
              <Btn ghost icon="arrow-right" onClick={() => navigate('/matches')} style={{ fontSize:12, padding:'5px 10px' }}>All Matches</Btn>
            </SectionHead>
            {recentFive.map(m => <MatchResult key={m.id} match={m} />)}
          </Card>

          {/* League Table */}
          <Card className="card fade-up-4">
            <SectionHead title="League Standings">
              <Tag color="lime">GFA Premier</Tag>
            </SectionHead>
            <div className="tbl-wrap">
              <table>
                <thead>
                  <tr>
                    <th>#</th><th>Club</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GD</th><th>Pts</th><th>Form</th>
                  </tr>
                </thead>
                <tbody>
                  {standingsData.map(row => {
                    const isUs = row.team === 'Maranatha FC';
                    return (
                      <tr key={row.pos} style={{ background: isUs ? 'rgba(200,255,0,0.04)' : undefined }}>
                        <td style={{ fontFamily:'var(--font-data)', color: isUs ? 'var(--lime)' : 'var(--muted)' }}>{row.pos}</td>
                        <td style={{ fontWeight: isUs ? 700 : 400, color: isUs ? 'var(--lime)' : 'var(--snow)', whiteSpace:'nowrap' }}>
                          {isUs && <span style={{ marginRight:6 }}>●</span>}{row.team}
                        </td>
                        <td style={{ fontFamily:'var(--font-data)' }}>{row.p}</td>
                        <td style={{ fontFamily:'var(--font-data)', color:'var(--lime)' }}>{row.w}</td>
                        <td style={{ fontFamily:'var(--font-data)' }}>{row.d}</td>
                        <td style={{ fontFamily:'var(--font-data)', color:'var(--red)' }}>{row.l}</td>
                        <td style={{ fontFamily:'var(--font-data)' }}>{row.gf - row.ga > 0 ? '+' : ''}{row.gf - row.ga}</td>
                        <td style={{ fontFamily:'var(--font-data)', fontWeight:700 }}>{row.pts}</td>
                        <td><div style={{ display:'flex', gap:3 }}>{row.form.map((f, i) => <FormDot key={i} result={f} />)}</div></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* RIGHT */}
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>

          {/* Season summary donut */}
          <Card className="card fade-up-2">
            <CardLabel>Season Record</CardLabel>
            <div style={{ display:'flex', alignItems:'center', gap:20, marginBottom:16 }}>
              <DonutChart size={90} segments={[
                { value: wins,   color: '#C8FF00' },
                { value: draws,  color: '#ffaa00' },
                { value: losses, color: '#ff3c3c' },
              ]} />
              <div className="donut-legend">
                <div className="legend-row"><div className="legend-dot" style={{ background:'var(--lime)' }} /><div className="legend-label">Wins</div><div className="legend-val" style={{ color:'var(--lime)' }}>{wins}</div></div>
                <div className="legend-row"><div className="legend-dot" style={{ background:'var(--amber)' }} /><div className="legend-label">Draws</div><div className="legend-val" style={{ color:'var(--amber)' }}>{draws}</div></div>
                <div className="legend-row"><div className="legend-dot" style={{ background:'var(--red)' }} /><div className="legend-label">Losses</div><div className="legend-val" style={{ color:'var(--red)' }}>{losses}</div></div>
              </div>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
              {[
                { label:'Goals For',  val: totalGoals,     color:'var(--lime)' },
                { label:'Goals Agst', val: 18,             color:'var(--red)' },
                { label:'Clean Sheets',val: 9,             color:'var(--sky)' },
                { label:'Avg Rating', val: '7.4',          color:'var(--amber)' },
              ].map(s => (
                <div key={s.label} style={{ background:'var(--surface2)', borderRadius:'var(--r)', padding:'10px 12px' }}>
                  <div style={{ fontSize:10, color:'var(--muted)', fontFamily:'var(--font-data)', letterSpacing:'0.08em', marginBottom:4 }}>{s.label}</div>
                  <div style={{ fontFamily:'var(--font-display)', fontSize:24, color: s.color }}>{s.val}</div>
                </div>
              ))}
            </div>
          </Card>

          {/* Top scorers */}
          <Card className="card fade-up-3">
            <SectionHead title="Top Scorers">
              <Btn ghost icon="users" onClick={() => navigate('/players')} style={{ fontSize:12, padding:'5px 10px' }}>Squad</Btn>
            </SectionHead>
            {topScorers.map((p, i) => (
              <PlayerChip key={p.id} player={p} stat={p.goals} statLabel="Goals"
                onClick={() => navigate(`/players/${p.id}`)} />
            ))}
          </Card>

          {/* Upcoming fixture */}
          <Card className="card fade-up-4">
            <CardLabel>Next Fixture</CardLabel>
            <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:12 }}>
              <div className="live-dot" />
              <span style={{ fontSize:11, color:'var(--lime)', fontFamily:'var(--font-data)', letterSpacing:'0.08em' }}>UPCOMING</span>
            </div>
            {upcoming[0] && (
              <div>
                <div style={{ fontFamily:'var(--font-data)', fontSize:11, color:'var(--muted)', marginBottom:8 }}>
                  {upcoming[0].comp} · {new Date(upcoming[0].date).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})}
                </div>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:10 }}>
                  <div style={{ fontFamily:'var(--font-display)', fontSize:16, letterSpacing:'0.04em', color:'var(--lime)' }}>MARANATHA FC</div>
                  <div style={{ fontFamily:'var(--font-display)', fontSize:20, color:'var(--muted)' }}>VS</div>
                  <div style={{ fontFamily:'var(--font-display)', fontSize:16, letterSpacing:'0.04em', color:'var(--snow)', textAlign:'right' }}>{upcoming[0].away}</div>
                </div>
                <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                  <Tag color="dim"><i className="ti ti-map-pin" style={{fontSize:10}} /> {upcoming[0].venue}</Tag>
                  <Tag color="dim"><i className="ti ti-clock" style={{fontSize:10}} /> {upcoming[0].kickoff}</Tag>
                </div>
                <div style={{ fontSize:11, color:'var(--muted)', marginTop:8, fontFamily:'var(--font-data)' }}>
                  {upcoming[0].stadium}
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
