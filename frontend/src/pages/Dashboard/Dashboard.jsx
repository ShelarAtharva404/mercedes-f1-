import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { authAPI } from '../../services/api';
import { User, Save, Key, ShoppingBag, ChevronRight, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', avatar: user?.avatar || '' });
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await authAPI.updateProfile(form);
      updateUser(data.data);
      toast.success('Profile updated!');
    } catch {
      toast.error('Update failed');
    } finally {
      setLoading(false);
    }
  };

  const initials = user?.name?.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) || 'U';

  return (
    <div className="page" style={{ paddingTop: 'var(--nav-h)', minHeight: '100vh', background: 'var(--bg)' }}>
      <div className="container" style={{ padding: 'clamp(32px, 5vw, 48px) 24px', maxWidth: 900 }}>

        {/* Profile header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="profile-header" style={{ marginBottom: 40, padding: 28, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--r-xl)' }}>
          <div style={{ width: 72, height: 72, borderRadius: '50%', padding: 2, background: 'linear-gradient(135deg, var(--teal), #00896e)', flexShrink: 0 }}>
            {user?.avatar ? (
              <img src={user.avatar} alt="" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
            ) : (
              <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: 'var(--surface-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--text-primary)' }}>
                {initials}
              </div>
            )}
          </div>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: 24, marginBottom: 4 }}>{user?.name}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{user?.email}</span>
              <span className={`badge ${user?.role === 'admin' ? 'badge-teal' : 'badge-gray'}`}>{user?.role}</span>
            </div>
          </div>
          <Link to="/orders" className="btn btn-ghost btn-sm">
            <ShoppingBag size={14} /> My Orders <ChevronRight size={13} />
          </Link>
        </motion.div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 4, marginBottom: 28, padding: 4, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--r-lg)', width: 'fit-content' }}>
          {[['profile', 'Edit Profile', User], ['security', 'Security', Key]].map(([id, label, Icon]) => (
            <button key={id} onClick={() => setActiveTab(id)}
              style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 18px', borderRadius: 'var(--r-md)', fontSize: 13, fontWeight: 600, border: 'none', cursor: 'pointer', transition: 'all 0.2s var(--ease)', background: activeTab === id ? 'var(--surface-3)' : 'transparent', color: activeTab === id ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}>

          {activeTab === 'profile' && (
            <div className="card" style={{ borderRadius: 'var(--r-xl)', overflow: 'hidden' }}>
              <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border)' }}>
                <h3 style={{ fontSize: 15, fontWeight: 700 }}>Personal Information</h3>
                <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>Update your name, phone, and avatar URL</p>
              </div>
              <form onSubmit={handleSubmit} style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input className="form-input" name="name" value={form.name} onChange={handleChange} required />
                </div>
                <div className="form-grid-2">
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input className="form-input" value={user?.email} disabled style={{ opacity: 0.5 }} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input className="form-input" name="phone" value={form.phone} onChange={handleChange} placeholder="+44 …" />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Avatar URL</label>
                  <input className="form-input" name="avatar" value={form.avatar} onChange={handleChange} placeholder="https://example.com/avatar.jpg" />
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: 8, borderTop: '1px solid var(--border)', marginTop: 4 }}>
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    <Save size={14} /> {loading ? 'Saving…' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="card" style={{ borderRadius: 'var(--r-xl)', padding: 24 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 8 }}>Security Settings</h3>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 24 }}>Manage your password and account security</p>
              <div style={{ padding: 20, background: 'var(--surface-2)', borderRadius: 'var(--r-lg)', border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 'var(--r-md)', background: 'var(--teal-dim)', border: '1px solid rgba(0,210,190,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Key size={16} color="var(--teal)" />
                    </div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>Password</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Last changed: unknown</div>
                    </div>
                  </div>
                  <button className="btn btn-ghost btn-sm">Change</button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
