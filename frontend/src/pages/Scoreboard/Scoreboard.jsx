import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { scoreboardAPI } from '../../services/api';
import { Trophy, Users } from 'lucide-react';

export default function Scoreboard() {
  const [tab, setTab] = useState('drivers');
  const { data, isLoading } = useQuery({ queryKey: ['scoreboard'], queryFn: () => scoreboardAPI.getAll({ sort: '-season', limit: 1 }) });
  const scoreboard = data?.data?.data?.[0];

  const driverStandings = scoreboard?.driverStandings || [];
  const teamStandings = scoreboard?.teamStandings || [];

  const POSITION_COLORS = { 1: '#ffd700', 2: '#c0c0c0', 3: '#cd7f32' };

  return (
    <div className="page">
      <section style={{ padding: 'clamp(3rem, 6vw, 5rem) 0 2.5rem', background: 'linear-gradient(180deg, #0a1a18 0%, #000 100%)', textAlign: 'center' }}>
        <div className="container">
          <span className="badge badge-teal" style={{ marginBottom: '1rem' }}>2024 Season</span>
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', marginBottom: '1rem' }}>STANDINGS</h1>
          <p style={{ color: 'var(--gray-400)' }}>Live championship standings — drivers and constructors.</p>
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '2rem' }}>
            {[['drivers', 'Driver Standings', Trophy], ['teams', 'Constructor Standings', Users]].map(([key, label, Icon]) => (
              <button key={key} onClick={() => setTab(key)} className={tab === key ? 'btn btn-primary' : 'btn btn-ghost'}>
                <Icon size={16} />{label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 860 }}>
          {isLoading ? (
            <div style={{ display: 'flex', justifyContent: 'center' }}><div className="spinner" /></div>
          ) : (
            <div style={{ background: 'var(--black-card)', border: '1px solid var(--black-border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
              <div className="table-wrapper">
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      <th style={{ padding: '1rem', textAlign: 'left', background: 'var(--black-hover)', fontFamily: 'var(--font-display)', fontSize: '0.75rem', letterSpacing: '0.1em', color: 'var(--gray-400)' }}>POS</th>
                      <th style={{ padding: '1rem', textAlign: 'left', background: 'var(--black-hover)', fontFamily: 'var(--font-display)', fontSize: '0.75rem', letterSpacing: '0.1em', color: 'var(--gray-400)' }}>{tab === 'drivers' ? 'DRIVER' : 'TEAM'}</th>
                      {tab === 'drivers' && <th style={{ padding: '1rem', textAlign: 'left', background: 'var(--black-hover)', fontFamily: 'var(--font-display)', fontSize: '0.75rem', letterSpacing: '0.1em', color: 'var(--gray-400)' }}>TEAM</th>}
                      <th style={{ padding: '1rem', textAlign: 'right', background: 'var(--black-hover)', fontFamily: 'var(--font-display)', fontSize: '0.75rem', letterSpacing: '0.1em', color: 'var(--gray-400)' }}>WINS</th>
                      <th style={{ padding: '1rem', textAlign: 'right', background: 'var(--black-hover)', fontFamily: 'var(--font-display)', fontSize: '0.75rem', letterSpacing: '0.1em', color: 'var(--gray-400)' }}>PTS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(tab === 'drivers' ? driverStandings : teamStandings).length === 0 ? (
                      <tr><td colSpan={5} style={{ textAlign: 'center', padding: '3rem', color: 'var(--gray-400)' }}>No standings data. Add via admin panel.</td></tr>
                    ) : (
                      (tab === 'drivers' ? driverStandings : teamStandings).map((entry) => {
                        const isMercedes = entry.team?.toLowerCase().includes('mercedes') || entry.team?.toLowerCase().includes('petronas');
                        return (
                          <tr key={entry.position} style={{ borderBottom: '1px solid var(--black-border)', background: isMercedes ? 'rgba(0,210,190,0.04)' : 'transparent' }}>
                            <td style={{ padding: '1rem' }}>
                              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.2rem', color: POSITION_COLORS[entry.position] || 'var(--gray-400)' }}>
                                {entry.position}
                              </span>
                            </td>
                            <td style={{ padding: '1rem' }}>
                              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: isMercedes ? 'var(--mercedes-teal)' : 'var(--white)' }}>
                                {entry.driverName || entry.team}
                                {isMercedes && <span style={{ marginLeft: '0.5rem', fontSize: '0.7rem' }}>★</span>}
                              </div>
                            </td>
                            {tab === 'drivers' && <td style={{ padding: '1rem', color: 'var(--gray-400)', fontSize: '0.85rem' }}>{entry.team}</td>}
                            <td style={{ padding: '1rem', textAlign: 'right', fontFamily: 'var(--font-mono)', color: 'var(--silver)' }}>{entry.wins ?? 0}</td>
                            <td style={{ padding: '1rem', textAlign: 'right', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem', color: 'var(--mercedes-teal)' }}>{entry.points}</td>
                          </tr>
                        );
                      })
                    )}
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
