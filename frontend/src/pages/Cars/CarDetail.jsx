import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { carsAPI } from '../../services/api';
import { ArrowLeft, Zap, Shield, Gauge, Weight } from 'lucide-react';

export default function CarDetail() {
  const { id } = useParams();
  const { data, isLoading } = useQuery({ queryKey: ['car', id], queryFn: () => carsAPI.getOne(id) });
  const car = data?.data?.data;

  if (isLoading) return <div style={{ display: 'flex', justifyContent: 'center', padding: '8rem' }}><div className="spinner" /></div>;
  if (!car) return <div style={{ textAlign: 'center', padding: '8rem', color: 'var(--gray-400)' }}>Car not found.</div>;

  const specs = [
    { label: 'Engine', value: car.engine, icon: Zap },
    { label: 'Power', value: car.horsepower ? `${car.horsepower} hp` : 'N/A', icon: Gauge },
    { label: 'Weight', value: car.weight ? `${car.weight} kg` : 'N/A', icon: Weight },
    { label: 'Top Speed', value: car.topSpeed ? `${car.topSpeed} km/h` : 'N/A', icon: Gauge },
    { label: 'Acceleration', value: car.acceleration || 'N/A', icon: Zap },
    { label: 'Downforce', value: car.downforce || 'N/A', icon: Shield },
    { label: 'Chassis', value: car.chassis || 'N/A', icon: Shield },
    { label: 'Tires', value: car.tires || 'Pirelli', icon: Shield },
  ];

  return (
    <div className="page">
      <section style={{ padding: '5rem 0 2rem', background: 'linear-gradient(180deg, #0a1a18 0%, #000 100%)' }}>
        <div className="container">
          <Link to="/cars" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gray-400)', marginBottom: '2rem', fontSize: '0.85rem' }}>
            <ArrowLeft size={16} /> Back to Cars
          </Link>
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
            <span className="badge badge-teal">{car.year}</span>
            <h1 style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}>{car.name}</h1>
          </div>

          {car.image && (
            <div style={{ height: 400, borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--black-border)', marginBottom: '3rem' }}>
              <img src={car.image} alt={car.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          )}
        </div>
      </section>

      <section className="section-sm">
        <div className="container">
          <div className="grid-2" style={{ gap: '2rem' }}>
            {/* Specs */}
            <div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--mercedes-teal)' }}>Technical Specifications</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {specs.map(({ label, value, icon: Icon }) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.85rem 1rem', background: 'var(--black-card)', border: '1px solid var(--black-border)', borderRadius: 'var(--radius)' }}>
                    <span style={{ color: 'var(--gray-400)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Icon size={14} /> {label}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: 'var(--mercedes-teal)' }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Info */}
            <div>
              {car.description && (
                <div style={{ background: 'var(--black-card)', border: '1px solid var(--black-border)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', marginBottom: '1.5rem' }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '0.75rem' }}>Overview</h3>
                  <p style={{ color: 'var(--gray-400)', lineHeight: 1.8, fontSize: '0.9rem' }}>{car.description}</p>
                </div>
              )}
              {car.highlights?.length > 0 && (
                <div style={{ background: 'var(--black-card)', border: '1px solid var(--black-border)', borderRadius: 'var(--radius-lg)', padding: '1.5rem' }}>
                  <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '1rem' }}>Highlights</h3>
                  <ul style={{ listStyle: 'none' }}>
                    {car.highlights.map((h, i) => (
                      <li key={i} style={{ color: 'var(--gray-400)', fontSize: '0.9rem', padding: '0.4rem 0', borderBottom: '1px solid var(--black-border)', display: 'flex', gap: '0.75rem' }}>
                        <span style={{ color: 'var(--mercedes-teal)' }}>✦</span> {h}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1.5rem' }}>
                {[['Championships', car.championships], ['Wins', car.wins]].map(([k, v]) => (
                  <div key={k} style={{ background: 'var(--black-card)', border: '1px solid var(--black-border)', borderRadius: 'var(--radius-lg)', padding: '1.25rem', textAlign: 'center' }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2.5rem', color: 'var(--mercedes-teal)' }}>{v ?? 0}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{k}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
