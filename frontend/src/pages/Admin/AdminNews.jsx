import React from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { newsAPI } from '../../services/api';
import AdminCrudPage from '../../components/admin/AdminCrudPage';

const INITIAL = { title: '', content: '', excerpt: '', image: '', category: 'general', tags: '', published: true, featured: false };

const COLUMNS = [
  { key: 'image', label: '', render: (v) => v ? <img src={v} alt="" style={{ width: 60, height: 36, objectFit: 'cover', borderRadius: 4 }} /> : '—' },
  { key: 'title', label: 'Title', style: { fontWeight: 600, maxWidth: 300 } },
  { key: 'category', label: 'Category', render: (v) => <span className="badge badge-teal">{v}</span> },
  { key: 'published', label: 'Published', render: (v) => <span style={{ color: v ? 'var(--success)' : 'var(--danger)', fontWeight: 600, fontSize: '0.8rem' }}>{v ? 'Yes' : 'No'}</span> },
  { key: 'views', label: 'Views' },
  { key: 'createdAt', label: 'Date', render: (v) => v ? new Date(v).toLocaleDateString() : '—' },
];

const FIELDS = [
  { name: 'title', label: 'Title', required: true, fullWidth: true },
  { name: 'category', label: 'Category', type: 'select', options: ['race', 'team', 'technical', 'driver', 'general'] },
  { name: 'image', label: 'Cover Image URL', type: 'url' },
  { name: 'excerpt', label: 'Excerpt (short summary)', fullWidth: true },
  { name: 'content', label: 'Full Content', type: 'textarea', required: true, fullWidth: true, rows: 8 },
  { name: 'tags', label: 'Tags (comma-separated)', placeholder: 'f1,mercedes,race' },
  { name: 'published', type: 'checkbox', label: '', checkLabel: 'Published (visible to public)' },
  { name: 'featured', type: 'checkbox', label: '', checkLabel: 'Featured Article' },
];

export default function AdminNews() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['admin-all-news'], queryFn: () => newsAPI.getAll({ limit: 200 }) });
  const items = data?.data?.data || [];
  const invalidate = () => qc.invalidateQueries({ queryKey: ['admin-all-news'] });
  const prepare = (f) => ({ ...f, tags: typeof f.tags === 'string' ? f.tags.split(',').map(s => s.trim()).filter(Boolean) : f.tags });

  return (
    <AdminCrudPage
      title="News" items={items} isLoading={isLoading} columns={COLUMNS} formFields={FIELDS} initialForm={INITIAL}
      onCreate={async (f) => { await newsAPI.create(prepare(f)); invalidate(); }}
      onUpdate={async (id, f) => { await newsAPI.update(id, prepare(f)); invalidate(); }}
      onDelete={async (id) => { await newsAPI.delete(id); invalidate(); }}
    />
  );
}
