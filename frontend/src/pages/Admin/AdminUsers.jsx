import React from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { usersAPI } from '../../services/api';
import AdminCrudPage from '../../components/admin/AdminCrudPage';

const INITIAL = { name: '', email: '', role: 'user' };

const COLUMNS = [
  { key: 'name', label: 'Name', style: { fontWeight: 600 } },
  { key: 'email', label: 'Email', style: { color: 'var(--gray-400)', fontSize: '0.85rem' } },
  { key: 'role', label: 'Role', render: (v) => <span className={`badge ${v === 'admin' ? 'badge-teal' : 'badge-silver'}`}>{v}</span> },
  { key: 'createdAt', label: 'Joined', render: (v) => v ? new Date(v).toLocaleDateString() : '—' },
];

const FIELDS = [
  { name: 'name', label: 'Full Name', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'role', label: 'Role', type: 'select', options: ['user', 'admin'] },
];

export default function AdminUsers() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['admin-all-users'], queryFn: () => usersAPI.getAll({ limit: 200 }) });
  const items = data?.data?.data || [];
  const invalidate = () => qc.invalidateQueries({ queryKey: ['admin-all-users'] });

  return (
    <AdminCrudPage
      title="Users" items={items} isLoading={isLoading} columns={COLUMNS} formFields={FIELDS} initialForm={INITIAL}
      onCreate={async () => { alert('Use the register endpoint to create users.'); }}
      onUpdate={async (id, f) => { await usersAPI.update(id, f); invalidate(); }}
      onDelete={async (id) => { await usersAPI.delete(id); invalidate(); }}
    />
  );
}
