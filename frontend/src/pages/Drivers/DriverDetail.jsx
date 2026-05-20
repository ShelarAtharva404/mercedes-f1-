import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { driversAPI } from '../../services/api';
import { ArrowLeft, Trophy, Zap, Target, Flag, Star } from 'lucide-react';

export default function DriverDetail() {
  const { id } = useParams();
  const { data, isLoading } = useQuery({
    queryKey: ['driver', id],
    queryFn: () => driversAPI.getOne(id),
  });
  const driver = data?.data?.data;

  if (isLoading) return <div style={{ display: 'flex', justifyContent: 'center', padding: '8rem' }}><div className="spinner" /></div>;
  if (!driver) return <div style={{ textAlign: 'center', padding: '8rem', color: 'var(--gray-400)' }}>Driver not found.</div>;

  const stats = [
    { label: 'Championships', value: driver.championships, icon: Trophy },
    { label: 'Race Wins', value: driver.wins, icon: Zap },
    { label: 'Podiums', value: driver.podiums, icon: Target },
    { label: 'Pole Positions', value: driver.poles, icon: Flag },
    { label: 'Fastest Laps', value: driver.fastestLaps, icon: Star },
    { label: 'Career Points', value: driver.careerPoints, icon: Star },
  ];

  return (
    <div className="page">
      {/* Hero */}
      <section style={{ padding: '5rem 0 3rem', background: 'linear-gradient(180deg, #0a1a18 0%, #000 100%)', position: 'relative' }}>
        <div className="container">
          <Link to="/drivers" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gray-400)', marginBottom: '2rem', fontSize: '0.85rem' }}>
            <ArrowLeft size={16} /> Back to Drivers
          </Link>
          <div style={{ display: 'flex', gap: '3rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ width: 200, height: 200, borderRadius: 'var(--radius-lg)', background: 'var(--black-card)', border: '3px solid var(--mercedes-teal)', overflow: 'hidden', flexShrink: 0 }}>
              {driver.image ? (
                <img src={driver.image} alt={driver.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '4rem', color: 'var(--mercedes-teal)' }}>
                  {driver.number || driver.name?.charAt(0)}
                </div>
              )}
            </div>
            <div>
              {driver.number && (
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '5rem', color: 'rgba(0,210,190,0.15)', lineHeight: 1, marginBottom: '-1rem' }}>#{driver.number}</div>
              )}
              <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '0.5rem' }}>{driver.name}</h1>
              <p style={{ color: 'var(--gray-400)', marginBottom: '1rem' }}>{driver.nationality} · {driver.team}</p>
              <span className={`badge ${driver.status === 'current' ? 'badge-teal' : 'badge-silver'}`}>
                {driver.status === 'current' ? '✦ Current Driver' : 'Past Driver'}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Stats grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1rem', marginBottom: '3rem' }}>
            {stats.map(({ label, value, icon: Icon }) => (
              <div key={label} style={{ background: 'var(--black-card)', border: '1px solid var(--black-border)', borderRadius: 'var(--radius-lg)', padding: '1.25rem', textAlign: 'center' }}>
                <Icon size={20} style={{ color: 'var(--mercedes-teal)', margin: '0 auto 0.5rem' }} />
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2rem', color: 'var(--mercedes-teal)' }}>{value ?? 0}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.25rem' }}>{label}</div>
              </div>
            ))}
          </div>

          {/* Bio */}
          {driver.description && (
            <div style={{ background: 'var(--black-card)', border: '1px solid var(--black-border)', borderRadius: 'var(--radius-lg)', padding: '2rem', marginBottom: '2rem' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--mercedes-teal)' }}>About</h2>
              <p style={{ color: 'var(--gray-400)', lineHeight: 1.8 }}>{driver.description}</p>
            </div>
          )}

          {/* Seasons */}
          {driver.seasons?.length > 0 && (
            <div style={{ background: 'var(--black-card)', border: '1px solid var(--black-border)', borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--mercedes-teal)' }}>Season History</h2>
              <div className="table-wrapper">
                <table>
                  <thead><tr><th>Year</th><th>Points</th><th>Position</th></tr></thead>
                  <tbody>
                    {driver.seasons.sort((a, b) => b.year - a.year).map((s) => (
                      <tr key={s.year}>
                        <td style={{ fontFamily: 'var(--font-mono)' }}>{s.year}</td>
                        <td style={{ color: 'var(--mercedes-teal)', fontWeight: 700 }}>{s.points}</td>
                        <td><span className="badge badge-silver">P{s.position}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
