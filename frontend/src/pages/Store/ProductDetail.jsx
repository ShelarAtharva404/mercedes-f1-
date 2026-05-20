import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { productsAPI } from '../../services/api';
import { useCart } from '../../context/CartContext';
import { ArrowLeft, ShoppingCart, Star, Package, Truck } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart, cartLoading } = useCart();
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [qty, setQty] = useState(1);

  const { data, isLoading } = useQuery({ queryKey: ['product', id], queryFn: () => productsAPI.getOne(id) });
  const product = data?.data?.data;

  if (isLoading) return <div style={{ display: 'flex', justifyContent: 'center', padding: '8rem' }}><div className="spinner" /></div>;
  if (!product) return <div style={{ textAlign: 'center', padding: '8rem', color: 'var(--gray-400)' }}>Product not found.</div>;

  const handleAddToCart = () => {
    addToCart(product._id, qty, selectedSize, selectedColor);
  };

  return (
    <div className="page">
      <div className="container" style={{ padding: 'clamp(5rem, 8vw, 7rem) 1.5rem clamp(3rem, 5vw, 5rem)' }}>
        <Link to="/store" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--gray-400)', marginBottom: '2rem', fontSize: '0.85rem' }}>
          <ArrowLeft size={16} /> Back to Store
        </Link>

        <div className="grid-2" style={{ gap: '3rem', alignItems: 'flex-start' }}>
          {/* Image */}
          <div style={{ position: 'sticky', top: '5rem' }}>
            <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', background: 'var(--black-card)', border: '1px solid var(--black-border)', aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {product.image ? (
                <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <div style={{ fontSize: '6rem' }}>🛍</div>
              )}
            </div>
          </div>

          {/* Info */}
          <div>
            <span className="badge badge-silver" style={{ marginBottom: '0.75rem' }}>{product.category}</span>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 4vw, 3rem)', marginBottom: '0.75rem' }}>{product.name}</h1>

            {/* Price */}
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'baseline', marginBottom: '1.5rem' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '2rem', color: 'var(--mercedes-teal)' }}>£{product.price.toFixed(2)}</span>
              {product.originalPrice > product.price && (
                <span style={{ color: 'var(--gray-400)', textDecoration: 'line-through', fontSize: '1.1rem' }}>£{product.originalPrice.toFixed(2)}</span>
              )}
            </div>

            {/* Stock */}
            <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Package size={16} style={{ color: product.stock > 0 ? 'var(--success)' : 'var(--danger)' }} />
              <span style={{ color: product.stock > 0 ? 'var(--success)' : 'var(--danger)', fontSize: '0.85rem', fontWeight: 600 }}>
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
              </span>
            </div>

            <hr className="divider" />

            {/* Size selector */}
            {product.sizes?.length > 0 && (
              <div className="form-group">
                <label>Size</label>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {product.sizes.map((s) => (
                    <button key={s} onClick={() => setSelectedSize(s)}
                      style={{
                        padding: '0.5rem 1rem', border: `1px solid ${selectedSize === s ? 'var(--mercedes-teal)' : 'var(--black-border)'}`,
                        borderRadius: 'var(--radius)', background: selectedSize === s ? 'rgba(0,210,190,0.1)' : 'transparent',
                        color: selectedSize === s ? 'var(--mercedes-teal)' : 'var(--white)',
                        cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.85rem',
                        transition: 'all 0.2s',
                      }}>{s}</button>
                  ))}
                </div>
              </div>
            )}

            {/* Color selector */}
            {product.colors?.length > 0 && (
              <div className="form-group">
                <label>Colour: <span style={{ color: 'var(--white)' }}>{selectedColor || 'Select'}</span></label>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {product.colors.map((c) => (
                    <button key={c} onClick={() => setSelectedColor(c)}
                      style={{
                        padding: '0.5rem 1rem', border: `1px solid ${selectedColor === c ? 'var(--mercedes-teal)' : 'var(--black-border)'}`,
                        borderRadius: 'var(--radius)', background: selectedColor === c ? 'rgba(0,210,190,0.1)' : 'transparent',
                        color: selectedColor === c ? 'var(--mercedes-teal)' : 'var(--white)',
                        cursor: 'pointer', fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '0.85rem',
                        transition: 'all 0.2s',
                      }}>{c}</button>
                  ))}
                </div>
              </div>
            )}

            {/* Qty */}
            <div className="form-group">
              <label>Quantity</label>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="btn btn-ghost btn-sm" style={{ padding: '0.4rem 0.75rem', fontSize: '1rem' }}>−</button>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem', minWidth: 32, textAlign: 'center' }}>{qty}</span>
                <button onClick={() => setQty(Math.min(product.stock, qty + 1))} className="btn btn-ghost btn-sm" style={{ padding: '0.4rem 0.75rem', fontSize: '1rem' }}>+</button>
              </div>
            </div>

            <button
              className="btn btn-primary btn-lg"
              style={{ width: '100%', marginTop: '0.5rem' }}
              disabled={product.stock === 0 || cartLoading}
              onClick={handleAddToCart}>
              <ShoppingCart size={18} />
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>

            {/* Shipping note */}
            <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', background: 'var(--black-card)', border: '1px solid var(--black-border)', borderRadius: 'var(--radius)' }}>
              <Truck size={18} style={{ color: 'var(--mercedes-teal)' }} />
              <span style={{ fontSize: '0.85rem', color: 'var(--gray-400)' }}>Free shipping on orders over £100. Standard delivery 3–5 business days.</span>
            </div>

            <hr className="divider" />

            {/* Description */}
            {product.description && (
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', marginBottom: '0.75rem' }}>Description</h3>
                <p style={{ color: 'var(--gray-400)', lineHeight: 1.8, fontSize: '0.9rem' }}>{product.description}</p>
              </div>
            )}

            {/* Tags */}
            {product.tags?.length > 0 && (
              <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {product.tags.map((t) => <span key={t} className="badge badge-silver">{t}</span>)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
