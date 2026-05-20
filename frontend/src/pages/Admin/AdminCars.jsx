import React from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { carsAPI } from '../../services/api';
import AdminCrudPage from '../../components/admin/AdminCrudPage';

const INITIAL = { name: '', model: '', year: new Date().getFullYear(), chassis: '', engine: '', horsepower: '', weight: '', topSpeed: '', acceleration: '', downforce: '', tires: 'Pirelli', image: '', description: '', championships: 0, wins: 0 };

const COLUMNS = [
  { key: 'image', label: '', render: (v) => v ? <img src={v} alt="" style={{ width: 64, height: 36, objectFit: 'cover', borderRadius: 4 }} /> : <div style={{ width: 64, height: 36, background: 'var(--black-hover)', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>🏎</div> },
  { key: 'name', label: 'Car', style: { fontWeight: 700 } },
  { key: 'year', label: 'Year', render: (v) => <span className="badge badge-teal">{v}</span> },
  { key: 'engine', label: 'Engine' },
  { key: 'horsepower', label: 'Power', render: (v) => v ? `${v} hp` : '—' },
  { key: 'championships', label: 'WCC', render: (v) => <span style={{ color: 'var(--mercedes-teal)', fontWeight: 700 }}>{v ?? 0}</span> },
];

const FIELDS = [
  { name: 'name', label: 'Car Name', required: true },
  { name: 'model', label: 'Model', required: true },
  { name: 'year', label: 'Year', type: 'number', required: true, min: 2010 },
  { name: 'chassis', label: 'Chassis' },
  { name: 'engine', label: 'Engine', required: true },
  { name: 'horsepower', label: 'Horsepower', type: 'number' },
  { name: 'weight', label: 'Weight (kg)', type: 'number' },
  { name: 'topSpeed', label: 'Top Speed (km/h)', type: 'number' },
  { name: 'acceleration', label: '0-100 km/h' },
  { name: 'downforce', label: 'Downforce' },
  { name: 'tires', label: 'Tires' },
  { name: 'championships', label: 'Championships', type: 'number', min: 0 },
  { name: 'wins', label: 'Race Wins', type: 'number', min: 0 },
  { name: 'image', label: 'Image URL', type: 'url', fullWidth: true },
  { name: 'description', label: 'Description', type: 'textarea', fullWidth: true },
];

export default function AdminCars() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['admin-all-cars'], queryFn: () => carsAPI.getAll({ limit: 100 }) });
  const items = data?.data?.data || [];
  const invalidate = () => qc.invalidateQueries({ queryKey: ['admin-all-cars'] });

  return (
    <AdminCrudPage
      title="Cars" items={items} isLoading={isLoading} columns={COLUMNS} formFields={FIELDS} initialForm={INITIAL}
      onCreate={async (f) => { await carsAPI.create(f); invalidate(); }}
      onUpdate={async (id, f) => { await carsAPI.update(id, f); invalidate(); }}
      onDelete={async (id) => { await carsAPI.delete(id); invalidate(); }}
    />
  );
}
