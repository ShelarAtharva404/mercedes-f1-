import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, Trophy, Zap, Users, Flag, ChevronRight } from 'lucide-react';
import { driversAPI, newsAPI, raceCalendarAPI } from '../../services/api';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
});

const STATS = [
  { label: "Constructors' Championships", value: '8×',  icon: Trophy,  color: '#e3b341' },
  { label: 'Race Victories',              value: '125+', icon: Zap,     color: 'var(--teal)' },
  { label: "Drivers' Titles",             value: '9×',   icon: Users,   color: '#bc8cfd' },
  { label: 'Pole Positions',              value: '137',  icon: Flag,    color: '#f85149' },
];

export default function Home() {
  const { data: driversData } = useQuery({ queryKey: ['drivers-home'], queryFn: () => driversAPI.getAll({ status: 'current', limit: 2 }) });
  const { data: newsData }    = useQuery({ queryKey: ['news-home'],    queryFn: () => newsAPI.getAll({ limit: 3 }) });
  const { data: calData }     = useQuery({ queryKey: ['cal-home'],     queryFn: () => raceCalendarAPI.getAll({ status: 'upcoming', limit: 1 }) });

  const drivers  = driversData?.data?.data || [];
  const news     = newsData?.data?.data    || [];
  const nextRace = calData?.data?.data?.[0];

  return (
    <div className="page" style={{ background: 'var(--bg)' }}>

      {/* ═══ HERO ══════════════════════════════════════════════════ */}
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 60% at 60% 50%, rgba(0,210,190,0.08) 0%, transparent 70%)' }} />
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)', backgroundSize: '60px 60px', maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)', WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 80%)' }} />

        <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: 'var(--nav-h)', width: '100%' }}>
          <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center', gap: 64, minHeight: '85vh' }}>

            {/* Left: copy */}
            <div className="hero-copy">
              <motion.div {...fadeUp(0.1)}>
                <div className="badge badge-teal" style={{ marginBottom: 24, display: 'inline-flex' }}>
                  <Zap size={10} fill="currentColor" />
                  2024 Season · W15 E Performance
                </div>
              </motion.div>

              <motion.h1 {...fadeUp(0.2)} style={{ fontSize: 'clamp(3rem, 10vw, 7rem)', lineHeight: 0.92, marginBottom: 28, letterSpacing: '-0.04em' }}>
                <span style={{ display: 'block', background: 'linear-gradient(to bottom right, #f0f6fc 40%, rgba(240,246,252,0.4))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>SILVER</span>
                <span style={{ display: 'block', background: 'linear-gradient(90deg, var(--teal) 0%, #00ffe4 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>ARROWS</span>
              </motion.h1>

              <motion.p {...fadeUp(0.3)} style={{ fontSize: 'clamp(15px, 2.5vw, 18px)', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: 40, maxWidth: 480, fontWeight: 400 }}>
                Eight-time Constructors' Champions. One unbreakable spirit. Explore the cars, drivers, and history that define the pinnacle of motorsport engineering.
              </motion.p>

              <motion.div {...fadeUp(0.4)} style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/drivers" className="btn btn-primary btn-lg">
                  Meet the Drivers <ArrowRight size={16} />
                </Link>
                <Link to="/store" className="btn btn-ghost btn-lg">
                  Shop Collection
                </Link>
              </motion.div>

              <motion.div {...fadeUp(0.5)} className="hero-creds-row" style={{ marginTop: 52, paddingTop: 40, borderTop: '1px solid var(--border)' }}>
                {[['Hamilton', '103 Wins'], ['Schumacher record-equalling', '7 Titles'], ['2014–2021', 'Dynasty']].map(([a, b]) => (
                  <div key={a}>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 2 }}>{a}</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{b}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: car image — hidden on mobile via CSS */}
            <motion.div
              className="hero-car-col"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', inset: '10%', background: 'radial-gradient(circle, rgba(0,210,190,0.2) 0%, transparent 70%)', filter: 'blur(40px)' }} />
              <img
                src="https://media.formula1.com/image/upload/f_auto,c_limit,q_auto,w_1320/content/dam/fom-website/teams/2024/mercedes.png"
                alt="Mercedes W15"
                style={{ width: '110%', height: 'auto', position: 'relative', zIndex: 1, filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.8)) drop-shadow(0 0 40px rgba(0,210,190,0.15))' }}
              />
              {nextRace && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.8, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="glass"
                  style={{ position: 'absolute', bottom: -20, left: -20, padding: '12px 16px', borderRadius: 'var(--r-lg)', minWidth: 180 }}>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4, fontFamily: 'var(--font-mono)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Next Race</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{nextRace.raceName}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>{new Date(nextRace.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} · {nextRace.country}</div>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>

        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 200, background: 'linear-gradient(transparent, var(--bg))' }} />
      </section>

      {/* ═══ STATS BAR ═════════════════════════════════════════════ */}
      <section style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', background: 'var(--surface)', padding: '0' }}>
        <div className="container">
          <div className="stats-bar-grid">
            {STATS.map(({ label, value, icon: Icon, color }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{ padding: '28px 20px', borderRight: i < 3 ? '1px solid var(--border)' : 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
                <Icon size={18} style={{ color }} />
                <div style={{ fontSize: 'clamp(1.8rem, 4vw, 3.5rem)', fontFamily: 'var(--font-display)', fontWeight: 800, letterSpacing: '-0.04em', color: 'var(--text-primary)', lineHeight: 1 }}>{value}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 500, lineHeight: 1.4 }}>{label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ DRIVERS ═══════════════════════════════════════════════ */}
      {drivers.length > 0 && (
        <section style={{ padding: 'clamp(48px, 8vw, 96px) 0' }}>
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 16 }}>
              <div>
                <div className="badge badge-teal" style={{ marginBottom: 12 }}>2024 Season</div>
                <h2 style={{ fontSize: 'clamp(1.8rem, 5vw, 4rem)' }}>Our Pilots</h2>
              </div>
              <Link to="/drivers" className="btn btn-ghost">All Drivers <ChevronRight size={14} /></Link>
            </motion.div>

            <div className="drivers-grid">
              {drivers.map((driver, i) => (
                <motion.div
                  key={driver._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                  <Link to={`/drivers/${driver._id}`}
                    className="gradient-border"
                    style={{ display: 'block', padding: 2, borderRadius: 'var(--r-xl)', textDecoration: 'none' }}>
                    <div style={{ background: 'var(--surface)', borderRadius: 'calc(var(--r-xl) - 2px)', padding: '20px 24px', display: 'flex', gap: 20, alignItems: 'center', overflow: 'hidden', position: 'relative', transition: 'background 0.3s var(--ease)' }}
                      onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'var(--surface)'}>
                      <span style={{ position: 'absolute', right: -10, bottom: -20, fontSize: '8rem', fontFamily: 'var(--font-display)', fontWeight: 900, color: 'rgba(255,255,255,0.025)', lineHeight: 1, pointerEvents: 'none', userSelect: 'none' }}>
                        {driver.number}
                      </span>
                      <div style={{ width: 72, height: 72, flexShrink: 0, borderRadius: '50%', padding: 2, background: 'linear-gradient(135deg, var(--teal), #005248)', position: 'relative', zIndex: 1 }}>
                        {driver.image ? (
                          <img src={driver.image} alt={driver.name} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
                        ) : (
                          <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: 'var(--surface-3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', fontFamily: 'var(--font-display)', fontWeight: 900, color: 'var(--teal)' }}>
                            {driver.number}
                          </div>
                        )}
                      </div>
                      <div style={{ position: 'relative', zIndex: 1, flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                          <h3 style={{ fontSize: 'clamp(16px, 3vw, 22px)', fontWeight: 800, letterSpacing: '-0.02em' }}>{driver.name}</h3>
                        </div>
                        <div className="badge badge-gray" style={{ marginBottom: 12 }}>{driver.nationality}</div>
                        <div style={{ display: 'flex', gap: 20 }}>
                          {[['Wins', driver.wins], ['Podiums', driver.podiums], ['Poles', driver.poles]].map(([k, v]) => (
                            <div key={k}>
                              <div style={{ fontSize: 20, fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--text-primary)' }}>{v ?? 0}</div>
                              <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{k}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <ChevronRight size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══ NEWS ══════════════════════════════════════════════════ */}
      {news.length > 0 && (
        <section style={{ padding: 'clamp(48px, 8vw, 96px) 0', background: 'var(--surface)', borderTop: '1px solid var(--border)' }}>
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 16 }}>
              <div>
                <div className="badge badge-teal" style={{ marginBottom: 12 }}>Inside Track</div>
                <h2 style={{ fontSize: 'clamp(1.8rem, 5vw, 4rem)' }}>Latest Intel</h2>
              </div>
              <Link to="/news" className="btn btn-ghost">All News <ChevronRight size={14} /></Link>
            </motion.div>

            <div className="news-layout">
              {/* Featured */}
              {news[0] && (
                <motion.div
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                  <Link to={`/news/${news[0]._id}`} className="card" style={{ display: 'block', overflow: 'hidden', height: '100%', borderRadius: 'var(--r-xl)', textDecoration: 'none' }}>
                    <div style={{ height: 300, overflow: 'hidden', position: 'relative', background: 'var(--surface-2)' }}>
                      {news[0].image
                        ? <img src={news[0].image} alt={news[0].title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s var(--ease)' }}
                            onMouseEnter={e => e.target.style.transform = 'scale(1.04)'}
                            onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
                        : <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, var(--surface-2), var(--surface-3))' }} />
                      }
                      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(13,17,23,0.95) 0%, transparent 60%)' }} />
                      <div style={{ position: 'absolute', bottom: 20, left: 20, right: 20 }}>
                        <div className="badge badge-teal" style={{ marginBottom: 10 }}>{news[0].category}</div>
                        <h3 style={{ fontSize: 'clamp(16px, 2.5vw, 22px)', color: '#fff', lineHeight: 1.25, letterSpacing: '-0.02em' }}>{news[0].title}</h3>
                      </div>
                    </div>
                    <div style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, flex: 1, marginRight: 16 }}>{news[0].excerpt?.substring(0, 100) || news[0].content?.substring(0, 100)}…</p>
                      <ArrowRight size={16} color="var(--teal)" style={{ flexShrink: 0 }} />
                    </div>
                  </Link>
                </motion.div>
              )}

              {/* Secondary */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {news.slice(1).map((item, i) => (
                  <motion.div
                    key={item._id}
                    initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
                    <Link to={`/news/${item._id}`} className="card" style={{ display: 'flex', gap: 14, padding: '14px', textDecoration: 'none', borderRadius: 'var(--r-lg)', alignItems: 'center' }}>
                      <div style={{ width: 72, height: 72, borderRadius: 'var(--r-md)', overflow: 'hidden', flexShrink: 0, background: 'var(--surface-2)' }}>
                        {item.image
                          ? <img src={item.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          : <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, var(--surface-3), var(--surface-2))' }} />
                        }
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div className="badge badge-teal" style={{ marginBottom: 6 }}>{item.category}</div>
                        <h4 style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.3, letterSpacing: '-0.01em', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>{item.title}</h4>
                      </div>
                      <ChevronRight size={14} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ═══ CTA ═══════════════════════════════════════════════════ */}
      <section style={{ padding: 'clamp(48px, 8vw, 96px) 0' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="cta-inner"
            style={{ position: 'relative', overflow: 'hidden', borderRadius: 'var(--r-xl)', textAlign: 'center', border: '1px solid var(--border)', background: 'var(--surface)' }}>
            <div style={{ position: 'absolute', top: '-30%', left: '50%', transform: 'translateX(-50%)', width: '60%', height: '200%', background: 'radial-gradient(ellipse, rgba(0,210,190,0.1) 0%, transparent 60%)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)', backgroundSize: '40px 40px', maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)' }} />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div className="badge badge-teal" style={{ marginBottom: 20, display: 'inline-flex' }}>Official 2024 Merchandise</div>
              <h2 style={{ fontSize: 'clamp(2rem, 6vw, 5rem)', marginBottom: 20 }}>
                Gear Up for <span style={{ background: 'linear-gradient(90deg, var(--teal), #00ffe4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Glory</span>
              </h2>
              <p style={{ fontSize: 'clamp(15px, 2vw, 18px)', color: 'var(--text-secondary)', marginBottom: 40, maxWidth: 480, margin: '0 auto 40px' }}>
                From race-day performance gear to collector's editions — represent the Silver Arrows.
              </p>
              <Link to="/store" className="btn btn-primary btn-lg">
                Browse Collection <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
