import React from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { raceCalendarAPI } from '../../services/api';
import AdminCrudPage from '../../components/admin/AdminCrudPage';

const INITIAL = { raceName: '', grandPrix: '', circuit: '', location: '', country: '', date: '', round: '', season: new Date().getFullYear(), status: 'upcoming', laps: '', circuitLength: '', image: '' };

const COLUMNS = [
  { key: 'round', label: 'Rnd', render: (v) => <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>{String(v || '?').padStart(2, '0')}</span> },
  { key: 'raceName', label: 'Race', style: { fontWeight: 600 } },
  { key: 'location', label: 'Location' },
  { key: 'country', label: 'Country' },
  { key: 'date', label: 'Date', render: (v) => v ? new Date(v).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '—' },
  { key: 'status', label: 'Status', render: (v) => {
    const c = v === 'upcoming' ? 'var(--mercedes-teal)' : v === 'ongoing' ? '#f59e0b' : 'var(--gray-400)';
    return <span style={{ color: c, fontWeight: 600, textTransform: 'capitalize', fontSize: '0.8rem' }}>{v}</span>;
  }},
  { key: 'season', label: 'Season' },
];

const FIELDS = [
  { name: 'raceName', label: 'Race Name', required: true },
  { name: 'grandPrix', label: 'Grand Prix', required: true },
  { name: 'circuit', label: 'Circuit Name', required: true },
  { name: 'location', label: 'City / Location', required: true },
  { name: 'country', label: 'Country', required: true },
  { name: 'date', label: 'Race Date', type: 'date', required: true },
  { name: 'round', label: 'Round #', type: 'number', min: 1 },
  { name: 'season', label: 'Season Year', type: 'number', required: true },
  { name: 'status', label: 'Status', type: 'select', options: ['upcoming', 'ongoing', 'completed'] },
  { name: 'laps', label: 'Number of Laps', type: 'number' },
  { name: 'circuitLength', label: 'Circuit Length', placeholder: '5.303 km' },
  { name: 'image', label: 'Image URL', type: 'url', fullWidth: true },
];

export default function AdminCalendar() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['admin-all-calendar'], queryFn: () => raceCalendarAPI.getAll({ limit: 200, sort: 'date' }) });
  const items = data?.data?.data || [];
  const invalidate = () => qc.invalidateQueries({ queryKey: ['admin-all-calendar'] });

  return (
    <AdminCrudPage
      title="Calendar" items={items} isLoading={isLoading} columns={COLUMNS} formFields={FIELDS} initialForm={INITIAL}
      onCreate={async (f) => { await raceCalendarAPI.create(f); invalidate(); }}
      onUpdate={async (id, f) => { await raceCalendarAPI.update(id, f); invalidate(); }}
      onDelete={async (id) => { await raceCalendarAPI.delete(id); invalidate(); }}
    />
  );
}
