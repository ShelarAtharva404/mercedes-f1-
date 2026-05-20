import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { carsAPI } from '../../services/api';
import { Zap, ArrowRight } from 'lucide-react';

export default function Cars() {
  const { data, isLoading } = useQuery({ queryKey: ['cars'], queryFn: () => carsAPI.getAll({ sort: '-year' }) });
  const cars = data?.data?.data || [];

  return (
    <div className="page">
      <section style={{ padding: 'clamp(3rem, 6vw, 5rem) 0 2.5rem', background: 'linear-gradient(180deg, #0a1a18 0%, #000 100%)', textAlign: 'center' }}>
        <div className="container">
          <span className="badge badge-teal" style={{ marginBottom: '1rem' }}>The Machines</span>
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', marginBottom: '1rem' }}>THE CARS</h1>
          <p style={{ color: 'var(--gray-400)', maxWidth: 550, margin: '0 auto' }}>Every Silver Arrow that has graced the Formula One grid — a legacy of engineering perfection.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {isLoading ? (
            <div style={{ display: 'flex', justifyContent: 'center' }}><div className="spinner" /></div>
          ) : cars.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--gray-400)', padding: '4rem' }}>No cars added yet. Add via admin panel.</div>
          ) : (
            <div className="grid-2">
              {cars.map((car) => (
                <Link key={car._id} to={`/cars/${car._id}`} className="card" style={{ textDecoration: 'none', display: 'block', overflow: 'hidden' }}>
                  <div style={{ height: 220, background: 'var(--black-hover)', position: 'relative', overflow: 'hidden' }}>
                    {car.image ? (
                      <img src={car.image} alt={car.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
                        onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
                        onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
                    ) : (
                      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontSize: '4rem', color: 'rgba(0,210,190,0.2)' }}>🏎</div>
                    )}
                    <div style={{ position: 'absolute', top: '1rem', right: '1rem' }}>
                      <span className="badge badge-teal">{car.year}</span>
                    </div>
                  </div>
                  <div style={{ padding: '1.5rem' }}>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 800, marginBottom: '0.25rem' }}>{car.name}</h3>
                    <p style={{ color: 'var(--gray-400)', fontSize: '0.85rem', marginBottom: '1rem' }}>{car.model}</p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginBottom: '1rem' }}>
                      {[['Engine', car.engine?.split(' ')[0] || 'N/A'], ['Power', car.horsepower ? `${car.horsepower}hp` : 'N/A'], ['Top Speed', car.topSpeed ? `${car.topSpeed} km/h` : 'N/A']].map(([k, v]) => (
                        <div key={k} style={{ background: 'var(--black-hover)', borderRadius: 'var(--radius)', padding: '0.5rem', textAlign: 'center' }}>
                          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--mercedes-teal)' }}>{v}</div>
                          <div style={{ fontSize: '0.65rem', color: 'var(--gray-400)', textTransform: 'uppercase' }}>{k}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--mercedes-teal)', fontSize: '0.8rem', fontWeight: 600 }}>
                      Explore <ArrowRight size={14} />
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
