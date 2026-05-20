import React, { useState, useEffect, useRef } from 'react';
import { Outlet, Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart, User, Menu, X, ChevronDown,
  LogOut, Settings, Package, Zap
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const NAV_LINKS = [
  { to: '/cars',       label: 'Cars' },
  { to: '/drivers',    label: 'Drivers' },
  { to: '/scoreboard', label: 'Standings' },
  { to: '/calendar',   label: 'Calendar' },
  { to: '/news',       label: 'News' },
  { to: '/history',    label: 'History' },
  { to: '/store',      label: 'Store' },
];

export default function Layout() {
  const { user, logout, isAdmin } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  // Close mobile menu on navigation
  const handleNavClick = () => setMobileOpen(false);

  const navStyle = {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
    height: 'var(--nav-h)',
    background: scrolled ? 'rgba(3, 5, 7, 0.92)' : 'transparent',
    backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
    borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
    transition: 'all 0.4s var(--ease)',
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <nav style={navStyle}>
        <div className="container" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>

          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
            <div style={{
              width: 32, height: 32,
              background: 'linear-gradient(135deg, var(--teal) 0%, #00896e 100%)',
              borderRadius: 8,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: 'var(--teal-glow)',
            }}>
              <Zap size={16} color="#000" fill="#000" />
            </div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, fontFamily: 'var(--font-display)', letterSpacing: '-0.02em', lineHeight: 1.1, color: 'var(--text-primary)' }}>
                MERCEDES-AMG
              </div>
              <div style={{ fontSize: 9, fontFamily: 'var(--font-mono)', color: 'var(--teal)', letterSpacing: '0.15em' }}>
                PETRONAS F1 TEAM
              </div>
            </div>
          </Link>

          {/* Desktop nav — hidden on ≤1024px via CSS class */}
          <div className="nav-desktop-links" style={{ alignItems: 'center', gap: 2, flex: 1, justifyContent: 'center' }}>
            {NAV_LINKS.map(({ to, label }) => (
              <NavLink
                key={to} to={to}
                style={({ isActive }) => ({
                  padding: '6px 14px',
                  fontSize: 14,
                  fontWeight: 500,
                  borderRadius: 'var(--r-md)',
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                  background: isActive ? 'var(--surface-2)' : 'transparent',
                  transition: 'all 0.2s var(--ease)',
                  display: 'inline-block',
                })}
                onMouseEnter={e => { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
                onMouseLeave={e => { e.currentTarget.style.color = ''; e.currentTarget.style.background = ''; }}
              >
                {label}
              </NavLink>
            ))}
          </div>

          {/* Right actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
            {/* Cart */}
            <Link to="/cart" style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 36, height: 36, borderRadius: 'var(--r-md)', color: 'var(--text-secondary)', transition: 'all 0.2s var(--ease)' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface-2)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)'; }}>
              <ShoppingCart size={18} />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }} animate={{ scale: 1 }}
                  style={{ position: 'absolute', top: 2, right: 2, background: 'var(--teal)', color: '#000', borderRadius: '50%', width: 16, height: 16, fontSize: 9, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {cartCount}
                </motion.span>
              )}
            </Link>

            {/* User */}
            {user ? (
              <div ref={userMenuRef} style={{ position: 'relative' }}>
                <button
                  onClick={() => setUserMenuOpen(o => !o)}
                  style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 10px 5px 5px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--r-full)', cursor: 'pointer', transition: 'all 0.2s var(--ease)' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-hover)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; }}>
                  <div style={{ width: 26, height: 26, borderRadius: '50%', background: 'linear-gradient(135deg, var(--teal), #00896e)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#000' }}>
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)', maxWidth: 80, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.name?.split(' ')[0]}</span>
                  <ChevronDown size={13} color="var(--text-muted)" style={{ transition: 'transform 0.2s', transform: userMenuOpen ? 'rotate(180deg)' : 'none' }} />
                </button>

                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.97 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      style={{
                        position: 'absolute', right: 0, top: 'calc(100% + 8px)',
                        background: 'var(--surface-2)',
                        border: '1px solid var(--border)',
                        borderRadius: 'var(--r-lg)',
                        minWidth: 200,
                        overflow: 'hidden',
                        boxShadow: 'var(--shadow-xl)',
                        zIndex: 200,
                      }}>
                      <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--border)' }}>
                        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{user.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{user.email}</div>
                      </div>
                      {[
                        { to: '/dashboard', label: 'Profile', icon: User },
                        { to: '/orders',    label: 'My Orders', icon: Package },
                        ...(isAdmin ? [{ to: '/admin', label: 'Admin Panel', icon: Settings }] : []),
                      ].map(({ to, label, icon: Icon }) => (
                        <Link key={to} to={to} onClick={() => setUserMenuOpen(false)}
                          style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', fontSize: 13, color: 'var(--text-secondary)', transition: 'all 0.15s' }}
                          onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface-3)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)'; }}>
                          <Icon size={14} />
                          {label}
                        </Link>
                      ))}
                      <button onClick={() => { logout(); setUserMenuOpen(false); }}
                        style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', width: '100%', fontSize: 13, color: 'var(--danger)', background: 'none', border: 'none', borderTop: '1px solid var(--border)', cursor: 'pointer', transition: 'background 0.15s', textAlign: 'left' }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface-3)'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}>
                        <LogOut size={14} />
                        Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link to="/login" className="btn btn-primary btn-sm">Sign In</Link>
            )}

            {/* Mobile toggle — shown via CSS on ≤768px */}
            <button onClick={() => setMobileOpen(o => !o)}
              className="mobile-menu-toggle"
              style={{ alignItems: 'center', justifyContent: 'center', width: 36, height: 36, borderRadius: 'var(--r-md)', background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}>
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, zIndex: 999, background: 'rgba(3,5,7,0.97)', backdropFilter: 'blur(20px)', paddingTop: 'var(--nav-h)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: 4 }}>
              {NAV_LINKS.map(({ to, label }, i) => (
                <motion.div
                  key={to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}>
                  <NavLink to={to} onClick={handleNavClick}
                    style={({ isActive }) => ({
                      display: 'block', padding: '14px 16px',
                      fontSize: 22, fontWeight: 600, fontFamily: 'var(--font-display)',
                      color: isActive ? 'var(--teal)' : 'var(--text-secondary)',
                      borderRadius: 'var(--r-md)',
                      background: isActive ? 'var(--teal-dim)' : 'transparent',
                      letterSpacing: '-0.01em',
                    })}>
                    {label}
                  </NavLink>
                </motion.div>
              ))}
            </div>
            {/* Bottom actions in mobile menu */}
            <div style={{ marginTop: 'auto', padding: '20px', borderTop: '1px solid var(--border)', display: 'flex', gap: 12 }}>
              {user ? (
                <button onClick={() => { logout(); handleNavClick(); }} className="btn btn-danger" style={{ flex: 1 }}>
                  <LogOut size={15} /> Sign Out
                </button>
              ) : (
                <Link to="/login" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={handleNavClick}>
                  Sign In
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      {/* Footer */}
      <footer style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', padding: '48px 0 24px', marginTop: '80px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 32, marginBottom: 40 }}>
            <div>
              <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <div style={{ width: 28, height: 28, background: 'linear-gradient(135deg, var(--teal), #00896e)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Zap size={13} color="#000" fill="#000" />
                </div>
                <span style={{ fontSize: 12, fontWeight: 800, fontFamily: 'var(--font-display)', letterSpacing: '-0.01em' }}>MERCEDES-AMG F1</span>
              </Link>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6, maxWidth: 220 }}>
                Home of the eight-time Constructors' Champions.
              </p>
            </div>
            {[
              { title: 'Team',    links: [{ to: '/drivers', l: 'Drivers' }, { to: '/cars', l: 'Cars' }, { to: '/history', l: 'History' }] },
              { title: 'Race',    links: [{ to: '/scoreboard', l: 'Standings' }, { to: '/calendar', l: 'Calendar' }, { to: '/news', l: 'News' }] },
              { title: 'Shop',    links: [{ to: '/store', l: 'All Products' }, { to: '/cart', l: 'Cart' }, { to: '/orders', l: 'My Orders' }] },
            ].map(({ title, links }) => (
              <div key={title}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 14 }}>{title}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {links.map(({ to, l }) => (
                    <Link key={to} to={to} style={{ fontSize: 13, color: 'var(--text-secondary)', transition: 'color 0.2s' }}
                      onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'}
                      onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
                      {l}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>© 2024 Mercedes-AMG F1 Fan Site. Educational project.</p>
            <div className="badge badge-teal">v2.0 — Premium Edition</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
