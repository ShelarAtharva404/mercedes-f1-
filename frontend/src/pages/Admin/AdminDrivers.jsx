import React from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { driversAPI } from '../../services/api';
import AdminCrudPage from '../../components/admin/AdminCrudPage';

const INITIAL = { name: '', number: '', nationality: '', age: '', championships: 0, wins: 0, podiums: 0, poles: 0, fastestLaps: 0, careerPoints: 0, image: '', description: '', status: 'current', team: 'Mercedes-AMG Petronas F1 Team' };

const COLUMNS = [
  { key: 'image', label: '', render: (v, item) => v ? <img src={v} alt="" style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: '50%', border: '2px solid var(--mercedes-teal)' }} /> : <div style={{ width: 44, height: 44, background: 'var(--mercedes-teal)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#000' }}>{item.name?.charAt(0)}</div> },
  { key: 'name', label: 'Name', style: { fontWeight: 700 } },
  { key: 'number', label: '#', render: (v) => v ? `#${v}` : '—' },
  { key: 'nationality', label: 'Nationality' },
  { key: 'championships', label: 'WDC', render: (v) => <span style={{ color: 'var(--mercedes-teal)', fontWeight: 700 }}>{v ?? 0}</span> },
  { key: 'wins', label: 'Wins' },
  { key: 'status', label: 'Status', render: (v) => <span className={`badge ${v === 'current' ? 'badge-teal' : 'badge-silver'}`}>{v}</span> },
];

const FIELDS = [
  { name: 'name', label: 'Full Name', required: true },
  { name: 'number', label: 'Car Number', type: 'number' },
  { name: 'nationality', label: 'Nationality', required: true },
  { name: 'age', label: 'Age', type: 'number', min: 16, max: 60 },
  { name: 'status', label: 'Status', type: 'select', options: ['current', 'past'] },
  { name: 'team', label: 'Team' },
  { name: 'championships', label: 'Championships', type: 'number', min: 0 },
  { name: 'wins', label: 'Wins', type: 'number', min: 0 },
  { name: 'podiums', label: 'Podiums', type: 'number', min: 0 },
  { name: 'poles', label: 'Pole Positions', type: 'number', min: 0 },
  { name: 'fastestLaps', label: 'Fastest Laps', type: 'number', min: 0 },
  { name: 'careerPoints', label: 'Career Points', type: 'number', min: 0 },
  { name: 'image', label: 'Image URL', type: 'url', fullWidth: true },
  { name: 'description', label: 'Bio', type: 'textarea', fullWidth: true },
];

export default function AdminDrivers() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['admin-all-drivers'], queryFn: () => driversAPI.getAll({ limit: 100 }) });
  const items = data?.data?.data || [];
  const invalidate = () => qc.invalidateQueries({ queryKey: ['admin-all-drivers'] });

  return (
    <AdminCrudPage
      title="Drivers" items={items} isLoading={isLoading} columns={COLUMNS} formFields={FIELDS} initialForm={INITIAL}
      onCreate={async (f) => { await driversAPI.create(f); invalidate(); }}
      onUpdate={async (id, f) => { await driversAPI.update(id, f); invalidate(); }}
      onDelete={async (id) => { await driversAPI.delete(id); invalidate(); }}
    />
  );
}
