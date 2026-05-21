import { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { matches as seedMatches, upcoming } from '../data/mockData';
import { Card, CardLabel, Btn, FormGroup, Tag, Avatar, PosBadge, MatchResult, Alert, Divider, SectionHead, EmptyState } from '../components/UI';

const EMPTY_PERF = { goals:0, assists:0, tackles:0, passes:0, rating:7, mins:90, notes:'' };

function UpcomingCard({ match }) {
  const isHome = match.home === 'Maranatha FC';
  const opp = isHome ? match.away : match.home;
  return (
    <div className="match-card fade-up" style={{ marginBottom:10 }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10 }}>
        <span style={{ fontSize:11, color:'var(--muted)', fontFamily:'var(--font-data)', letterSpacing:'0.06em' }}>
          {match.comp} · {new Date(match.date).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})}
        </span>
        <div style={{ display:'flex', alignItems:'center', gap:6 }}>
          <div className="live-dot" style={{ background:'var(--amber)', animation:'none' }} />
          <Tag color="amber">Upcoming</Tag>
        </div>
      </div>
      <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:10 }}>
        <div style={{ flex:1 }}>
          <div style={{ fontFamily:'var(--font-display)', fontSize:14, letterSpacing:'0.06em', color: isHome ? 'var(--lime)' : 'var(--muted)', textTransform:'uppercase' }}>
            {isHome ? 'MARANATHA FC' : opp}
          </div>
        </div>
        <div style={{ fontFamily:'var(--font-display)', fontSize:22, color:'var(--muted)', padding:'0 8px' }}>VS</div>
        <div style={{ flex:1, textAlign:'right' }}>
          <div style={{ fontFamily:'var(--font-display)', fontSize:14, letterSpacing:'0.06em', color: !isHome ? 'var(--lime)' : 'var(--muted)', textTransform:'uppercase' }}>
            {!isHome ? 'MARANATHA FC' : opp}
          </div>
        </div>
      </div>
      <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
        <Tag color="dim"><i className="ti ti-map-pin" style={{fontSize:10,marginRight:2}} />{match.venue}</Tag>
        <Tag color="dim"><i className="ti ti-clock" style={{fontSize:10,marginRight:2}} />{match.kickoff}</Tag>
        <Tag color="dim"><i className="ti ti-building" style={{fontSize:10,marginRight:2}} />{match.stadium}</Tag>
      </div>
    </div>
  );
}

function PerformanceForm({ players, matchId, onSave }) {
  const { savePerformance, getPerformance } = useApp();
  const [pid, setPid]   = useState(players[0]?.id || '');
  const [perf, setPerf] = useState(EMPTY_PERF);
  const [saved, setSaved] = useState(false);

  const set = (k, v) => setPerf(p => ({ ...p, [k]: v }));

  function handleSave() {
    if (!pid) return;
    savePerformance(matchId, parseInt(pid), { ...perf, goals: +perf.goals, assists: +perf.assists, tackles: +perf.tackles, passes: +perf.passes, rating: +perf.rating, mins: +perf.mins });
    setSaved(true);
    setPerf(EMPTY_PERF);
    if (onSave) onSave();
    setTimeout(() => setSaved(false), 3000);
  }

  const player = players.find(p => p.id === parseInt(pid));

  return (
    <div>
      {saved && <Alert color="lime" icon="circle-check" onClose={() => setSaved(false)}>Performance record saved!</Alert>}
      <FormGroup label="Player">
        <select value={pid} onChange={e => { setPid(e.target.value); setPerf(EMPTY_PERF); }}>
          {players.map(p => <option key={p.id} value={p.id}>#{p.num} {p.first} {p.last} ({p.pos.toUpperCase()})</option>)}
        </select>
      </FormGroup>

      {player && (
        <div style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 12px', background:'var(--surface3)', borderRadius:'var(--r)', margin:'12px 0' }}>
          <Avatar name={`${player.first} ${player.last}`} size={36} id={player.id} />
          <div>
            <div style={{ fontWeight:600, fontSize:13 }}>{player.first} {player.last}</div>
            <div style={{ display:'flex', gap:6, marginTop:2 }}>
              <PosBadge pos={player.pos} />
              <span style={{ fontSize:11, color:'var(--muted)', fontFamily:'var(--font-data)' }}>Season: {player.goals}G / {player.assists}A</span>
            </div>
          </div>
        </div>
      )}

      <div className="form-grid" style={{ marginBottom:12 }}>
        {[
          { k:'goals',   label:'Goals',           type:'number', min:0, max:20 },
          { k:'assists', label:'Assists',          type:'number', min:0, max:20 },
          { k:'tackles', label:'Tackles Won',      type:'number', min:0, max:30 },
          { k:'passes',  label:'Passes Completed', type:'number', min:0, max:150 },
          { k:'mins',    label:'Minutes Played',   type:'number', min:0, max:120 },
          { k:'rating',  label:'Coach Rating (1–10)', type:'number', min:1, max:10 },
        ].map(f => (
          <FormGroup key={f.k} label={f.label}>
            <input type={f.type} value={perf[f.k]} min={f.min} max={f.max}
              onChange={e => set(f.k, e.target.value)} />
          </FormGroup>
        ))}
        <FormGroup label="Match Notes" full>
          <textarea value={perf.notes} onChange={e => set('notes', e.target.value)}
            placeholder="Any tactical observations, standout moments, areas for improvement..." />
        </FormGroup>
      </div>
      <Btn lime icon="device-floppy" onClick={handleSave} full>Save Performance Record</Btn>
    </div>
  );
}

export default function Matches() {
  const { players, matches: ctxMatches } = useApp();
  const allMatches = ctxMatches || seedMatches;
  const [tab, setTab]         = useState('results');
  const [recTab, setRecTab]   = useState('form');
  const [selMatch, setSelMatch] = useState(allMatches[0]?.id);
  const [saved, setSaved]     = useState(false);

  const sorted = [...allMatches].sort((a, b) => new Date(b.date) - new Date(a.date));

  const matchForPerf = allMatches.find(m => m.id === selMatch);
  const matchLabel = m => {
    const isHome = m.home === 'Maranatha FC';
    const opp    = isHome ? m.away : m.home;
    const score  = isHome ? `${m.hg}–${m.ag}` : `${m.ag}–${m.hg}`;
    return `${opp} (${score}) · ${new Date(m.date).toLocaleDateString('en-GB',{day:'numeric',month:'short'})}`;
  };

  return (
    <div>
      {/* Main tabs */}
      <div className="tabs" style={{ marginBottom:16 }}>
        {[
          { k:'results',  label:'Results'   },
          { k:'upcoming', label:'Fixtures'  },
          { k:'record',   label:'Record Performance' },
        ].map(t => (
          <button key={t.k} className={`tab${tab === t.k ? ' active' : ''}`} onClick={() => setTab(t.k)}>
            {t.label}
          </button>
        ))}
      </div>

      {/* RESULTS */}
      {tab === 'results' && (
        <div className="grid-2" style={{ gap:14 }}>
          <div>
            <SectionHead title="Match Results">
              <Tag color="dim">{sorted.length} Played</Tag>
            </SectionHead>
            {sorted.map(m => <MatchResult key={m.id} match={m} />)}
          </div>

          {/* Season stats panel */}
          <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
            <Card>
              <CardLabel>Season Summary</CardLabel>
              {[
                { label:'Matches Played', val: allMatches.length },
                { label:'Wins',  val: allMatches.filter(m => { const mh = m.home==='Maranatha FC'; return mh ? m.hg > m.ag : m.ag > m.hg; }).length, color:'var(--lime)' },
                { label:'Draws', val: allMatches.filter(m => m.hg === m.ag).length, color:'var(--amber)' },
                { label:'Losses',val: allMatches.filter(m => { const mh = m.home==='Maranatha FC'; return mh ? m.hg < m.ag : m.ag < m.hg; }).length, color:'var(--red)' },
                { label:'Goals Scored',   val: allMatches.reduce((s,m) => s + (m.home==='Maranatha FC' ? m.hg : m.ag), 0), color:'var(--lime)' },
                { label:'Goals Conceded', val: allMatches.reduce((s,m) => s + (m.home==='Maranatha FC' ? m.ag : m.hg), 0), color:'var(--red)' },
              ].map(r => (
                <div key={r.label} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'8px 0', borderBottom:'1px solid var(--rim)' }}>
                  <span style={{ fontSize:13, color:'var(--muted)' }}>{r.label}</span>
                  <span style={{ fontFamily:'var(--font-display)', fontSize:22, color: r.color || 'var(--snow)' }}>{r.val}</span>
                </div>
              ))}
            </Card>

            {/* Top scorers from matches */}
            <Card>
              <CardLabel>Top Match Scorers</CardLabel>
              {players
                .filter(p => p.goals > 0)
                .sort((a,b) => b.goals - a.goals)
                .slice(0,5)
                .map((p,i) => (
                  <div key={p.id} style={{ display:'flex', alignItems:'center', gap:10, padding:'8px 0', borderBottom: i < 4 ? '1px solid var(--rim)' : 'none' }}>
                    <div style={{ fontFamily:'var(--font-display)', fontSize:20, color:'var(--dim)', width:24 }}>{i+1}</div>
                    <Avatar name={`${p.first} ${p.last}`} size={32} id={p.id} />
                    <div style={{ flex:1 }}>
                      <div style={{ fontWeight:600, fontSize:13 }}>{p.first} {p.last}</div>
                      <PosBadge pos={p.pos} />
                    </div>
                    <div style={{ fontFamily:'var(--font-display)', fontSize:26, color:'var(--lime)' }}>{p.goals}</div>
                  </div>
                ))
              }
            </Card>
          </div>
        </div>
      )}

      {/* UPCOMING */}
      {tab === 'upcoming' && (
        <div className="grid-2" style={{ gap:14 }}>
          <div>
            <SectionHead title="Upcoming Fixtures">
              <Tag color="amber">{upcoming.length} Scheduled</Tag>
            </SectionHead>
            {upcoming.map(m => <UpcomingCard key={m.id} match={m} />)}
          </div>
          <Card>
            <CardLabel>Squad Availability</CardLabel>
            {players.map(p => (
              <div key={p.id} style={{ display:'flex', alignItems:'center', gap:10, padding:'8px 0', borderBottom:'1px solid var(--rim)' }}>
                <Avatar name={`${p.first} ${p.last}`} size={30} id={p.id} />
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:500, fontSize:13 }}>{p.first} {p.last}</div>
                  <div style={{ fontSize:11, color:'var(--muted)', fontFamily:'var(--font-data)' }}>#{p.num} · {p.pos.toUpperCase()}</div>
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                  <div style={{ width:8, height:8, borderRadius:'50%', background: p.status==='Fit' ? 'var(--lime)' : p.status==='Recovering' ? 'var(--amber)' : 'var(--red)' }} />
                  <span style={{ fontSize:11, fontFamily:'var(--font-data)', color:'var(--muted)' }}>{p.status}</span>
                </div>
              </div>
            ))}
          </Card>
        </div>
      )}

      {/* RECORD PERFORMANCE */}
      {tab === 'record' && (
        <div className="grid-2" style={{ gap:14 }}>
          <Card>
            <CardLabel>Select Match</CardLabel>
            <select value={selMatch} onChange={e => setSelMatch(parseInt(e.target.value))} style={{ marginBottom:16 }}>
              {sorted.map(m => <option key={m.id} value={m.id}>{matchLabel(m)}</option>)}
            </select>

            {matchForPerf && (
              <div style={{ background:'var(--surface2)', borderRadius:'var(--rl)', padding:'12px 16px', marginBottom:16 }}>
                <div style={{ fontFamily:'var(--font-display)', fontSize:22, letterSpacing:'0.04em', marginBottom:4 }}>
                  {matchForPerf.home === 'Maranatha FC' ? matchForPerf.away : matchForPerf.home}
                </div>
                <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
                  <Tag color="dim">{matchForPerf.comp}</Tag>
                  <Tag color="dim">{new Date(matchForPerf.date).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}</Tag>
                  <Tag color="dim">{matchForPerf.venue}</Tag>
                  {(() => {
                    const mh = matchForPerf.home === 'Maranatha FC';
                    const ms = mh ? matchForPerf.hg : matchForPerf.ag;
                    const os = mh ? matchForPerf.ag : matchForPerf.hg;
                    const res = ms > os ? 'lime' : ms === os ? 'amber' : 'red';
                    const label = ms > os ? 'W' : ms === os ? 'D' : 'L';
                    return <Tag color={res}>{label} {mh ? `${matchForPerf.hg}–${matchForPerf.ag}` : `${matchForPerf.ag}–${matchForPerf.hg}`}</Tag>;
                  })()}
                </div>
              </div>
            )}

            <Divider />
            <div style={{ fontSize:11, color:'var(--muted)', fontFamily:'var(--font-data)', letterSpacing:'0.08em', marginBottom:12 }}>PLAYER PERFORMANCE</div>
            <PerformanceForm players={players} matchId={selMatch} onSave={() => setSaved(true)} />
          </Card>

          <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
            <Card>
              <CardLabel>How to Record Performance</CardLabel>
              {[
                { icon:'1', text:'Select the match from the dropdown above.' },
                { icon:'2', text:'Choose a player from your registered squad.' },
                { icon:'3', text:'Enter their individual stats from the match.' },
                { icon:'4', text:'Add a coach rating (1–10) and notes.' },
                { icon:'5', text:'Hit Save — stats will update the player\'s profile.' },
              ].map((s,i) => (
                <div key={i} style={{ display:'flex', gap:12, padding:'8px 0', borderBottom: i < 4 ? '1px solid var(--rim)' : 'none' }}>
                  <div style={{ width:24, height:24, borderRadius:'50%', background:'var(--lime-faint)', border:'1px solid rgba(200,255,0,0.2)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:11, fontFamily:'var(--font-data)', color:'var(--lime)', flexShrink:0 }}>{s.icon}</div>
                  <div style={{ fontSize:13, color:'var(--muted)', lineHeight:1.5 }}>{s.text}</div>
                </div>
              ))}
            </Card>

            <Card>
              <CardLabel>Players Needing Assessment</CardLabel>
              {players.filter(p => p.apps > 0 && p.rating === 0).length === 0
                ? <div style={{ fontSize:13, color:'var(--muted)', textAlign:'center', padding:'20px 0' }}>All active players have been rated ✓</div>
                : players.filter(p => p.apps > 0 && p.rating === 0).map(p => (
                  <div key={p.id} style={{ display:'flex', alignItems:'center', gap:10, padding:'8px 0', borderBottom:'1px solid var(--rim)' }}>
                    <Avatar name={`${p.first} ${p.last}`} size={32} id={p.id} />
                    <div style={{ flex:1 }}>
                      <div style={{ fontWeight:500, fontSize:13 }}>{p.first} {p.last}</div>
                      <span style={{ fontSize:11, color:'var(--amber)', fontFamily:'var(--font-data)' }}>No rating yet</span>
                    </div>
                    <PosBadge pos={p.pos} />
                  </div>
                ))
              }
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
