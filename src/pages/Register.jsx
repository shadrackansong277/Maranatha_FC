import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { Card, CardLabel, Btn, FormGroup, Alert } from '../components/UI';

const POS_OPTIONS  = [{ v:'fw',label:'Forward'}, {v:'mf',label:'Midfielder'},{v:'df',label:'Defender'},{v:'gk',label:'Goalkeeper'}];
const FOOT_OPTIONS = ['Right','Left','Both'];
const SQUAD_OPTIONS= ['Senior','Youth','Reserve'];
const STATUS_OPTIONS=['Fit','Recovering','Injured','Suspended'];
const BLOOD_OPTIONS = ['Unknown','A+','A-','B+','B-','O+','O-','AB+','AB-'];

const INIT = {
  firstName:'', lastName:'', dob:'', nation:'Ghanaian',
  num:'', position:'', foot:'Right', squad:'Senior',
  phone:'', email:'', ename:'', ephone:'',
  blood:'', medStatus:'Fit', medNotes:'', addr:'',
};

function Step({ n, label, active, done }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
      <div style={{
        width:28, height:28, borderRadius:'50%',
        background: done ? 'var(--lime)' : active ? 'rgba(200,255,0,0.15)' : 'var(--surface3)',
        border: active ? '1px solid var(--lime)' : done ? 'none' : '1px solid var(--rim)',
        display:'flex', alignItems:'center', justifyContent:'center',
        fontFamily:'var(--font-data)', fontSize:12, fontWeight:500,
        color: done ? 'var(--ink)' : active ? 'var(--lime)' : 'var(--muted)',
        transition:'all 0.2s',
      }}>
        {done ? <i className="ti ti-check" style={{ fontSize:13 }} /> : n}
      </div>
      <span style={{ fontSize:12, color: active ? 'var(--snow)' : done ? 'var(--lime)' : 'var(--muted)', fontFamily:'var(--font-data)', letterSpacing:'0.06em', display:'none' }} className="step-label">{label}</span>
    </div>
  );
}

function StepConnector({ done }) {
  return <div style={{ flex:1, height:1, background: done ? 'var(--lime)' : 'var(--rim)', transition:'background 0.3s', maxWidth:60 }} />;
}

export default function Register() {
  const { registerPlayer } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(INIT);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(null);

  const set = (k, v) => {
    setForm(f => ({ ...f, [k]: v }));
    if (errors[k]) setErrors(e => ({ ...e, [k]: null }));
  };

  function validateStep(s) {
    const errs = {};
    if (s === 1) {
      if (!form.firstName.trim()) errs.firstName = 'Required';
      if (!form.lastName.trim())  errs.lastName  = 'Required';
      if (!form.dob)              errs.dob       = 'Required';
      if (!form.position)         errs.position  = 'Required';
      if (!form.num)              errs.num       = 'Required';
    }
    if (s === 2) {
      if (!form.phone.trim())  errs.phone  = 'Required';
      if (!form.ename.trim())  errs.ename  = 'Required';
      if (!form.ephone.trim()) errs.ephone = 'Required';
    }
    return errs;
  }

  function next() {
    const errs = validateStep(step);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setStep(s => s + 1);
  }

  function submit() {
    const errs = validateStep(3);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const player = registerPlayer(form);
    setSuccess(player);
    setForm(INIT);
    setStep(1);
  }

  const steps = ['Personal & Role', 'Contact & Emergency', 'Medical Info'];

  const field = (k, label, type = 'text', placeholder = '', full = false) => (
    <FormGroup label={label} full={full}>
      <div>
        <input
          type={type}
          value={form[k]}
          onChange={e => set(k, e.target.value)}
          placeholder={placeholder}
          style={{ borderColor: errors[k] ? 'var(--red)' : undefined }}
        />
        {errors[k] && <div style={{ fontSize:11, color:'var(--red)', marginTop:4, fontFamily:'var(--font-data)' }}>{errors[k]}</div>}
      </div>
    </FormGroup>
  );

  const sel = (k, label, options, full = false) => (
    <FormGroup label={label} full={full}>
      <select value={form[k]} onChange={e => set(k, e.target.value)} style={{ borderColor: errors[k] ? 'var(--red)' : undefined }}>
        {options.map(o => typeof o === 'string'
          ? <option key={o} value={o}>{o}</option>
          : <option key={o.v} value={o.v}>{o.label}</option>
        )}
      </select>
      {errors[k] && <div style={{ fontSize:11, color:'var(--red)', marginTop:4, fontFamily:'var(--font-data)' }}>{errors[k]}</div>}
    </FormGroup>
  );

  return (
    <div style={{ maxWidth: 800, margin: '0 auto' }}>

      {/* Success banner */}
      {success && (
        <Alert color="lime" icon="circle-check" onClose={() => setSuccess(null)}>
          <strong>{success.first} {success.last}</strong> has been registered as #{success.num}!{' '}
          <span style={{ cursor:'pointer', textDecoration:'underline' }}
            onClick={() => { setSuccess(null); navigate(`/players/${success.id}`); }}>
            View profile →
          </span>
        </Alert>
      )}

      {/* Step indicator */}
      <Card style={{ marginBottom:16, padding:'16px 20px' }}>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          {steps.map((s, i) => (
            <>
              <Step key={i} n={i+1} label={s} active={step === i+1} done={step > i+1} />
              {i < steps.length - 1 && <StepConnector key={`c${i}`} done={step > i+1} />}
            </>
          ))}
        </div>
        <div style={{ marginTop:12, fontSize:13, color:'var(--snow)', fontWeight:600 }}>
          Step {step}: {steps[step - 1]}
        </div>
        <div style={{ fontSize:11, color:'var(--muted)', marginTop:2, fontFamily:'var(--font-data)' }}>
          {step === 1 && 'Enter the player\'s personal information and football role.'}
          {step === 2 && 'Add contact details and an emergency contact person.'}
          {step === 3 && 'Record medical information and any important health notes.'}
        </div>
      </Card>

      {/* Step 1: Personal & Role */}
      {step === 1 && (
        <Card className="card fade-up">
          <CardLabel>Personal & Football Details</CardLabel>
          <div className="form-grid">
            {field('firstName','First Name','text','e.g. Kwame')}
            {field('lastName','Last Name','text','e.g. Asante')}
            {field('dob','Date of Birth','date')}
            {field('nation','Nationality','text','e.g. Ghanaian')}
            {field('num','Jersey Number','number','e.g. 9')}
            {sel('position','Playing Position',[{v:'',label:'Select position...'}, ...POS_OPTIONS])}
            {sel('foot','Preferred Foot',FOOT_OPTIONS)}
            {sel('squad','Squad',SQUAD_OPTIONS)}
            {field('addr','Home Address','text','e.g. 12 Accra Road, Koforidua', true)}
          </div>
        </Card>
      )}

      {/* Step 2: Contact */}
      {step === 2 && (
        <Card className="card fade-up">
          <CardLabel>Contact & Emergency</CardLabel>
          <div className="form-grid">
            {field('phone','Phone Number','tel','e.g. 0244000000')}
            {field('email','Email Address','email','e.g. kwame@email.com')}
          </div>
          <div className="divider" style={{ margin:'16px 0' }} />
          <div style={{ fontSize:12, color:'var(--muted)', fontFamily:'var(--font-data)', letterSpacing:'0.08em', marginBottom:12 }}>EMERGENCY CONTACT</div>
          <div className="form-grid">
            {field('ename','Full Name','text','e.g. Kofi Asante')}
            {field('ephone','Phone Number','tel','e.g. 0244000000')}
          </div>
        </Card>
      )}

      {/* Step 3: Medical */}
      {step === 3 && (
        <Card className="card fade-up">
          <CardLabel>Medical Information</CardLabel>
          <div className="form-grid">
            {sel('blood','Blood Type',BLOOD_OPTIONS)}
            {sel('medStatus','Current Status',STATUS_OPTIONS)}
            <FormGroup label="Medical Notes / Conditions" full>
              <textarea
                value={form.medNotes}
                onChange={e => set('medNotes', e.target.value)}
                placeholder="Any pre-existing conditions, allergies, medications, or injury history..."
              />
            </FormGroup>
          </div>
          <div style={{ background:'rgba(255,170,0,0.06)', border:'1px solid rgba(255,170,0,0.15)', borderRadius:'var(--r)', padding:'10px 14px', marginTop:14 }}>
            <div style={{ fontSize:11, color:'var(--amber)', fontFamily:'var(--font-data)', letterSpacing:'0.08em', marginBottom:4 }}>DATA PRIVACY</div>
            <div style={{ fontSize:12, color:'var(--muted)', lineHeight:1.6 }}>
              Medical information is stored securely and accessible only to authorized club staff. This data is used solely for player welfare and safety purposes.
            </div>
          </div>
        </Card>
      )}

      {/* Navigation */}
      <div style={{ display:'flex', justifyContent:'space-between', marginTop:16, gap:10 }}>
        <Btn icon="arrow-left" onClick={() => step > 1 ? setStep(s => s - 1) : navigate('/players')} disabled={false}>
          {step === 1 ? 'Cancel' : 'Back'}
        </Btn>
        <div style={{ display:'flex', gap:8 }}>
          {step < 3
            ? <Btn lime icon="arrow-right" onClick={next}>Continue</Btn>
            : <Btn lime icon="user-check" onClick={submit}>Register Player</Btn>
          }
        </div>
      </div>
    </div>
  );
}
