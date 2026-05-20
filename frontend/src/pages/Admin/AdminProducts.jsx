import React from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { productsAPI } from '../../services/api';
import AdminCrudPage from '../../components/admin/AdminCrudPage';

const INITIAL = { name: '', category: 'clothing', price: '', originalPrice: '', stock: '', image: '', description: '', sizes: '', colors: '', tags: '', featured: false, isActive: true };

const COLUMNS = [
  { key: 'image', label: 'Image', render: (v) => v ? <img src={v} alt="" style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: 4 }} /> : '—' },
  { key: 'name', label: 'Name', style: { fontWeight: 600 } },
  { key: 'category', label: 'Category', render: (v) => <span className="badge badge-silver">{v}</span> },
  { key: 'price', label: 'Price', render: (v) => `£${parseFloat(v).toFixed(2)}` },
  { key: 'stock', label: 'Stock', render: (v) => <span style={{ color: v === 0 ? 'var(--danger)' : v < 5 ? '#f59e0b' : 'var(--success)' }}>{v}</span> },
];

const FIELDS = [
  { name: 'name', label: 'Product Name', required: true, fullWidth: true },
  { name: 'category', label: 'Category', type: 'select', required: true, options: ['clothing', 'accessories', 'toys', 'collectibles', 'headwear', 'footwear'] },
  { name: 'price', label: 'Price (£)', type: 'number', required: true, min: 0, step: 0.01 },
  { name: 'originalPrice', label: 'Original Price (£)', type: 'number', min: 0, step: 0.01 },
  { name: 'stock', label: 'Stock Qty', type: 'number', required: true, min: 0 },
  { name: 'image', label: 'Image URL', type: 'url', fullWidth: true },
  { name: 'sizes', label: 'Sizes (comma-separated)', placeholder: 'XS,S,M,L,XL', fullWidth: true },
  { name: 'colors', label: 'Colours (comma-separated)', placeholder: 'Black,Silver,Teal' },
  { name: 'tags', label: 'Tags (comma-separated)', placeholder: 'mercedes,f1,racing' },
  { name: 'description', label: 'Description', type: 'textarea', required: true, fullWidth: true },
  { name: 'featured', type: 'checkbox', label: '', checkLabel: 'Featured Product' },
  { name: 'isActive', type: 'checkbox', label: '', checkLabel: 'Active (visible in store)' },
];

const parseArrayField = (v) => (typeof v === 'string' ? v.split(',').map(s => s.trim()).filter(Boolean) : v);

export default function AdminProducts() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['admin-all-products'], queryFn: () => productsAPI.getAll({ limit: 100 }) });
  const items = data?.data?.data || [];

  const invalidate = () => qc.invalidateQueries({ queryKey: ['admin-all-products'] });
  const prepare = (form) => ({ ...form, sizes: parseArrayField(form.sizes), colors: parseArrayField(form.colors), tags: parseArrayField(form.tags) });

  return (
    <AdminCrudPage
      title="Products" items={items} isLoading={isLoading} columns={COLUMNS} formFields={FIELDS} initialForm={INITIAL}
      onCreate={async (f) => { await productsAPI.create(prepare(f)); invalidate(); }}
      onUpdate={async (id, f) => { await productsAPI.update(id, prepare(f)); invalidate(); }}
      onDelete={async (id) => { await productsAPI.delete(id); invalidate(); }}
    />
  );
}
