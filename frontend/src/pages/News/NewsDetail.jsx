import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { newsAPI } from '../../services/api';
import { ArrowLeft, Calendar, Eye } from 'lucide-react';

export default function NewsDetail() {
  const { id } = useParams();
  const { data, isLoading } = useQuery({ queryKey: ['news', id], queryFn: () => newsAPI.getOne(id) });
  const article = data?.data?.data;

  if (isLoading) return <div style={{ display: 'flex', justifyContent: 'center', padding: '8rem' }}><div className="spinner" /></div>;
  if (!article) return <div style={{ textAlign: 'center', padding: '8rem', color: 'var(--gray-400)' }}>Article not found.</div>;

  return (
    <div className="page">
      <div className="container" style={{ padding: 'clamp(5rem, 8vw, 7rem) 1.5rem clamp(3rem, 5vw, 5rem)', maxWidth: 860 }}>
        <Link to="/news" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gray-400)', marginBottom: '2rem', fontSize: '0.85rem' }}>
          <ArrowLeft size={16} /> Back to News
        </Link>

        {article.image && (
          <div style={{ height: 400, borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: '2rem', border: '1px solid var(--black-border)' }}>
            <img src={article.image} alt={article.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        )}

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap' }}>
          <span className="badge badge-teal">{article.category}</span>
          <span style={{ color: 'var(--gray-400)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <Calendar size={13} />{new Date(article.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
          </span>
          <span style={{ color: 'var(--gray-400)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <Eye size={13} />{article.views || 0} views
          </span>
        </div>

        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 3rem)', marginBottom: '2rem', lineHeight: 1.15 }}>{article.title}</h1>

        <div style={{ color: 'var(--gray-400)', lineHeight: 1.9, fontSize: '1rem', whiteSpace: 'pre-wrap' }}>
          {article.content}
        </div>

        {article.tags?.length > 0 && (
          <div style={{ marginTop: '2rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {article.tags.map((t) => <span key={t} className="badge badge-silver">{t}</span>)}
          </div>
        )}
      </div>
    </div>
  );
}
