import { useState } from 'react';
import { Radar } from 'react-chartjs-2';
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip } from 'chart.js';
import { useApp } from '../contexts/AppContext';
import { skillsData, feedbackData as seedFB } from '../data/mockData';
import { Card, CardLabel, Btn, FormGroup, SkillBar, Avatar, PosBadge, Tag, Divider, EmptyState, Alert } from '../components/UI';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip);

const RATING_OPTS = [10,9,8,7,6,5,4,3,2,1];
const RATING_LABELS = { 10:'Outstanding',9:'Excellent',8:'Good',7:'Above Average',6:'Average',5:'Below Average',4:'Poor',3:'Very Poor',2:'Unacceptable',1:'Did Not Perform' };

export default function TalentTracker() {
  const { players, feedback, addFeedback } = useApp();
  const [selectedId, setSelectedId]   = useState(players[0]?.id);
  const [fbDate, setFbDate]           = useState(new Date().toISOString().split('T')[0]);
  const [fbRating, setFbRating]       = useState(8);
  const [fbText, setFbText]           = useState('');
  const [fbError, setFbError]         = useState('');
  const [saved, setSaved]             = useState(false);
  const [compareId, setCompareId]     = useState(null);

  const player  = players.find(p => p.id === selectedId);
  const compare = compareId ? players.find(p => p.id === compareId) : null;
  const skills  = skillsData[selectedId];
  const cmpSkills = compareId ? skillsData[compareId] : null;
  const fb = [...(feedback[selectedId] || []), ...(seedFB[selectedId] || [])];

  function handleSaveFeedback() {
    if (!fbText.trim()) { setFbError('Please write some feedback before saving.'); return; }
    addFeedback(selectedId, {
      coach: 'Coach Mensah',
      date: new Date(fbDate).toLocaleDateString('en-GB', { day:'numeric', month:'short', year:'numeric' }),
      rating: fbRating,
      text: fbText.trim(),
    });
    setFbText('');
    setFbError('');
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  const radarData = {
    labels: skills ? Object.keys(skills) : [],
    datasets: [
      {
        label: player ? `${player.first} ${player.last}` : '',
        data: skills ? Object.values(skills) : [],
        backgroundColor: 'rgba(200,255,0,0.1)',
        borderColor: '#C8FF00',
        borderWidth: 2,
        pointBackgroundColor: '#C8FF00',
        pointRadius: 3,
      },
      ...(cmpSkills ? [{
        label: compare ? `${compare.first} ${compare.last}` : '',
        data: Object.values(cmpSkills),
        backgroundColor: 'rgba(56,182,255,0.1)',
        borderColor: '#38b6ff',
        borderWidth: 2,
        pointBackgroundColor: '#38b6ff',
        pointRadius: 3,
      }] : []),
    ],
  };

  const radarOptions = {
    responsive: true, maintainAspectRatio: false,
    plugins: {
      legend: {
        display: !!compareId,
        labels: { color:'#6b7a6e', font:{ family:"'DM Mono', monospace", size:11 }, boxWidth:10 },
      },
      tooltip: { backgroundColor:'#191c1a', borderColor:'#2a2f2a', borderWidth:1, titleColor:'#f2f5f2', bodyColor:'#6b7a6e' },
    },
    scales: {
      r: {
        min: 0, max: 100,
        grid: { color: 'rgba(255,255,255,0.06)' },
        angleLines: { color: 'rgba(255,255,255,0.06)' },
        ticks: { display:false },
        pointLabels: { color:'#6b7a6e', font:{ family:"'DM Mono', monospace", size:11 } },
      },
    },
  };

  const avgSkill = skills ? Math.round(Object.values(skills).reduce((a,b)=>a+b,0) / Object.values(skills).length) : 0;

  // calculate rank among all players with skill data
  const allAvgs = players
    .filter(p => skillsData[p.id])
    .map(p => ({ id:p.id, avg: Math.round(Object.values(skillsData[p.id]).reduce((a,b)=>a+b,0) / Object.values(skillsData[p.id]).length) }))
    .sort((a,b) => b.avg - a.avg);
  const rankIndex = allAvgs.findIndex(r => r.id === selectedId);
  const rank = rankIndex >= 0 ? rankIndex + 1 : '—';

  return (
    <div>
      {saved && <Alert color="lime" icon="circle-check">Feedback saved successfully!</Alert>}
      {fbError && <Alert color="red" icon="alert-circle" onClose={() => setFbError('')}>{fbError}</Alert>}

      <div className="grid-2" style={{ gap:14 }}>
        {/* Left: Player select + Skills */}
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>

          {/* Player picker */}
          <Card>
            <CardLabel>Select Player to Assess</CardLabel>
            <select value={selectedId} onChange={e => setSelectedId(parseInt(e.target.value))} style={{ marginBottom:12 }}>
              {players.map(p => (
                <option key={p.id} value={p.id}>#{p.num} {p.first} {p.last} — {p.pos.toUpperCase()}</option>
              ))}
            </select>

            {player && (
              <div style={{ display:'flex', alignItems:'center', gap:12, padding:'12px', background:'var(--surface2)', borderRadius:'var(--rl)' }}>
                <Avatar name={`${player.first} ${player.last}`} size={48} id={player.id} />
                <div>
                  <div style={{ fontWeight:700, fontSize:15 }}>{player.first} {player.last}</div>
                  <div style={{ display:'flex', gap:6, marginTop:4, alignItems:'center' }}>
                    <PosBadge pos={player.pos} />
                    <span style={{ fontSize:11, color:'var(--muted)', fontFamily:'var(--font-data)' }}>Squad Avg Index: <strong style={{ color:'var(--lime)' }}>{avgSkill}</strong></span>
                    {rankIndex >= 0 && <Tag color="lime">Rank #{rank}</Tag>}
                  </div>
                </div>
              </div>
            )}

            <Divider />

            {/* Compare toggle */}
            <div style={{ fontSize:11, color:'var(--muted)', fontFamily:'var(--font-data)', letterSpacing:'0.08em', marginBottom:8 }}>COMPARE WITH</div>
            <select
              value={compareId || ''}
              onChange={e => setCompareId(e.target.value ? parseInt(e.target.value) : null)}
            >
              <option value="">— None (single player view) —</option>
              {players.filter(p => p.id !== selectedId && skillsData[p.id]).map(p => (
                <option key={p.id} value={p.id}>#{p.num} {p.first} {p.last}</option>
              ))}
            </select>
          </Card>

          {/* Skill bars */}
          <Card>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14 }}>
              <CardLabel style={{ marginBottom:0 }}>Skill Assessment</CardLabel>
              <div style={{ fontFamily:'var(--font-display)', fontSize:28, color:'var(--lime)' }}>{avgSkill}<span style={{ fontSize:14, color:'var(--muted)' }}>/100</span></div>
            </div>
            {skills
              ? Object.entries(skills).map(([k, v]) => <SkillBar key={k} name={k} value={v} />)
              : <EmptyState icon="chart-bar" message="No skill data for this player" />
            }
            {cmpSkills && (
              <>
                <Divider />
                <div style={{ fontSize:11, color:'var(--sky)', fontFamily:'var(--font-data)', letterSpacing:'0.06em', marginBottom:8 }}>
                  COMPARISON — {compare?.first} {compare?.last}
                </div>
                {Object.entries(cmpSkills).map(([k, v]) => (
                  <div key={k} className="skill-row">
                    <div className="skill-name">{k}</div>
                    <div className="skill-track">
                      <div className="skill-fill" style={{ width:`${v}%`, background:'var(--sky)' }} />
                    </div>
                    <div className="skill-val" style={{ color:'var(--sky)' }}>{v}</div>
                  </div>
                ))}
              </>
            )}
          </Card>

          {/* Feedback form */}
          <Card>
            <CardLabel>Add Coach Feedback</CardLabel>
            <div className="form-grid" style={{ marginBottom:12 }}>
              <FormGroup label="Session Date">
                <input type="date" value={fbDate} onChange={e => setFbDate(e.target.value)} />
              </FormGroup>
              <FormGroup label={`Rating — ${RATING_LABELS[fbRating]}`}>
                <select value={fbRating} onChange={e => setFbRating(parseInt(e.target.value))}>
                  {RATING_OPTS.map(r => <option key={r} value={r}>{r} — {RATING_LABELS[r]}</option>)}
                </select>
              </FormGroup>
            </div>
            <FormGroup label="Observations & Feedback">
              <textarea
                value={fbText}
                onChange={e => { setFbText(e.target.value); setFbError(''); }}
                placeholder="Describe the player's performance, strengths, areas to improve, tactical notes..."
              />
            </FormGroup>
            <Btn lime icon="send" onClick={handleSaveFeedback} style={{ marginTop:12, width:'100%' }}>
              Save Feedback
            </Btn>
          </Card>
        </div>

        {/* Right: Radar + feedback history */}
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>

          {/* Radar */}
          <Card>
            <CardLabel>Development Radar</CardLabel>
            <div style={{ height: 280 }}>
              {skills
                ? <Radar data={radarData} options={radarOptions} />
                : <EmptyState icon="chart-radar" message="No skill data available" />
              }
            </div>

            {/* Key attributes */}
            {skills && (
              <>
                <Divider />
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
                  {[
                    { label:'Strongest',  val: Object.entries(skills).sort((a,b)=>b[1]-a[1])[0], color:'var(--lime)' },
                    { label:'Needs Work', val: Object.entries(skills).sort((a,b)=>a[1]-b[1])[0], color:'var(--red)'  },
                  ].map(item => (
                    <div key={item.label} style={{ background:'var(--surface2)', borderRadius:'var(--r)', padding:'10px 12px' }}>
                      <div style={{ fontSize:10, color:'var(--muted)', fontFamily:'var(--font-data)', letterSpacing:'0.08em', marginBottom:4 }}>{item.label}</div>
                      <div style={{ fontWeight:600, fontSize:13 }}>{item.val[0]}</div>
                      <div style={{ fontFamily:'var(--font-display)', fontSize:22, color: item.color }}>{item.val[1]}</div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </Card>

          {/* Feedback history */}
          <Card style={{ flex:1 }}>
            <CardLabel>Feedback History ({fb.length})</CardLabel>
            {fb.length === 0
              ? <EmptyState icon="message" message="No feedback recorded yet" />
              : fb.map((f, i) => (
                <div key={i} className="feedback-item">
                  <div className="feedback-meta">
                    <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                      <span style={{ fontSize:12, color:'var(--lime)', fontWeight:600 }}>{f.coach}</span>
                    </div>
                    <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                      <span style={{ fontFamily:'var(--font-data)', fontSize:11, color:'var(--muted)' }}>{f.date}</span>
                      <div style={{
                        fontFamily:'var(--font-display)', fontSize:18,
                        color: f.rating >= 8 ? 'var(--lime)' : f.rating >= 6 ? 'var(--amber)' : 'var(--red)',
                      }}>{f.rating}<span style={{ fontSize:11, color:'var(--muted)' }}>/10</span></div>
                    </div>
                  </div>
                  <div className="feedback-text">{f.text}</div>
                </div>
              ))
            }
          </Card>
        </div>
      </div>
    </div>
  );
}
