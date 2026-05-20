import React, { useState, useEffect } from 'react';
import { Outlet, NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Users, ShoppingBag, Car, User,
  Package, Newspaper, Calendar, ArrowLeft, Menu, X, Zap, LogOut
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const NAV = [
  { to: '/admin',          label: 'Overview',  icon: LayoutDashboard, end: true },
  { to: '/admin/users',    label: 'Users',     icon: Users },
  { to: '/admin/products', label: 'Products',  icon: ShoppingBag },
  { to: '/admin/drivers',  label: 'Drivers',   icon: User },
  { to: '/admin/cars',     label: 'Cars',      icon: Car },
  { to: '/admin/orders',   label: 'Orders',    icon: Package },
  { to: '/admin/news',     label: 'News',      icon: Newspaper },
  { to: '/admin/calendar', label: 'Calendar',  icon: Calendar },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Close mobile sidebar on navigation
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  // Lock body scroll when mobile sidebar open
  useEffect(() => {
    document.body.style.overflow = (isMobile && mobileOpen) ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobile, mobileOpen]);

  const W = collapsed ? 64 : 240;
  const sidebarW = isMobile ? 240 : W;

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>

      {/* Mobile overlay */}
      {isMobile && mobileOpen && (
        <div
          className="admin-sidebar-overlay mobile-open"
          onClick={() => setMobileOpen(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 99, backdropFilter: 'blur(4px)' }}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        animate={{ width: sidebarW, x: isMobile ? (mobileOpen ? 0 : -sidebarW) : 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        style={{
          width: sidebarW,
          minWidth: sidebarW,
          background: 'var(--surface)',
          borderRight: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          position: 'fixed',
          top: 0, left: 0, bottom: 0,
          zIndex: 100,
          overflow: 'hidden',
        }}>

        {/* Sidebar header */}
        <div style={{ padding: '16px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', flexShrink: 0, gap: 10 }}>
          <AnimatePresence>
            {(!collapsed || isMobile) && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                style={{ display: 'flex', alignItems: 'center', gap: 8, overflow: 'hidden', flexShrink: 0 }}>
                <div style={{ width: 28, height: 28, background: 'linear-gradient(135deg, var(--teal), #00896e)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Zap size={13} color="#000" fill="#000" />
                </div>
                <div style={{ overflow: 'hidden' }}>
                  <div style={{ fontSize: 11, fontWeight: 800, fontFamily: 'var(--font-display)', letterSpacing: '-0.01em', color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>ADMIN</div>
                  <div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--teal)', letterSpacing: '0.1em', whiteSpace: 'nowrap' }}>CONTROL PANEL</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <button
            onClick={() => isMobile ? setMobileOpen(false) : setCollapsed(c => !c)}
            style={{ width: 32, height: 32, borderRadius: 'var(--r-md)', background: 'transparent', border: '1px solid var(--border)', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0, transition: 'all 0.2s', marginLeft: 'auto' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface-2)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)'; }}>
            {(isMobile || collapsed) ? <Menu size={14} /> : <X size={14} />}
          </button>
        </div>

        {/* Nav items */}
        <nav style={{ flex: 1, padding: '12px 8px', display: 'flex', flexDirection: 'column', gap: 2, overflowY: 'auto', overflowX: 'hidden' }}>
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: (collapsed && !isMobile) ? '10px 0' : '9px 12px',
                justifyContent: (collapsed && !isMobile) ? 'center' : 'flex-start',
                borderRadius: 'var(--r-md)',
                color: isActive ? 'var(--teal)' : 'var(--text-secondary)',
                background: isActive ? 'var(--teal-dim)' : 'transparent',
                fontWeight: 500,
                fontSize: 13,
                letterSpacing: '-0.01em',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s var(--ease)',
                border: isActive ? '1px solid rgba(0,210,190,0.15)' : '1px solid transparent',
                textDecoration: 'none',
              })}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface-2)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
              onMouseLeave={e => { }}>
              {({ isActive }) => (
                <>
                  <Icon size={15} style={{ flexShrink: 0, color: isActive ? 'var(--teal)' : undefined }} />
                  {(!(collapsed && !isMobile)) && <span>{label}</span>}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Sidebar footer */}
        <div style={{ padding: '12px 8px', borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {(!(collapsed && !isMobile)) && user && (
            <div style={{ padding: '8px 12px', borderRadius: 'var(--r-md)', marginBottom: 4 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.name}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Administrator</div>
            </div>
          )}
          <Link to="/" style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: (collapsed && !isMobile) ? '10px 0' : '9px 12px',
            justifyContent: (collapsed && !isMobile) ? 'center' : 'flex-start',
            borderRadius: 'var(--r-md)', color: 'var(--text-secondary)', fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap', textDecoration: 'none', transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface-2)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)'; }}>
            <ArrowLeft size={15} style={{ flexShrink: 0 }} />
            {(!(collapsed && !isMobile)) && 'Back to Site'}
          </Link>
          <button onClick={logout} style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: (collapsed && !isMobile) ? '10px 0' : '9px 12px',
            justifyContent: (collapsed && !isMobile) ? 'center' : 'flex-start',
            borderRadius: 'var(--r-md)', color: 'var(--danger)', fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap', background: 'none', border: 'none', cursor: 'pointer', transition: 'all 0.2s', width: '100%', textAlign: 'left',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(248,81,73,0.08)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}>
            <LogOut size={15} style={{ flexShrink: 0 }} />
            {(!(collapsed && !isMobile)) && 'Sign Out'}
          </button>
        </div>
      </motion.aside>

      {/* Main content */}
      <div style={{ flex: 1, marginLeft: isMobile ? 0 : W, transition: 'margin 0.3s cubic-bezier(0.16,1,0.3,1)', minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        {/* Mobile top bar */}
        <div className="admin-mobile-bar">
          <button
            onClick={() => setMobileOpen(true)}
            style={{ width: 36, height: 36, borderRadius: 'var(--r-md)', background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <Menu size={16} />
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 24, height: 24, background: 'linear-gradient(135deg, var(--teal), #00896e)', borderRadius: 5, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Zap size={11} color="#000" fill="#000" />
            </div>
            <span style={{ fontSize: 12, fontWeight: 800, fontFamily: 'var(--font-display)' }}>ADMIN PANEL</span>
          </div>
        </div>

        <main style={{ flex: 1, padding: '32px', minWidth: 0 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
