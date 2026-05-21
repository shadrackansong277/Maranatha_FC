import { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Sidebar, MobileNav, Drawer, Topbar } from './components/Layout';
import Dashboard    from './pages/Dashboard';
import Players, { PlayerDetail } from './pages/Players';
import Register     from './pages/Register';
import TalentTracker from './pages/TalentTracker';
import Matches      from './pages/Matches';
import Analytics    from './pages/Analytics';
import Reports      from './pages/Reports';

const PAGE_TITLES = {
  '/':          'Dashboard',
  '/players':   'Squad',
  '/register':  'Register Player',
  '/talent':    'Talent Tracker',
  '/matches':   'Matches',
  '/analytics': 'Analytics',
  '/reports':   'Reports',
};

export default function App() {
  const location  = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const pathKey = '/' + location.pathname.split('/')[1];
  const title = PAGE_TITLES[pathKey] || 'Maranatha FC';

  return (
    <div className="app-shell">
      <Sidebar />
      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <div className="main">
        <Topbar
          title={title}
          onMenuClick={() => setDrawerOpen(true)}
          actions={
            <div style={{ display:'flex', alignItems:'center', gap:8 }}>
              <div style={{ position:'relative' }}>
                <button className="btn btn-ghost btn-icon">
                  <i className="ti ti-bell" style={{ fontSize:18 }} />
                </button>
                <div style={{ position:'absolute', top:7, right:7, width:6, height:6, background:'var(--lime)', borderRadius:'50%' }} />
              </div>
              <div className="avatar" style={{ width:32, height:32, background:'rgba(200,255,0,0.12)', color:'var(--lime)', fontSize:12, cursor:'pointer' }}>
                EA
              </div>
            </div>
          }
        />

        <div className="content">
          <Routes>
            <Route path="/"            element={<Dashboard />}    />
            <Route path="/players"     element={<Players />}      />
            <Route path="/players/:id" element={<PlayerDetail />} />
            <Route path="/register"    element={<Register />}     />
            <Route path="/talent"      element={<TalentTracker />}/>
            <Route path="/matches"     element={<Matches />}      />
            <Route path="/analytics"   element={<Analytics />}    />
            <Route path="/reports"     element={<Reports />}      />
          </Routes>
        </div>

        <MobileNav />
      </div>
    </div>
  );
}
