import React, { useState } from 'react';
import { Plus, Pencil, Trash2, X, Save } from 'lucide-react';
import toast from 'react-hot-toast';

/**
 * Generic admin CRUD page.
 * Props:
 *   title, items, isLoading, columns, formFields,
 *   onCreate(data), onUpdate(id, data), onDelete(id)
 *   initialForm
 */
export default function AdminCrudPage({ title, items = [], isLoading, columns, formFields, onCreate, onUpdate, onDelete, initialForm = {} }) {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);

  const openCreate = () => { setForm(initialForm); setEditing(null); setShowForm(true); };
  const openEdit = (item) => {
    const f = {};
    Object.keys(initialForm).forEach((k) => { f[k] = item[k] ?? initialForm[k]; });
    setForm(f); setEditing(item); setShowForm(true);
  };
  const closeForm = () => { setShowForm(false); setEditing(null); setForm(initialForm); };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        await onUpdate(editing._id, form);
        toast.success('Updated successfully!');
      } else {
        await onCreate(form);
        toast.success('Created successfully!');
      }
      closeForm();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    try {
      await onDelete(id);
      toast.success('Deleted successfully!');
    } catch (err) {
      toast.error('Delete failed');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem' }}>{title.toUpperCase()}</h1>
        <button className="btn btn-primary" onClick={openCreate}><Plus size={16} />Add New</button>
      </div>

      {/* Table */}
      <div style={{ background: 'var(--black-card)', border: '1px solid var(--black-border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
        <div className="table-wrapper">
          {isLoading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}><div className="spinner" /></div>
          ) : (
            <table>
              <thead>
                <tr>{columns.map((c) => <th key={c.key}>{c.label}</th>)}<th style={{ textAlign: 'right' }}>Actions</th></tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr><td colSpan={columns.length + 1} style={{ textAlign: 'center', color: 'var(--gray-400)', padding: '3rem' }}>No items found</td></tr>
                ) : items.map((item) => (
                  <tr key={item._id}>
                    {columns.map((col) => (
                      <td key={col.key} style={col.style}>
                        {col.render ? col.render(item[col.key], item) : (item[col.key] ?? '—')}
                      </td>
                    ))}
                    <td>
                      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                        <button onClick={() => openEdit(item)} className="btn btn-ghost btn-sm" style={{ padding: '0.4rem' }}><Pencil size={14} /></button>
                        <button onClick={() => handleDelete(item._id)} className="btn btn-danger btn-sm" style={{ padding: '0.4rem' }}><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Modal form */}
      {showForm && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', backdropFilter: 'blur(4px)' }}>
          <div style={{ background: 'var(--black-card)', border: '1px solid var(--black-border)', borderRadius: 'var(--radius-lg)', width: '100%', maxWidth: 600, maxHeight: '90vh', overflow: 'auto' }}>
            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--black-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>{editing ? `Edit ${title}` : `New ${title}`}</h2>
              <button onClick={closeForm} style={{ background: 'none', border: 'none', color: 'var(--gray-400)', cursor: 'pointer' }}><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} style={{ padding: '1.5rem', display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(2, 1fr)' }}>
              {formFields.map((field) => (
                <div key={field.name} className="form-group" style={{ gridColumn: field.fullWidth ? '1 / -1' : 'auto', marginBottom: 0 }}>
                  <label>{field.label}{field.required && ' *'}</label>
                  {field.type === 'textarea' ? (
                    <textarea name={field.name} value={form[field.name] ?? ''} onChange={handleChange} required={field.required} rows={field.rows || 3} placeholder={field.placeholder} />
                  ) : field.type === 'select' ? (
                    <select name={field.name} value={form[field.name] ?? ''} onChange={handleChange} required={field.required}>
                      <option value="">Select…</option>
                      {field.options.map((o) => <option key={o.value || o} value={o.value || o}>{o.label || o}</option>)}
                    </select>
                  ) : field.type === 'checkbox' ? (
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                      <input type="checkbox" name={field.name} checked={!!form[field.name]} onChange={handleChange} style={{ width: 'auto' }} />
                      <span style={{ color: 'var(--gray-400)', textTransform: 'none', fontSize: '0.9rem' }}>{field.checkLabel}</span>
                    </label>
                  ) : (
                    <input type={field.type || 'text'} name={field.name} value={form[field.name] ?? ''} onChange={handleChange} required={field.required} placeholder={field.placeholder} min={field.min} max={field.max} step={field.step} />
                  )}
                </div>
              ))}
              <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                <button type="button" onClick={closeForm} className="btn btn-ghost">Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={saving}><Save size={15} />{saving ? 'Saving…' : 'Save'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
