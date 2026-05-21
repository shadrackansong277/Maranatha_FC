import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';

const NAV = [
  { section: 'Overview', items: [
    { to:'/',          icon:'layout-dashboard', label:'Dashboard'  },
    { to:'/analytics', icon:'chart-bar',        label:'Analytics'  },
  ]},
  { section: 'Squad', items: [
    { to:'/players',  icon:'users',        label:'Players',        badge:true },
    { to:'/register', icon:'user-plus',    label:'Register'        },
    { to:'/talent',   icon:'star',         label:'Talent Tracker'  },
  ]},
  { section: 'Club', items: [
    { to:'/matches', icon:'ball-football',  label:'Matches'  },
    { to:'/reports', icon:'file-analytics', label:'Reports'  },
  ]},
];

const BOTTOM_NAV = [
  { to:'/',          icon:'layout-dashboard', label:'Home'    },
  { to:'/players',   icon:'users',            label:'Squad'   },
  { to:'/register',  icon:'user-plus',        label:'Register'},
  { to:'/matches',   icon:'ball-football',    label:'Matches' },
  { to:'/analytics', icon:'chart-bar',        label:'Stats'   },
];

function NavItem({ to, icon, label, badge, count, onClick }) {
  return (
    <NavLink to={to} end={to === '/'} onClick={onClick}
      className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
      <i className={`ti ti-${icon} nav-icon`} />
      {label}
      {badge && <span className="nav-badge">{count}</span>}
    </NavLink>
  );
}

function SidebarContent({ onClose }) {
  const { players } = useApp();
  return (
    <>
      <div className="sidebar-logo">
        <div className="logo-badge"><i className="ti ti-ball-football" style={{fontSize:11}} /> GFA</div>
        <div className="logo-name">MARANATHA FC</div>
        <div className="logo-sub">Management System v1.0</div>
      </div>

      <div style={{ flex:1, overflowY:'auto', padding:'8px 0' }}>
        {NAV.map(s => (
          <div key={s.section} className="nav-section">
            <div className="nav-section-label">{s.section}</div>
            {s.items.map(item => (
              <NavItem key={item.to} {...item} count={players.length} onClick={onClose} />
            ))}
          </div>
        ))}
      </div>

      <div className="sidebar-footer">
        <div className="user-row">
          <div className="avatar" style={{ width:34, height:34, background:'rgba(200,255,0,0.12)', color:'var(--lime)', fontSize:13 }}>EA</div>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:13, fontWeight:600 }}>Edwin Ampomah</div>
            <div style={{ fontSize:11, color:'var(--muted)', fontFamily:'var(--font-data)' }}>Administrator</div>
          </div>
          <i className="ti ti-settings" style={{ color:'var(--muted)', fontSize:15 }} />
        </div>
      </div>
    </>
  );
}

export function Sidebar() {
  return (
    <nav className="sidebar">
      <SidebarContent />
    </nav>
  );
}

export function MobileNav() {
  const location = useLocation();
  return (
    <div className="bottom-nav">
      {BOTTOM_NAV.map(item => {
        const active = item.to === '/' ? location.pathname === '/' : location.pathname.startsWith(item.to);
        return (
          <NavLink key={item.to} to={item.to} end={item.to === '/'} className={`bottom-nav-item${active ? ' active' : ''}`}>
            <i className={`ti ti-${item.icon}`} />
            {item.label}
          </NavLink>
        );
      })}
    </div>
  );
}

export function Drawer({ open, onClose }) {
  return (
    <>
      <div className={`drawer-overlay${open ? ' open' : ''}`} onClick={onClose} />
      <div className={`drawer${open ? ' open' : ''}`}>
        <SidebarContent onClose={onClose} />
      </div>
    </>
  );
}

export function Topbar({ title, onMenuClick, actions }) {
  return (
    <div className="topbar">
      <button className="topbar-hamburger" onClick={onMenuClick}>
        <i className="ti ti-menu-2" style={{ fontSize:20 }} />
      </button>
      <div className="topbar-title">{title}</div>
      <div className="topbar-right">{actions}</div>
    </div>
  );
}
