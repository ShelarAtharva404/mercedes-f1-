import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { newsAPI } from '../../services/api';
import { ArrowRight, Search } from 'lucide-react';

const CATEGORIES = ['all', 'race', 'team', 'technical', 'driver', 'general'];

export default function News() {
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['news', category, search],
    queryFn: () => newsAPI.getAll({ ...(category !== 'all' && { category }), ...(search && { search }), published: true }),
  });
  const news = data?.data?.data || [];

  return (
    <div className="page">
      <section style={{ padding: 'clamp(3rem, 6vw, 5rem) 0 2.5rem', background: 'linear-gradient(180deg, #0a1a18 0%, #000 100%)', textAlign: 'center' }}>
        <div className="container">
          <span className="badge badge-teal" style={{ marginBottom: '1rem' }}>Latest Updates</span>
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', marginBottom: '1rem' }}>TEAM NEWS</h1>
          <p style={{ color: 'var(--gray-400)', maxWidth: 500, margin: '0 auto' }}>The latest from the Silver Arrow garage.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem', alignItems: 'center' }}>
            <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
              <Search size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} />
              <input type="text" placeholder="Search news…" value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: '2.5rem' }} />
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {CATEGORIES.map((c) => (
                <button key={c} onClick={() => setCategory(c)} className={category === c ? 'btn btn-primary btn-sm' : 'btn btn-ghost btn-sm'} style={{ textTransform: 'capitalize' }}>{c}</button>
              ))}
            </div>
          </div>

          {isLoading ? (
            <div style={{ display: 'flex', justifyContent: 'center' }}><div className="spinner" /></div>
          ) : news.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--gray-400)', padding: '4rem' }}>No news articles found.</div>
          ) : (
            <div className="grid-3">
              {news.map((article) => (
                <Link key={article._id} to={`/news/${article._id}`} className="card" style={{ textDecoration: 'none', display: 'block' }}>
                  <div style={{ height: 200, background: 'var(--black-hover)', overflow: 'hidden' }}>
                    {article.image ? (
                      <img src={article.image} alt={article.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
                        onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
                        onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
                    ) : (
                      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>📰</div>
                    )}
                  </div>
                  <div style={{ padding: '1.25rem' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem', alignItems: 'center' }}>
                      <span className="badge badge-teal">{article.category}</span>
                      <span style={{ color: 'var(--gray-400)', fontSize: '0.75rem' }}>{new Date(article.createdAt).toLocaleDateString()}</span>
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.5rem', lineHeight: 1.3 }}>{article.title}</h3>
                    <p style={{ color: 'var(--gray-400)', fontSize: '0.83rem', lineHeight: 1.6, marginBottom: '1rem' }}>
                      {article.excerpt || article.content?.substring(0, 100)}…
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--mercedes-teal)', fontSize: '0.8rem', fontWeight: 600 }}>
                      Read More <ArrowRight size={13} />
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
