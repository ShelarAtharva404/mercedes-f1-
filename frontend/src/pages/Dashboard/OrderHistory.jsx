import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { ordersAPI } from '../../services/api';
import { Package } from 'lucide-react';

const STATUS_COLORS = { processing: '#f59e0b', confirmed: '#3b82f6', shipped: '#8b5cf6', delivered: '#22c55e', cancelled: '#ef4444' };

export default function OrderHistory() {
  const { data, isLoading } = useQuery({ queryKey: ['my-orders'], queryFn: () => ordersAPI.getMyOrders() });
  const orders = data?.data?.data || [];

  return (
    <div className="page">
      <div className="container" style={{ padding: 'clamp(5rem, 8vw, 7rem) 1.5rem clamp(3rem, 5vw, 5rem)' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', marginBottom: '2rem' }}>MY ORDERS</h1>

        {isLoading ? (
          <div style={{ display: 'flex', justifyContent: 'center' }}><div className="spinner" /></div>
        ) : orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--gray-400)' }}>
            <Package size={48} style={{ margin: '0 auto 1rem', opacity: 0.3 }} />
            <p>No orders yet. <a href="/store" style={{ color: 'var(--mercedes-teal)' }}>Start shopping!</a></p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {orders.map((order) => (
              <div key={order._id} style={{ background: 'var(--black-card)', border: '1px solid var(--black-border)', borderRadius: 'var(--radius-lg)', padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--gray-400)', marginBottom: '0.25rem' }}>Order ID</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', color: 'var(--mercedes-teal)' }}>{order._id}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ background: `${STATUS_COLORS[order.status]}22`, color: STATUS_COLORS[order.status], border: `1px solid ${STATUS_COLORS[order.status]}44`, borderRadius: 20, padding: '0.2rem 0.75rem', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      {order.status}
                    </span>
                    <div style={{ fontSize: '0.75rem', color: 'var(--gray-400)', marginTop: '0.25rem' }}>{new Date(order.createdAt).toLocaleDateString()}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                  {order.items.slice(0, 3).map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--black-hover)', borderRadius: 'var(--radius)', padding: '0.4rem 0.75rem', fontSize: '0.8rem' }}>
                      <span>{item.name}</span>
                      <span style={{ color: 'var(--gray-400)' }}>×{item.quantity}</span>
                    </div>
                  ))}
                  {order.items.length > 3 && <span style={{ color: 'var(--gray-400)', fontSize: '0.8rem', padding: '0.4rem' }}>+{order.items.length - 3} more</span>}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--black-border)', paddingTop: '1rem' }}>
                  <span style={{ color: 'var(--gray-400)', fontSize: '0.85rem' }}>Ship to: {order.shippingAddress?.city}, {order.shippingAddress?.country}</span>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--mercedes-teal)' }}>£{order.totalAmount?.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
