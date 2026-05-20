import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { historyAPI } from '../../services/api';
import { Trophy } from 'lucide-react';

export default function History() {
  const { data, isLoading } = useQuery({ queryKey: ['history'], queryFn: () => historyAPI.getAll({ sort: '-year' }) });
  const history = data?.data?.data || [];

  return (
    <div className="page">
      <section style={{ padding: 'clamp(3rem, 6vw, 5rem) 0 2.5rem', background: 'linear-gradient(180deg, #0a1a18 0%, #000 100%)', textAlign: 'center' }}>
        <div className="container">
          <span className="badge badge-teal" style={{ marginBottom: '1rem' }}>Legacy</span>
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', marginBottom: '1rem' }}>TEAM HISTORY</h1>
          <p style={{ color: 'var(--gray-400)', maxWidth: 550, margin: '0 auto' }}>A journey through decades of Silver Arrow excellence — championships, milestones, and the people who made it possible.</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 800 }}>
          {isLoading ? (
            <div style={{ display: 'flex', justifyContent: 'center' }}><div className="spinner" /></div>
          ) : history.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--gray-400)', padding: '4rem' }}>No history entries yet. Add via admin panel.</div>
          ) : (
            <div className="timeline-container" style={{ position: 'relative' }}>
              {/* Timeline line */}
              <div className="timeline-line" style={{ position: 'absolute', left: 72, top: 0, bottom: 0, width: 2, background: 'linear-gradient(to bottom, var(--mercedes-teal), transparent)' }} />

              {history.map((entry, i) => (
                <div key={entry._id} className="timeline-item" style={{ display: 'flex', gap: '2rem', marginBottom: '3rem', position: 'relative', animation: `fadeIn 0.5s ease ${i * 0.1}s both` }}>
                  {/* Year bubble */}
                  <div className="timeline-badge" style={{ flexShrink: 0, width: 80, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ background: entry.championships > 0 ? 'var(--mercedes-teal)' : 'var(--black-card)', border: `2px solid ${entry.championships > 0 ? 'var(--mercedes-teal)' : 'var(--black-border)'}`, borderRadius: '50%', width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
                      {entry.championships > 0 ? <Trophy size={20} color="#000" /> : <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--gray-400)' }}>{entry.year}</span>}
                    </div>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '1rem', color: entry.championships > 0 ? 'var(--mercedes-teal)' : 'var(--gray-400)' }}>{entry.year}</span>
                  </div>

                  {/* Content */}
                  <div className="timeline-content" style={{ flex: 1, background: 'var(--black-card)', border: `1px solid ${entry.championships > 0 ? 'var(--mercedes-teal)' : 'var(--black-border)'}`, borderRadius: 'var(--radius-lg)', padding: '1.5rem', position: 'relative' }}>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 800, marginBottom: '0.5rem' }}>{entry.title}</h3>
                    {entry.championships > 0 && (
                      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                        <span className="badge badge-teal">🏆 {entry.championships}× Champion{entry.championships > 1 ? 's' : ''}</span>
                        {entry.wins > 0 && <span className="badge badge-silver">{entry.wins} wins</span>}
                      </div>
                    )}
                    <p style={{ color: 'var(--gray-400)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: entry.achievements?.length ? '1rem' : 0 }}>{entry.description}</p>

                    {entry.achievements?.length > 0 && (
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                        {entry.achievements.map((a, ai) => (
                          <li key={ai} style={{ display: 'flex', gap: '0.5rem', color: 'var(--gray-400)', fontSize: '0.85rem' }}>
                            <span style={{ color: 'var(--mercedes-teal)', flexShrink: 0 }}>✦</span>{a}
                          </li>
                        ))}
                      </ul>
                    )}

                    {entry.drivers?.length > 0 && (
                      <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {entry.drivers.map((d) => <span key={d} className="badge badge-silver">{d}</span>)}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
