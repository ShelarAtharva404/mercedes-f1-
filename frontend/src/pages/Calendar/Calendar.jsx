import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { raceCalendarAPI } from '../../services/api';
import { MapPin, Calendar as CalIcon, Flag, ChevronDown, ChevronUp } from 'lucide-react';

const STATUS_STYLE = {
  upcoming: { bg: 'rgba(0,210,190,0.1)', color: 'var(--mercedes-teal)', border: 'rgba(0,210,190,0.3)' },
  ongoing: { bg: 'rgba(245,158,11,0.1)', color: '#f59e0b', border: 'rgba(245,158,11,0.3)' },
  completed: { bg: 'rgba(75,85,99,0.2)', color: 'var(--gray-400)', border: 'rgba(75,85,99,0.3)' },
};

export default function Calendar() {
  const [filter, setFilter] = useState('all');
  const [expanded, setExpanded] = useState(null);

  const { data, isLoading } = useQuery({
    queryKey: ['calendar', filter],
    queryFn: () => raceCalendarAPI.getAll({ ...(filter !== 'all' && { status: filter }), sort: 'date' }),
  });
  const races = data?.data?.data || [];

  return (
    <div className="page">
      <section style={{ padding: 'clamp(3rem, 6vw, 5rem) 0 2.5rem', background: 'linear-gradient(180deg, #0a1a18 0%, #000 100%)', textAlign: 'center' }}>
        <div className="container">
          <span className="badge badge-teal" style={{ marginBottom: '1rem' }}>2024 Season</span>
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', marginBottom: '1rem' }}>RACE CALENDAR</h1>
          <p style={{ color: 'var(--gray-400)' }}>Every circuit on the 2024 Formula One calendar.</p>
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '2rem', flexWrap: 'wrap' }}>
            {['all', 'upcoming', 'ongoing', 'completed'].map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={filter === f ? 'btn btn-primary btn-sm' : 'btn btn-ghost btn-sm'} style={{ textTransform: 'capitalize' }}>{f}</button>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 860 }}>
          {isLoading ? (
            <div style={{ display: 'flex', justifyContent: 'center' }}><div className="spinner" /></div>
          ) : races.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--gray-400)', padding: '4rem' }}>No races found. Add via admin panel.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {races.map((race, idx) => {
                const ss = STATUS_STYLE[race.status] || STATUS_STYLE.upcoming;
                const isExpanded = expanded === race._id;
                return (
                  <div key={race._id} style={{ background: 'var(--black-card)', border: '1px solid var(--black-border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', transition: 'border-color 0.2s' }}>
                    <button onClick={() => setExpanded(isExpanded ? null : race._id)} style={{ width: '100%', background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', textAlign: 'left' }}>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1.5rem', color: 'var(--black-border)', minWidth: 36 }}>
                        {String(race.round || idx + 1).padStart(2, '0')}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.25rem' }}>
                          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700 }}>{race.raceName}</h3>
                          <span style={{ background: ss.bg, color: ss.color, border: `1px solid ${ss.border}`, borderRadius: 20, padding: '0.15rem 0.6rem', fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{race.status}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
                          <span style={{ color: 'var(--gray-400)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                            <MapPin size={12} />{race.location}, {race.country}
                          </span>
                          <span style={{ color: 'var(--gray-400)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                            <CalIcon size={12} />{new Date(race.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </span>
                          {race.circuit && <span style={{ color: 'var(--gray-400)', fontSize: '0.8rem' }}>{race.circuit}</span>}
                        </div>
                      </div>
                      {isExpanded ? <ChevronUp size={18} style={{ color: 'var(--gray-400)', flexShrink: 0 }} /> : <ChevronDown size={18} style={{ color: 'var(--gray-400)', flexShrink: 0 }} />}
                    </button>

                    {isExpanded && (
                      <div style={{ borderTop: '1px solid var(--black-border)', padding: '1.25rem 1.5rem' }}>
                        {race.results?.length > 0 ? (
                          <div>
                            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '0.9rem', color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>Race Results</h4>
                            <div className="table-wrapper">
                              <table>
                                <thead><tr><th>Pos</th><th>Driver</th><th>Team</th><th>Time</th><th>Pts</th></tr></thead>
                                <tbody>
                                  {race.results.slice(0, 10).map((r) => (
                                    <tr key={r.position}>
                                      <td style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: r.position <= 3 ? 'var(--mercedes-teal)' : 'var(--white)' }}>P{r.position}</td>
                                      <td style={{ fontWeight: 600 }}>{r.driverName}</td>
                                      <td style={{ color: 'var(--gray-400)', fontSize: '0.85rem' }}>{r.team}</td>
                                      <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--gray-400)' }}>{r.time}</td>
                                      <td style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--mercedes-teal)' }}>{r.points}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        ) : (
                          <p style={{ color: 'var(--gray-400)', fontSize: '0.85rem' }}>
                            {race.status === 'upcoming' ? `Race date: ${new Date(race.date).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}` : 'Results not yet available.'}
                          </p>
                        )}
                        {race.laps && (
                          <div style={{ marginTop: '1rem', display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                            {[['Laps', race.laps], ['Circuit Length', race.circuitLength]].filter(([, v]) => v).map(([k, v]) => (
                              <div key={k}>
                                <div style={{ fontSize: '0.7rem', color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{k}</div>
                                <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--mercedes-teal)' }}>{v}</div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
