import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { usersAPI, productsAPI, ordersAPI, driversAPI, newsAPI } from '../../services/api';
import { Users, ShoppingBag, Package, User, Newspaper, ArrowRight, TrendingUp, ChevronRight, Activity } from 'lucide-react';

const STATUS_MAP = {
  processing: { label: 'Processing', class: 'badge-yellow' },
  confirmed:  { label: 'Confirmed',  class: 'badge-blue' },
  shipped:    { label: 'Shipped',    class: 'badge-purple' },
  delivered:  { label: 'Delivered',  class: 'badge-green' },
  cancelled:  { label: 'Cancelled',  class: 'badge-red' },
};

function StatCard({ label, value, icon: Icon, to, color, delta }) {
  return (
    <Link to={to} style={{ textDecoration: 'none', display: 'block' }}>
      <div className="card" style={{ padding: 24, cursor: 'pointer', borderRadius: 'var(--r-lg)' }}
        onMouseEnter={e => e.currentTarget.style.borderColor = color + '40'}
        onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
          <div style={{ width: 38, height: 38, borderRadius: 'var(--r-md)', background: color + '15', border: `1px solid ${color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon size={17} style={{ color }} />
          </div>
          <span style={{ fontSize: 11, color: 'var(--success)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 3 }}>
            <TrendingUp size={11} /> Active
          </span>
        </div>
        <div style={{ fontSize: 32, fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 6 }}>
          {value ?? <div className="skeleton" style={{ width: 60, height: 32 }} />}
        </div>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 500 }}>{label}</div>
        <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--text-muted)' }}>
          View all <ChevronRight size={12} />
        </div>
      </div>
    </Link>
  );
}

export default function AdminDashboard() {
  const { data: users }    = useQuery({ queryKey: ['admin-users'],    queryFn: () => usersAPI.getAll({ limit: 1 }) });
  const { data: products } = useQuery({ queryKey: ['admin-products'], queryFn: () => productsAPI.getAll({ limit: 1 }) });
  const { data: orders }   = useQuery({ queryKey: ['admin-orders'],   queryFn: () => ordersAPI.getAll({ limit: 8 }) });
  const { data: drivers }  = useQuery({ queryKey: ['admin-drivers'],  queryFn: () => driversAPI.getAll({ limit: 1 }) });
  const { data: news }     = useQuery({ queryKey: ['admin-news'],     queryFn: () => newsAPI.getAll({ limit: 1 }) });

  const recentOrders = orders?.data?.data || [];

  return (
    <div>
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <Activity size={16} color="var(--teal)" />
          <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--teal)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Live Overview</span>
        </div>
        <h1 style={{ fontSize: 32, marginBottom: 4 }}>Dashboard</h1>
        <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>Mercedes-AMG F1 Admin Control Panel</p>
      </motion.div>

      {/* Stat cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="admin-stats-grid" style={{ marginBottom: 32 }}>
        <StatCard label="Total Users"    value={users?.data?.total}    icon={Users}     to="/admin/users"    color="var(--teal)" />
        <StatCard label="Products"       value={products?.data?.total} icon={ShoppingBag} to="/admin/products" color="#bc8cfd" />
        <StatCard label="Total Orders"   value={orders?.data?.total}   icon={Package}   to="/admin/orders"   color="#e3b341" />
        <StatCard label="Drivers"        value={drivers?.data?.total}  icon={User}      to="/admin/drivers"  color="#58a6ff" />
        <StatCard label="News Articles"  value={news?.data?.total}     icon={Newspaper} to="/admin/news"     color="#f85149" />
      </motion.div>

      {/* Recent Orders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}>
        <div className="card" style={{ borderRadius: 'var(--r-lg)', overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 2 }}>Recent Orders</h3>
              <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>Latest {recentOrders.length} transactions</p>
            </div>
            <Link to="/admin/orders" className="btn btn-ghost btn-sm">View All <ArrowRight size={13} /></Link>
          </div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.length === 0 ? (
                  <tr>
                    <td colSpan={6} style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                      <Package size={32} style={{ margin: '0 auto 12px', opacity: 0.3, display: 'block' }} />
                      No orders yet
                    </td>
                  </tr>
                ) : recentOrders.map((order, i) => {
                  const s = STATUS_MAP[order.status] || { label: order.status, class: 'badge-gray' };
                  return (
                    <tr key={order._id}>
                      <td>
                        <span className="mono" style={{ fontSize: 12, color: 'var(--teal)' }}>#{order._id?.slice(-8).toUpperCase()}</span>
                      </td>
                      <td>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>{order.userId?.name || 'N/A'}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{order.userId?.email}</div>
                      </td>
                      <td style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{order.items?.length} item{order.items?.length !== 1 ? 's' : ''}</td>
                      <td style={{ fontWeight: 700, fontFamily: 'var(--font-display)', fontSize: 15, letterSpacing: '-0.01em' }}>£{order.totalAmount?.toFixed(2)}</td>
                      <td><span className={`badge ${s.class}`}>{s.label}</span></td>
                      <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{new Date(order.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: '2-digit' })}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
