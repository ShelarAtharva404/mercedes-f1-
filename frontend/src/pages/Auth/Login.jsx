import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { Eye, EyeOff, ArrowRight, Zap } from 'lucide-react';

export default function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const user = await login(email, password);
      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err?.response?.data?.message || 'Invalid credentials. Please try again.');
    }
  };

  return (
    <div className="auth-split" style={{ background: 'var(--bg)', position: 'relative', overflow: 'hidden' }}>
      {/* Left visual panel */}
      <div className="auth-left-panel" style={{ background: 'var(--surface)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', padding: 48, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '20%', right: '-20%', width: '70%', height: '60%', background: 'radial-gradient(circle, rgba(0,210,190,0.12) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-10%', left: '10%', width: '50%', height: '40%', background: 'radial-gradient(circle, rgba(0,100,255,0.06) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 'auto' }}>
          <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg, var(--teal), #00896e)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap size={15} color="#000" fill="#000" />
          </div>
          <span style={{ fontSize: 13, fontWeight: 800, fontFamily: 'var(--font-display)', letterSpacing: '-0.01em' }}>MERCEDES-AMG F1</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div className="badge badge-teal" style={{ marginBottom: 24, display: 'inline-flex' }}>Since 2010</div>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', lineHeight: 0.95, marginBottom: 24, letterSpacing: '-0.04em' }}>
            Eight-time<br />
            <span style={{ background: 'linear-gradient(90deg, var(--teal), #00ffe4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Champions</span>
          </h1>
          <p style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.7, maxWidth: 360 }}>
            The most successful team in the hybrid era of Formula One. Join the Silver Arrows universe.
          </p>
          <div style={{ marginTop: 64, display: 'flex', gap: 40, flexWrap: 'wrap' }}>
            {[['125+', 'Race Wins'], ['9×', "Driver's Titles"], ['137', 'Pole Positions']].map(([v, l]) => (
              <div key={l}>
                <div style={{ fontSize: 28, fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.03em' }}>{v}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500 }}>{l}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right: form panel */}
      <div className="auth-right-panel" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48 }}>
        <motion.div
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ width: '100%', maxWidth: 400 }}>

          {/* Mobile logo (only shows when left panel is hidden) */}
          <div style={{ display: 'none', marginBottom: 32 }} className="auth-mobile-logo">
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg, var(--teal), #00896e)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Zap size={15} color="#000" fill="#000" />
              </div>
              <span style={{ fontSize: 13, fontWeight: 800, fontFamily: 'var(--font-display)' }}>MERCEDES-AMG F1</span>
            </Link>
          </div>

          <div style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: 28, marginBottom: 8 }}>Welcome back</h2>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Sign in to your Mercedes F1 account</p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
              style={{ background: 'rgba(248,81,73,0.1)', border: '1px solid rgba(248,81,73,0.25)', borderRadius: 'var(--r-md)', padding: '12px 16px', marginBottom: 24, fontSize: 14, color: 'var(--danger)' }}>
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="form-group">
              <label className="form-label">Email address</label>
              <input className="form-input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <input className="form-input" type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" required style={{ paddingRight: 44 }} />
                <button type="button" onClick={() => setShowPw(p => !p)}
                  style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 8, justifyContent: 'center' }} disabled={loading}>
              {loading ? 'Signing in…' : <>Sign In <ArrowRight size={15} /></>}
            </button>
          </form>

          <div style={{ marginTop: 24, padding: '16px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--r-md)' }}>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6, fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Demo Credentials</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>admin@mercedesf1.com</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>Admin@123456</div>
          </div>

          <p style={{ textAlign: 'center', marginTop: 28, fontSize: 14, color: 'var(--text-muted)' }}>
            No account?{' '}
            <Link to="/register" style={{ color: 'var(--teal)', fontWeight: 600 }}>Create one →</Link>
          </p>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .auth-mobile-logo { display: flex !important; }
        }
      `}</style>
    </div>
  );
}
