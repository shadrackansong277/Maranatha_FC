import { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { Card, CardLabel, Btn, FormGroup, Tag, Avatar, PosBadge, StatusTag, SectionHead, Alert } from '../components/UI';

const REPORT_TYPES = [
  { k:'squad',       label:'Squad Registration List',    icon:'users',           desc:'Full roster with personal details, positions and contact info.' },
  { k:'performance', label:'Player Performance Report',  icon:'chart-bar',       desc:'Goals, assists, ratings and match statistics per player.' },
  { k:'talent',      label:'Talent Development Report',  icon:'star',            desc:'Skill assessments and coach feedback for selected players.' },
  { k:'medical',     label:'Medical & Welfare Summary',  icon:'heart-rate-monitor', desc:'Player status, injuries and medical notes for all squad members.' },
  { k:'season',      label:'Season Overview',            icon:'trophy',          desc:'Wins, losses, goal stats and league standing summary.' },
];

function ReportPreview({ type, players, period }) {
  if (type === 'squad') return (
    <div>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
        <div>
          <div style={{ fontFamily:'var(--font-display)', fontSize:22 }}>SQUAD REGISTRATION LIST</div>
          <div style={{ fontSize:11, color:'var(--muted)', fontFamily:'var(--font-data)', marginTop:2 }}>
            Maranatha FC · {period} · Generated {new Date().toLocaleDateString('en-GB')}
          </div>
        </div>
        <div style={{ fontFamily:'var(--font-display)', fontSize:36, color:'var(--lime)' }}>{players.length}</div>
      </div>
      <table style={{ width:'100%', borderCollapse:'collapse', fontSize:12 }}>
        <thead>
          <tr>
            {['#','Name','Pos','Age','Squad','Foot','Status','Phone'].map(h => (
              <th key={h} style={{ textAlign:'left', padding:'8px 10px', fontSize:10, fontFamily:'var(--font-data)', letterSpacing:'0.1em', color:'var(--muted)', borderBottom:'1px solid var(--rim)', textTransform:'uppercase' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {players.map(p => (
            <tr key={p.id}>
              <td style={{ padding:'8px 10px', fontFamily:'var(--font-data)', color:'var(--muted)' }}>{p.num}</td>
              <td style={{ padding:'8px 10px', fontWeight:500 }}>{p.first} {p.last}</td>
              <td style={{ padding:'8px 10px' }}><PosBadge pos={p.pos} /></td>
              <td style={{ padding:'8px 10px', fontFamily:'var(--font-data)' }}>{p.age}</td>
              <td style={{ padding:'8px 10px', fontFamily:'var(--font-data)', color:'var(--muted)' }}>{p.squad}</td>
              <td style={{ padding:'8px 10px', fontFamily:'var(--font-data)', color:'var(--muted)' }}>{p.foot}</td>
              <td style={{ padding:'8px 10px' }}><StatusTag status={p.status} /></td>
              <td style={{ padding:'8px 10px', fontFamily:'var(--font-data)', color:'var(--muted)' }}>{p.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  if (type === 'performance') return (
    <div>
      <div style={{ fontFamily:'var(--font-display)', fontSize:22, marginBottom:4 }}>PLAYER PERFORMANCE REPORT</div>
      <div style={{ fontSize:11, color:'var(--muted)', fontFamily:'var(--font-data)', marginBottom:16 }}>
        Maranatha FC · {period} · Generated {new Date().toLocaleDateString('en-GB')}
      </div>
      <table style={{ width:'100%', borderCollapse:'collapse', fontSize:12 }}>
        <thead>
          <tr>
            {['Player','Pos','Apps','Goals','Assists','Tackles','Passes','Rating'].map(h => (
              <th key={h} style={{ textAlign:'left', padding:'8px 10px', fontSize:10, fontFamily:'var(--font-data)', letterSpacing:'0.1em', color:'var(--muted)', borderBottom:'1px solid var(--rim)', textTransform:'uppercase' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[...players].sort((a,b)=>b.rating-a.rating).map(p => (
            <tr key={p.id}>
              <td style={{ padding:'8px 10px', fontWeight:500 }}>{p.first} {p.last}</td>
              <td style={{ padding:'8px 10px' }}><PosBadge pos={p.pos} /></td>
              <td style={{ padding:'8px 10px', fontFamily:'var(--font-data)' }}>{p.apps}</td>
              <td style={{ padding:'8px 10px', fontFamily:'var(--font-display)', fontSize:16, color:'var(--lime)' }}>{p.goals}</td>
              <td style={{ padding:'8px 10px', fontFamily:'var(--font-display)', fontSize:16, color:'var(--sky)' }}>{p.assists}</td>
              <td style={{ padding:'8px 10px', fontFamily:'var(--font-display)', fontSize:16, color:'var(--amber)' }}>{p.tackles}</td>
              <td style={{ padding:'8px 10px', fontFamily:'var(--font-data)' }}>{p.passes}</td>
              <td style={{ padding:'8px 10px', fontFamily:'var(--font-data)', color: p.rating >= 8 ? 'var(--lime)' : p.rating >= 6 ? 'var(--amber)' : p.rating > 0 ? 'var(--red)' : 'var(--dim)' }}>
                {p.rating > 0 ? p.rating : '—'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  if (type === 'medical') return (
    <div>
      <div style={{ fontFamily:'var(--font-display)', fontSize:22, marginBottom:4 }}>MEDICAL & WELFARE SUMMARY</div>
      <div style={{ fontSize:11, color:'var(--muted)', fontFamily:'var(--font-data)', marginBottom:16 }}>
        Maranatha FC · {period} · Generated {new Date().toLocaleDateString('en-GB')}
      </div>
      {['Injured','Recovering','Suspended','Fit'].map(status => {
        const group = players.filter(p => p.status === status);
        if (!group.length) return null;
        return (
          <div key={status} style={{ marginBottom:16 }}>
            <div style={{ fontSize:11, fontFamily:'var(--font-data)', letterSpacing:'0.1em', color:'var(--muted)', marginBottom:8, textTransform:'uppercase' }}>{status} ({group.length})</div>
            {group.map(p => (
              <div key={p.id} style={{ display:'flex', gap:12, padding:'8px 0', borderBottom:'1px solid var(--rim)' }}>
                <Avatar name={`${p.first} ${p.last}`} size={30} id={p.id} />
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:500, fontSize:13 }}>{p.first} {p.last}</div>
                  <div style={{ fontSize:11, color:'var(--muted)', marginTop:2 }}>Blood: {p.blood || '—'} · Emergency: {p.ename || '—'} ({p.ephone || '—'})</div>
                  {p.medNotes && p.medNotes !== 'None' && (
                    <div style={{ fontSize:11, color:'var(--amber)', marginTop:4, fontFamily:'var(--font-data)' }}>⚠ {p.medNotes}</div>
                  )}
                </div>
                <StatusTag status={p.status} />
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );

  if (type === 'season') return (
    <div>
      <div style={{ fontFamily:'var(--font-display)', fontSize:22, marginBottom:4 }}>SEASON OVERVIEW</div>
      <div style={{ fontSize:11, color:'var(--muted)', fontFamily:'var(--font-data)', marginBottom:20 }}>
        Maranatha FC · {period} · Generated {new Date().toLocaleDateString('en-GB')}
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12, marginBottom:20 }}>
        {[
          { label:'Matches',  val:24, color:'var(--snow)'  },
          { label:'Wins',     val:17, color:'var(--lime)'  },
          { label:'Draws',    val:4,  color:'var(--amber)' },
          { label:'Losses',   val:3,  color:'var(--red)'   },
          { label:'Goals For',val:players.reduce((s,p)=>s+p.goals,0), color:'var(--lime)' },
          { label:'Goals Agst',val:18,color:'var(--red)'   },
        ].map(s => (
          <div key={s.label} style={{ background:'var(--surface2)', borderRadius:'var(--r)', padding:'12px 14px' }}>
            <div style={{ fontSize:10, color:'var(--muted)', fontFamily:'var(--font-data)', letterSpacing:'0.1em', marginBottom:4 }}>{s.label}</div>
            <div style={{ fontFamily:'var(--font-display)', fontSize:32, color: s.color }}>{s.val}</div>
          </div>
        ))}
      </div>
      <div style={{ fontFamily:'var(--font-data)', fontSize:11, color:'var(--muted)', letterSpacing:'0.1em', marginBottom:8, textTransform:'uppercase' }}>Top Performers</div>
      {[...players].sort((a,b)=>b.goals-a.goals).slice(0,3).map((p,i) => (
        <div key={p.id} style={{ display:'flex', alignItems:'center', gap:12, padding:'8px 0', borderBottom:'1px solid var(--rim)' }}>
          <div style={{ fontFamily:'var(--font-display)', fontSize:24, color:'var(--dim)', width:28 }}>{i+1}</div>
          <Avatar name={`${p.first} ${p.last}`} size={36} id={p.id} />
          <div style={{ flex:1 }}><div style={{ fontWeight:600 }}>{p.first} {p.last}</div><PosBadge pos={p.pos} /></div>
          <div style={{ textAlign:'right' }}>
            <div style={{ fontFamily:'var(--font-display)', fontSize:22, color:'var(--lime)' }}>{p.goals}G / {p.assists}A</div>
            <div style={{ fontSize:10, color:'var(--muted)', fontFamily:'var(--font-data)' }}>Rating: {p.rating}</div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div style={{ textAlign:'center', padding:'40px 20px', color:'var(--muted)' }}>
      <i className="ti ti-file-analytics" style={{ fontSize:48, opacity:0.2, display:'block', marginBottom:12 }} />
      <p>Select a report type and click Generate to preview it here.</p>
    </div>
  );
}

const SAVED_REPORTS = [
  { id:1, type:'Player Performance Report', period:'Jan 2025', format:'PDF', date:'Jan 20, 2025' },
  { id:2, type:'Squad Registration List',   period:'Dec 2024', format:'CSV', date:'Dec 31, 2024' },
  { id:3, type:'Medical & Welfare Summary', period:'Jan 2025', format:'PDF', date:'Jan 15, 2025' },
];

export default function Reports() {
  const { players } = useApp();
  const [selType, setSelType]   = useState('squad');
  const [period, setPeriod]     = useState('2024/25 Season');
  const [preview, setPreview]   = useState(null);
  const [generated, setGenerated] = useState(false);

  function generate() {
    setPreview(selType);
    setGenerated(true);
    setTimeout(() => setGenerated(false), 3000);
  }

  return (
    <div>
      {generated && <Alert color="lime" icon="circle-check">Report generated successfully!</Alert>}
      <div className="grid-2" style={{ gap:14 }}>
        {/* Left: config */}
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          <Card>
            <CardLabel>Report Configuration</CardLabel>
            <FormGroup label="Report Type" style={{ marginBottom:12 }}>
              <select value={selType} onChange={e => setSelType(e.target.value)}>
                {REPORT_TYPES.map(r => <option key={r.k} value={r.k}>{r.label}</option>)}
              </select>
            </FormGroup>
            {selType && (
              <div style={{ background:'var(--surface2)', borderRadius:'var(--r)', padding:'10px 12px', marginBottom:14 }}>
                <div style={{ fontSize:12, color:'var(--muted)', lineHeight:1.6 }}>
                  {REPORT_TYPES.find(r => r.k === selType)?.desc}
                </div>
              </div>
            )}
            <FormGroup label="Time Period" style={{ marginBottom:12 }}>
              <select value={period} onChange={e => setPeriod(e.target.value)}>
                <option>2024/25 Season</option>
                <option>Last Month</option>
                <option>Last 3 Months</option>
                <option>Last 6 Months</option>
                <option>All Time</option>
              </select>
            </FormGroup>
            <FormGroup label="Format" style={{ marginBottom:16 }}>
              <select>
                <option>PDF</option>
                <option>CSV</option>
                <option>Print View</option>
              </select>
            </FormGroup>
            <Btn lime icon="file-download" onClick={generate} full>Generate Report</Btn>
          </Card>

          {/* Saved reports */}
          <Card>
            <CardLabel>Recent Reports</CardLabel>
            {SAVED_REPORTS.map((r,i) => (
              <div key={r.id} style={{ padding:'10px 0', borderBottom: i < SAVED_REPORTS.length-1 ? '1px solid var(--rim)' : 'none' }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:6 }}>
                  <div style={{ fontWeight:600, fontSize:13 }}>{r.type}</div>
                  <Tag color="dim">{r.format}</Tag>
                </div>
                <div style={{ fontSize:11, color:'var(--muted)', fontFamily:'var(--font-data)', marginBottom:8 }}>
                  {r.period} · {r.date}
                </div>
                <div style={{ display:'flex', gap:8 }}>
                  <Btn ghost icon="download" style={{ fontSize:11, padding:'5px 10px' }}>Download</Btn>
                  <Btn ghost icon="eye" style={{ fontSize:11, padding:'5px 10px' }} onClick={() => setPreview(REPORT_TYPES.find(t => t.label === r.type)?.k || 'squad')}>Preview</Btn>
                </div>
              </div>
            ))}
          </Card>
        </div>

        {/* Right: preview */}
        <Card style={{ overflow:'auto' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
            <CardLabel style={{ marginBottom:0 }}>Report Preview</CardLabel>
            {preview && (
              <div style={{ display:'flex', gap:8 }}>
                <Btn ghost icon="printer" style={{ fontSize:11, padding:'5px 10px' }}>Print</Btn>
                <Btn lime icon="download" style={{ fontSize:11, padding:'5px 10px' }}>Download</Btn>
              </div>
            )}
          </div>
          <div style={{ borderTop:'1px solid var(--rim)', paddingTop:16 }}>
            <ReportPreview type={preview} players={players} period={period} />
          </div>
        </Card>
      </div>
    </div>
  );
}
