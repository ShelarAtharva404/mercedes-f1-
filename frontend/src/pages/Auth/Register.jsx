import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { Eye, EyeOff, ArrowRight, Zap, Check } from 'lucide-react';

const PERKS = [
  'Access to exclusive team news & updates',
  'Order official Mercedes-AMG F1 merchandise',
  'Track your orders in real time',
  'Be part of the Silver Arrows community',
];

export default function Register() {
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) { setError('Passwords do not match'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    try {
      await register(form.name, form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err?.response?.data?.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="auth-split" style={{ background: 'var(--bg)', overflow: 'hidden' }}>
      {/* Left: form */}
      <div className="auth-right-panel" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48 }}>
        <motion.div
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ width: '100%', maxWidth: 420 }}>

          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 48 }}>
            <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg, var(--teal), #00896e)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Zap size={15} color="#000" fill="#000" />
            </div>
            <span style={{ fontSize: 13, fontWeight: 800, fontFamily: 'var(--font-display)' }}>MERCEDES-AMG F1</span>
          </Link>

          <div style={{ marginBottom: 36 }}>
            <h2 style={{ fontSize: 28, marginBottom: 8 }}>Create your account</h2>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Join the Silver Arrows community today</p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
              style={{ background: 'rgba(248,81,73,0.1)', border: '1px solid rgba(248,81,73,0.25)', borderRadius: 'var(--r-md)', padding: '12px 16px', marginBottom: 20, fontSize: 14, color: 'var(--danger)' }}>
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="form-input" name="name" type="text" value={form.name} onChange={handleChange} placeholder="George Russell" required />
            </div>
            <div className="form-group">
              <label className="form-label">Email address</label>
              <input className="form-input" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <input className="form-input" name="password" type={showPw ? 'text' : 'password'} value={form.password} onChange={handleChange} placeholder="At least 6 characters" required style={{ paddingRight: 44 }} />
                <button type="button" onClick={() => setShowPw(p => !p)}
                  style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input className="form-input" name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} placeholder="Repeat your password" required />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 8, justifyContent: 'center' }} disabled={loading}>
              {loading ? 'Creating account…' : <>Create Account <ArrowRight size={15} /></>}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: 'var(--text-muted)' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--teal)', fontWeight: 600 }}>Sign in →</Link>
          </p>
        </motion.div>
      </div>

      {/* Right: visual */}
      <div className="auth-left-panel" style={{ background: 'var(--surface)', borderLeft: '1px solid var(--border)', display: 'flex', flexDirection: 'column', padding: 64, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '10%', left: '20%', width: '80%', height: '60%', background: 'radial-gradient(circle, rgba(0,210,190,0.1) 0%, transparent 70%)', borderRadius: '50%' }} />

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ position: 'relative', zIndex: 1, marginTop: 'auto', marginBottom: 'auto' }}>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: 32, lineHeight: 1 }}>
            Join the<br />
            <span style={{ background: 'linear-gradient(90deg, var(--teal), #00ffe4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Paddock</span>
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 48 }}>
            {PERKS.map((perk, i) => (
              <motion.div
                key={perk}
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--teal-dim)', border: '1px solid rgba(0,210,190,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Check size={11} color="var(--teal)" />
                </div>
                <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{perk}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`@media (max-width: 768px) { div:first-child > div:last-child { display: none !important; } div:first-child > div:first-child { width: 100% !important; min-width: auto !important; } }`}</style>
    </div>
  );
}
