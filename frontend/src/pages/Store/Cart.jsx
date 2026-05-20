import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';

export default function Cart() {
  const { cart, updateQuantity, removeItem } = useCart();
  const items = cart?.items || [];

  const subtotal = items.reduce((sum, item) => sum + (item.productId?.price || 0) * item.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="page" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1.5rem' }}>
        <ShoppingBag size={64} style={{ color: 'var(--black-border)' }} />
        <h2 style={{ fontFamily: 'var(--font-display)', color: 'var(--gray-400)' }}>Your cart is empty</h2>
        <Link to="/store" className="btn btn-primary">Browse Store</Link>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container" style={{ padding: 'clamp(5rem, 8vw, 7rem) 1.5rem clamp(3rem, 5vw, 5rem)' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', marginBottom: '2rem' }}>YOUR CART</h1>

        <div className="cart-layout">
          {/* Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {items.map((item) => {
              const product = item.productId;
              if (!product) return null;
              return (
                <div key={item._id} style={{ display: 'flex', gap: '1.25rem', background: 'var(--black-card)', border: '1px solid var(--black-border)', borderRadius: 'var(--radius-lg)', padding: '1.25rem', alignItems: 'center' }}>
                  <div style={{ width: 80, height: 80, borderRadius: 'var(--radius)', overflow: 'hidden', background: 'var(--black-hover)', flexShrink: 0 }}>
                    {product.image
                      ? <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>🛍</div>}
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <Link to={`/store/${product._id}`} style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', display: 'block', marginBottom: '0.25rem', textDecoration: 'none' }}>{product.name}</Link>
                    <div style={{ fontSize: '0.8rem', color: 'var(--gray-400)', marginBottom: '0.5rem' }}>
                      {item.size && `Size: ${item.size}`} {item.color && `· ${item.color}`}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <button onClick={() => updateQuantity(item._id, item.quantity - 1)} className="btn btn-ghost btn-sm" style={{ padding: '0.25rem 0.6rem' }}>−</button>
                        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, minWidth: 24, textAlign: 'center' }}>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="btn btn-ghost btn-sm" style={{ padding: '0.25rem 0.6rem' }}>+</button>
                      </div>
                      <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--mercedes-teal)' }}>
                        £{(product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <button onClick={() => removeItem(item._id)} className="btn btn-ghost btn-sm" style={{ color: 'var(--danger)', padding: '0.5rem', flexShrink: 0 }}>
                    <Trash2 size={16} />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Summary */}
          <div className="cart-summary" style={{ position: 'sticky', top: '5rem', background: 'var(--black-card)', border: '1px solid var(--black-border)', borderRadius: 'var(--radius-lg)', padding: '1.75rem' }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', marginBottom: '1.5rem' }}>Order Summary</h2>

            {[['Subtotal', `£${subtotal.toFixed(2)}`], ['Shipping', shipping === 0 ? 'FREE' : `£${shipping.toFixed(2)}`], ['Tax (10%)', `£${tax.toFixed(2)}`]].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', color: 'var(--gray-400)', fontSize: '0.9rem' }}>
                <span>{k}</span>
                <span style={{ color: v === 'FREE' ? 'var(--success)' : 'var(--white)' }}>{v}</span>
              </div>
            ))}

            <hr className="divider" />

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem' }}>
              <span>Total</span>
              <span style={{ color: 'var(--mercedes-teal)' }}>£{total.toFixed(2)}</span>
            </div>

            {shipping > 0 && (
              <p style={{ fontSize: '0.78rem', color: 'var(--gray-400)', marginBottom: '1rem' }}>
                💡 Add £{(100 - subtotal).toFixed(2)} more for free shipping
              </p>
            )}

            <Link to="/checkout" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              Proceed to Checkout <ArrowRight size={16} />
            </Link>

            <Link to="/store" className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center', marginTop: '0.75rem' }}>
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
