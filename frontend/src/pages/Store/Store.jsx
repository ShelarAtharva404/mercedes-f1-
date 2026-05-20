import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { productsAPI } from '../../services/api';
import { useCart } from '../../context/CartContext';
import { Search, ShoppingCart, Filter } from 'lucide-react';

const CATEGORIES = ['all', 'clothing', 'accessories', 'toys', 'collectibles', 'headwear', 'footwear'];

export default function Store() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const { addToCart, cartLoading } = useCart();

  const { data, isLoading } = useQuery({
    queryKey: ['products', category, search],
    queryFn: () => productsAPI.getAll({
      ...(category !== 'all' && { category }),
      ...(search && { search }),
      isActive: true,
    }),
  });
  const products = data?.data?.data || [];

  return (
    <div className="page">
      {/* Header */}
      <section style={{ padding: '5rem 0 3rem', background: 'linear-gradient(180deg, #0a1a18 0%, #000 100%)', textAlign: 'center' }}>
        <div className="container">
          <span className="badge badge-teal" style={{ marginBottom: '1rem' }}>Official Merchandise</span>
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', marginBottom: '1rem' }}>MERCEDES F1 STORE</h1>
          <p style={{ color: 'var(--gray-400)', maxWidth: 500, margin: '0 auto' }}>Gear up in the colours of the Silver Arrows.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Filters bar */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem', alignItems: 'center' }}>
            <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
              <Search size={16} style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} />
              <input
                type="text" placeholder="Search products…"
                value={search} onChange={e => setSearch(e.target.value)}
                style={{ paddingLeft: '2.5rem' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {CATEGORIES.map((cat) => (
                <button key={cat} onClick={() => setCategory(cat)}
                  className={category === cat ? 'btn btn-primary btn-sm' : 'btn btn-ghost btn-sm'}
                  style={{ textTransform: 'capitalize' }}>
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {isLoading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}><div className="spinner" /></div>
          ) : products.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--gray-400)', padding: '4rem' }}>
              No products found. {category !== 'all' && <button className="btn btn-ghost btn-sm" onClick={() => setCategory('all')}>Clear filter</button>}
            </div>
          ) : (
            <div className="grid-4">
              {products.map((product) => (
                <div key={product._id} className="card">
                  <Link to={`/store/${product._id}`} style={{ textDecoration: 'none', display: 'block' }}>
                    <div style={{ height: 220, background: 'var(--black-hover)', position: 'relative', overflow: 'hidden' }}>
                      {product.image ? (
                        <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
                          onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
                          onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
                      ) : (
                        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>🛍</div>
                      )}
                      {product.originalPrice && product.originalPrice > product.price && (
                        <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem' }}>
                          <span className="badge" style={{ background: '#ef4444', color: '#fff' }}>SALE</span>
                        </div>
                      )}
                      {product.stock === 0 && (
                        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <span style={{ color: 'var(--danger)', fontFamily: 'var(--font-display)', fontWeight: 700, letterSpacing: '0.1em' }}>SOLD OUT</span>
                        </div>
                      )}
                    </div>
                    <div style={{ padding: '1rem' }}>
                      <span className="badge badge-silver" style={{ marginBottom: '0.5rem' }}>{product.category}</span>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem', lineHeight: 1.3 }}>{product.name}</h3>
                      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--mercedes-teal)' }}>£{product.price.toFixed(2)}</span>
                        {product.originalPrice && product.originalPrice > product.price && (
                          <span style={{ color: 'var(--gray-400)', textDecoration: 'line-through', fontSize: '0.85rem' }}>£{product.originalPrice.toFixed(2)}</span>
                        )}
                      </div>
                    </div>
                  </Link>
                  <div style={{ padding: '0 1rem 1rem' }}>
                    <button
                      className="btn btn-primary"
                      style={{ width: '100%' }}
                      disabled={product.stock === 0 || cartLoading}
                      onClick={() => addToCart(product._id, 1)}>
                      <ShoppingCart size={16} />
                      {product.stock === 0 ? 'Sold Out' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
