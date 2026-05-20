import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { ordersAPI } from '../../services/api';
import toast from 'react-hot-toast';

const STATUS_COLORS = { processing: '#f59e0b', confirmed: '#3b82f6', shipped: '#8b5cf6', delivered: '#22c55e', cancelled: '#ef4444' };
const STATUSES = ['processing', 'confirmed', 'shipped', 'delivered', 'cancelled'];

export default function AdminOrders() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ['admin-all-orders'], queryFn: () => ordersAPI.getAll({ limit: 200 }) });
  const orders = data?.data?.data || [];

  const updateStatus = async (id, status) => {
    try {
      await ordersAPI.updateStatus(id, { status });
      qc.invalidateQueries({ queryKey: ['admin-all-orders'] });
      toast.success('Order status updated');
    } catch { toast.error('Update failed'); }
  };

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '1.5rem' }}>ORDERS</h1>
      <div style={{ background: 'var(--black-card)', border: '1px solid var(--black-border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
        <div className="table-wrapper">
          {isLoading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}><div className="spinner" /></div>
          ) : (
            <table>
              <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead>
              <tbody>
                {orders.length === 0 ? (
                  <tr><td colSpan={7} style={{ textAlign: 'center', color: 'var(--gray-400)', padding: '3rem' }}>No orders yet</td></tr>
                ) : orders.map((order) => (
                  <tr key={order._id}>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--mercedes-teal)' }}>{order._id?.slice(-10)}</td>
                    <td>
                      <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{order.userId?.name || 'N/A'}</div>
                      <div style={{ color: 'var(--gray-400)', fontSize: '0.75rem' }}>{order.userId?.email}</div>
                    </td>
                    <td style={{ color: 'var(--gray-400)', fontSize: '0.85rem' }}>{order.items?.length} item(s)</td>
                    <td style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}>£{order.totalAmount?.toFixed(2)}</td>
                    <td>
                      <select
                        value={order.status}
                        onChange={(e) => updateStatus(order._id, e.target.value)}
                        style={{ padding: '0.3rem 0.6rem', borderRadius: 20, border: `1px solid ${STATUS_COLORS[order.status]}44`, background: `${STATUS_COLORS[order.status]}15`, color: STATUS_COLORS[order.status], fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', width: 'auto' }}>
                        {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                    <td style={{ color: 'var(--gray-400)', fontSize: '0.8rem' }}>{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td style={{ color: 'var(--gray-400)', fontSize: '0.8rem' }}>
                      <div style={{ fontSize: '0.75rem' }}>
                        <div>{order.shippingAddress?.city}</div>
                        <div>{order.shippingAddress?.country}</div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
