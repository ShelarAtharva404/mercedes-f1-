import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { driversAPI } from '../../services/api';
import { Trophy, Zap, Target, ArrowRight } from 'lucide-react';

export default function Drivers() {
  const [status, setStatus] = useState('current');
  const { data, isLoading } = useQuery({
    queryKey: ['drivers', status],
    queryFn: () => driversAPI.getAll({ status }),
  });
  const drivers = data?.data?.data || [];

  return (
    <div className="page">
      {/* Header */}
      <section style={{ padding: '5rem 0 3rem', background: 'linear-gradient(180deg, #0a1a18 0%, #000 100%)', textAlign: 'center' }}>
        <div className="container">
          <span className="badge badge-teal" style={{ marginBottom: '1rem' }}>The Drivers</span>
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', marginBottom: '1rem' }}>SILVER ARROWS PILOTS</h1>
          <p style={{ color: 'var(--gray-400)', maxWidth: 550, margin: '0 auto' }}>The finest racing talent in Formula One, united under the Silver Star.</p>
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '2rem' }}>
            {['current', 'past'].map((s) => (
              <button key={s} onClick={() => setStatus(s)}
                className={status === s ? 'btn btn-primary btn-sm' : 'btn btn-ghost btn-sm'}
                style={{ textTransform: 'capitalize' }}>
                {s === 'current' ? 'Current Drivers' : 'Past Legends'}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {isLoading ? (
            <div style={{ display: 'flex', justifyContent: 'center' }}><div className="spinner" /></div>
          ) : drivers.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--gray-400)', padding: '4rem' }}>No drivers found. Add drivers via the admin panel.</div>
          ) : (
            <div className="grid-2">
              {drivers.map((driver) => (
                <Link key={driver._id} to={`/drivers/${driver._id}`} className="card" style={{ textDecoration: 'none', display: 'flex', gap: '1.5rem', padding: '2rem', alignItems: 'flex-start' }}>
                  {/* Avatar */}
                  <div style={{ flexShrink: 0, width: 100, height: 100, borderRadius: 'var(--radius-lg)', background: 'var(--black-hover)', overflow: 'hidden', border: '2px solid var(--mercedes-teal)' }}>
                    {driver.image ? (
                      <img src={driver.image} alt={driver.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2rem', color: 'var(--mercedes-teal)' }}>
                        {driver.number || driver.name?.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      <div>
                        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800 }}>{driver.name}</h3>
                        <p style={{ color: 'var(--gray-400)', fontSize: '0.85rem' }}>{driver.nationality}</p>
                      </div>
                      {driver.number && (
                        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.5rem', color: 'rgba(0,210,190,0.2)', lineHeight: 1 }}>#{driver.number}</div>
                      )}
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginTop: '1rem' }}>
                      {[
                        { label: 'Championships', value: driver.championships, icon: Trophy },
                        { label: 'Wins', value: driver.wins, icon: Zap },
                        { label: 'Podiums', value: driver.podiums, icon: Target },
                      ].map(({ label, value, icon: Icon }) => (
                        <div key={label} style={{ background: 'var(--black-hover)', borderRadius: 'var(--radius)', padding: '0.6rem', textAlign: 'center' }}>
                          <Icon size={14} style={{ color: 'var(--mercedes-teal)', margin: '0 auto 0.25rem' }} />
                          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem' }}>{value ?? 0}</div>
                          <div style={{ fontSize: '0.65rem', color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--mercedes-teal)', fontSize: '0.8rem', fontWeight: 600 }}>
                      View Profile <ArrowRight size={14} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
