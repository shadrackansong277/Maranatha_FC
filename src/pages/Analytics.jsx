import { useState } from 'react';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement,
  LineElement, PointElement, ArcElement, Tooltip, Legend, Filler,
} from 'chart.js';
import { useApp } from '../contexts/AppContext';
import { monthlyData } from '../data/mockData';
import { Card, CardLabel, StatCard, Tag, Avatar, PosBadge, SectionHead } from '../components/UI';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend, Filler);

const CHART_OPTS = {
  responsive: true, maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#191c1a', borderColor: '#2a2f2a', borderWidth: 1,
      titleColor: '#f2f5f2', bodyColor: '#6b7a6e', padding: 10,
      titleFont: { family: "'DM Mono', monospace" },
      bodyFont:  { family: "'DM Mono', monospace" },
    },
  },
  scales: {
    x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#6b7a6e', font: { family: "'DM Mono', monospace", size: 11 } } },
    y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#6b7a6e', font: { family: "'DM Mono', monospace", size: 11 } }, beginAtZero: true },
  },
};

const NO_X_OPTS = { ...CHART_OPTS, scales: { ...CHART_OPTS.scales, x: { display: false } } };

function MetricToggle({ value, onChange, options }) {
  return (
    <div className="tabs" style={{ width: 'auto', display: 'inline-flex' }}>
      {options.map(o => (
        <button key={o.k} className={`tab${value === o.k ? ' active' : ''}`} onClick={() => onChange(o.k)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export default function Analytics() {
  const { players } = useApp();
  const [metric, setMetric] = useState('goals');

  const metricMap = {
    goals:   { label:'Goals',   color:'#C8FF00', data: monthlyData.goals   },
    assists: { label:'Assists', color:'#38b6ff', data: monthlyData.assists  },
    conceded:{ label:'Conceded',color:'#ff3c3c', data: monthlyData.conceded },
  };
  const m = metricMap[metric];

  const barData = {
    labels: monthlyData.labels,
    datasets: [{
      data: m.data,
      backgroundColor: m.data.map((_, i) => i === m.data.length - 1 ? m.color : m.color + '33'),
      borderRadius: 5,
      borderSkipped: false,
    }],
  };

  const lineData = {
    labels: monthlyData.labels,
    datasets: [
      {
        label: 'Goals',
        data: monthlyData.goals,
        borderColor: '#C8FF00',
        backgroundColor: 'rgba(200,255,0,0.06)',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: '#C8FF00',
      },
      {
        label: 'Conceded',
        data: monthlyData.conceded,
        borderColor: '#ff3c3c',
        backgroundColor: 'rgba(255,60,60,0.04)',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: '#ff3c3c',
      },
    ],
  };

  const lineOpts = {
    ...CHART_OPTS,
    plugins: {
      ...CHART_OPTS.plugins,
      legend: {
        display: true,
        labels: { color: '#6b7a6e', font: { family: "'DM Mono', monospace", size: 11 }, boxWidth: 10, padding: 16 },
      },
    },
  };

  // Position breakdown donut
  const posBreakdown = ['fw','mf','df','gk'].map(pos => ({
    label: pos.toUpperCase(),
    count: players.filter(p => p.pos === pos).length,
    color: { fw:'#ff6b6b', mf:'#38b6ff', df:'#C8FF00', gk:'#ffaa00' }[pos],
  }));
  const donutData = {
    labels: posBreakdown.map(p => p.label),
    datasets: [{
      data: posBreakdown.map(p => p.count),
      backgroundColor: posBreakdown.map(p => p.color + '33'),
      borderColor: posBreakdown.map(p => p.color),
      borderWidth: 2,
    }],
  };
  const donutOpts = {
    responsive: true, maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom', labels: { color:'#6b7a6e', font:{ family:"'DM Mono', monospace", size:11 }, boxWidth:10, padding:14 } },
      tooltip: CHART_OPTS.plugins.tooltip,
    },
    cutout: '65%',
  };

  // Player contribution bars
  const topGoalPcts = [...players].sort((a,b)=>b.goals-a.goals).slice(0,6);
  const maxGoals    = topGoalPcts[0]?.goals || 1;
  const topAstPcts  = [...players].sort((a,b)=>b.assists-a.assists).slice(0,5);

  const totalGoals   = players.reduce((s,p)=>s+p.goals,0);
  const totalAssists = players.reduce((s,p)=>s+p.assists,0);
  const avgRating    = players.filter(p=>p.rating>0).reduce((s,p,_,a)=>s+p.rating/a.length,0);

  return (
    <div>
      {/* KPI Row */}
      <div className="stat-grid">
        <StatCard label="Total Goals"    value={totalGoals}              accentColor="var(--lime)"  sub="2024/25 Season" delay={1} />
        <StatCard label="Total Assists"  value={totalAssists}            accentColor="var(--sky)"   sub="2024/25 Season" delay={2} />
        <StatCard label="Avg Rating"     value={avgRating.toFixed(1)}    accentColor="var(--amber)" sub="Squad average"  delay={3} />
        <StatCard label="Pass Accuracy"  value={79}  suffix="%"          accentColor="var(--lime)"  sub="+6% vs last season" subUp delay={4} />
      </div>

      {/* Charts row 1 */}
      <div className="grid-2" style={{ gap:14, marginBottom:14 }}>
        {/* Monthly metric bar */}
        <Card>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14, flexWrap:'wrap', gap:8 }}>
            <CardLabel style={{ marginBottom:0 }}>Monthly Performance</CardLabel>
            <MetricToggle value={metric} onChange={setMetric} options={[
              { k:'goals',    label:'Goals'   },
              { k:'assists',  label:'Assists' },
              { k:'conceded', label:'Conceded'},
            ]} />
          </div>
          <div style={{ height:160 }}>
            <Bar data={barData} options={CHART_OPTS} />
          </div>
          <div style={{ display:'flex', justifyContent:'space-between', marginTop:12, flexWrap:'wrap', gap:8 }}>
            {[
              { label:'Season Total', val: m.data.reduce((a,b)=>a+b,0) },
              { label:'Monthly Avg',  val: (m.data.reduce((a,b)=>a+b,0)/m.data.length).toFixed(1) },
              { label:'Best Month',   val: Math.max(...m.data) },
            ].map(s => (
              <div key={s.label} style={{ textAlign:'center' }}>
                <div style={{ fontSize:10, color:'var(--muted)', fontFamily:'var(--font-data)', letterSpacing:'0.08em', marginBottom:2 }}>{s.label}</div>
                <div style={{ fontFamily:'var(--font-display)', fontSize:22, color:m.color }}>{s.val}</div>
              </div>
            ))}
          </div>
        </Card>

        {/* Goals vs Conceded line */}
        <Card>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14 }}>
            <CardLabel style={{ marginBottom:0 }}>Goals Scored vs Conceded</CardLabel>
          </div>
          <div style={{ height:160 }}>
            <Line data={lineData} options={lineOpts} />
          </div>
          <div style={{ display:'flex', gap:12, marginTop:12, flexWrap:'wrap' }}>
            <div style={{ fontSize:12, color:'var(--muted)', display:'flex', alignItems:'center', gap:6, fontFamily:'var(--font-data)' }}>
              <div style={{ width:12, height:2, background:'var(--lime)', borderRadius:1 }} /> Goal Diff: <strong style={{ color:'var(--lime)' }}>+{monthlyData.goals.reduce((a,b)=>a+b,0) - monthlyData.conceded.reduce((a,b)=>a+b,0)}</strong>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts row 2 */}
      <div className="grid-2" style={{ gap:14, marginBottom:14 }}>
        {/* Top scorers bar */}
        <Card>
          <SectionHead title="Goals Breakdown by Player">
            <Tag color="lime">Top {topGoalPcts.length}</Tag>
          </SectionHead>
          {topGoalPcts.map((p, i) => (
            <div key={p.id} style={{ display:'flex', alignItems:'center', gap:10, marginBottom:10 }}>
              <div style={{ fontFamily:'var(--font-data)', fontSize:11, color:'var(--dim)', width:16 }}>{i+1}</div>
              <Avatar name={`${p.first} ${p.last}`} size={28} id={p.id} />
              <div style={{ flex:1 }}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
                  <span style={{ fontSize:12, fontWeight:500 }}>{p.first} {p.last}</span>
                  <span style={{ fontFamily:'var(--font-display)', fontSize:16, color:'var(--lime)' }}>{p.goals}</span>
                </div>
                <div style={{ height:4, background:'var(--surface3)', borderRadius:99, overflow:'hidden' }}>
                  <div style={{ height:'100%', background:'var(--lime)', borderRadius:99, width:`${(p.goals/maxGoals)*100}%`, transition:'width 1s ease' }} />
                </div>
              </div>
            </div>
          ))}
        </Card>

        {/* Squad composition */}
        <Card>
          <SectionHead title="Squad Composition">
            <Tag color="dim">{players.length} Players</Tag>
          </SectionHead>
          <div style={{ height:160, marginBottom:14 }}>
            <Doughnut data={donutData} options={donutOpts} />
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
            {posBreakdown.map(p => (
              <div key={p.label} style={{ background:'var(--surface2)', borderRadius:'var(--r)', padding:'10px 12px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <div>
                  <div style={{ fontSize:10, color:'var(--muted)', fontFamily:'var(--font-data)', letterSpacing:'0.08em', marginBottom:2 }}>{p.label}</div>
                  <div style={{ fontFamily:'var(--font-display)', fontSize:22, color: p.color }}>{p.count}</div>
                </div>
                <span style={{ fontSize:12, color:'var(--muted)', fontFamily:'var(--font-data)' }}>
                  {Math.round((p.count / players.length) * 100)}%
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Top assist providers + ratings table */}
      <div className="grid-2" style={{ gap:14 }}>
        <Card>
          <SectionHead title="Assist Providers">
            <Tag color="sky">Top {topAstPcts.length}</Tag>
          </SectionHead>
          {topAstPcts.map((p, i) => (
            <div key={p.id} style={{ display:'flex', alignItems:'center', gap:10, padding:'8px 0', borderBottom: i < topAstPcts.length - 1 ? '1px solid var(--rim)' : 'none' }}>
              <div style={{ fontFamily:'var(--font-data)', fontSize:11, color:'var(--dim)', width:16 }}>{i+1}</div>
              <Avatar name={`${p.first} ${p.last}`} size={32} id={p.id} />
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:600, fontSize:13 }}>{p.first} {p.last}</div>
                <PosBadge pos={p.pos} />
              </div>
              <div style={{ textAlign:'right' }}>
                <div style={{ fontFamily:'var(--font-display)', fontSize:26, color:'var(--sky)' }}>{p.assists}</div>
                <div style={{ fontSize:10, color:'var(--muted)', fontFamily:'var(--font-data)' }}>ASSISTS</div>
              </div>
            </div>
          ))}
        </Card>

        <Card>
          <SectionHead title="Player Ratings">
            <Tag color="amber">Coach Rated</Tag>
          </SectionHead>
          <div className="tbl-wrap">
            <table>
              <thead>
                <tr><th>Player</th><th>Pos</th><th>G</th><th>A</th><th>Rating</th></tr>
              </thead>
              <tbody>
                {[...players].filter(p=>p.rating>0).sort((a,b)=>b.rating-a.rating).map(p => (
                  <tr key={p.id}>
                    <td>
                      <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                        <Avatar name={`${p.first} ${p.last}`} size={26} id={p.id} />
                        <span style={{ fontWeight:500, fontSize:12 }}>{p.first} {p.last}</span>
                      </div>
                    </td>
                    <td><PosBadge pos={p.pos} /></td>
                    <td style={{ fontFamily:'var(--font-display)', fontSize:16, color:'var(--lime)' }}>{p.goals}</td>
                    <td style={{ fontFamily:'var(--font-display)', fontSize:16, color:'var(--sky)' }}>{p.assists}</td>
                    <td>
                      <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                        <div style={{ flex:1, height:3, background:'var(--surface3)', borderRadius:99, overflow:'hidden', minWidth:40 }}>
                          <div style={{ height:'100%', background:'var(--lime)', borderRadius:99, width:`${p.rating*10}%` }} />
                        </div>
                        <span style={{ fontFamily:'var(--font-data)', fontSize:12, fontWeight:500, color:'var(--lime)', minWidth:28 }}>{p.rating}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
