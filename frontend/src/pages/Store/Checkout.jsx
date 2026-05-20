import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { ordersAPI } from '../../services/api';
import { CreditCard, CheckCircle, Lock } from 'lucide-react';
import toast from 'react-hot-toast';

const INITIAL_FORM = {
  fullName: '', street: '', city: '', state: '', zip: '', country: 'United Kingdom', phone: '',
  cardNumber: '4242 4242 4242 4242', cardExpiry: '12/28', cardCvc: '123',
};

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [ordered, setOrdered] = useState(null);

  const items = cart?.items || [];
  const subtotal = items.reduce((s, i) => s + (i.productId?.price || 0) * i.quantity, 0);
  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (items.length === 0) { toast.error('Cart is empty'); return; }
    setLoading(true);
    try {
      const { data } = await ordersAPI.create({
        shippingAddress: { fullName: form.fullName, street: form.street, city: form.city, state: form.state, zip: form.zip, country: form.country, phone: form.phone },
        paymentMethod: 'card',
      });
      await clearCart();
      setOrdered(data.data);
      toast.success('Order placed successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Order failed');
    } finally {
      setLoading(false);
    }
  };

  if (ordered) {
    return (
      <div className="page" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', maxWidth: 480 }}>
          <CheckCircle size={80} style={{ color: 'var(--mercedes-teal)', margin: '0 auto 1.5rem' }} />
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', marginBottom: '1rem' }}>ORDER CONFIRMED!</h1>
          <p style={{ color: 'var(--gray-400)', marginBottom: '0.5rem' }}>Order ID: <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--mercedes-teal)' }}>{ordered._id}</span></p>
          <p style={{ color: 'var(--gray-400)', marginBottom: '2rem' }}>Total: <strong style={{ color: 'var(--white)' }}>£{ordered.totalAmount?.toFixed(2)}</strong></p>
          <p style={{ color: 'var(--gray-400)', fontSize: '0.9rem', marginBottom: '2rem' }}>A confirmation will be sent. Your Silver Arrow gear is on its way! 🏎</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button className="btn btn-primary" onClick={() => navigate('/orders')}>View Orders</button>
            <button className="btn btn-outline" onClick={() => navigate('/store')}>Keep Shopping</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container" style={{ padding: 'clamp(5rem, 8vw, 7rem) 1.5rem clamp(3rem, 5vw, 5rem)' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', marginBottom: '2rem' }}>CHECKOUT</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid-2" style={{ gap: '2rem', alignItems: 'flex-start' }}>
            {/* Left: Forms */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Shipping */}
              <div style={{ background: 'var(--black-card)', border: '1px solid var(--black-border)', borderRadius: 'var(--radius-lg)', padding: '1.75rem' }}>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: '1.25rem' }}>Shipping Address</h2>
                <div className="grid-2" style={{ gap: '1rem' }}>
                  {[['fullName', 'Full Name', 'text', 'col-span-2'], ['street', 'Street Address', 'text', 'col-span-2'], ['city', 'City', 'text', ''], ['state', 'State / County', 'text', ''], ['zip', 'Postcode / ZIP', 'text', ''], ['country', 'Country', 'text', ''], ['phone', 'Phone', 'tel', '']].map(([name, label, type]) => (
                    <div key={name} className="form-group" style={{ marginBottom: 0 }}>
                      <label>{label}</label>
                      <input type={type} name={name} value={form[name]} onChange={handleChange} required={name !== 'phone'} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment (dummy) */}
              <div style={{ background: 'var(--black-card)', border: '1px solid var(--black-border)', borderRadius: 'var(--radius-lg)', padding: '1.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                  <CreditCard size={20} style={{ color: 'var(--mercedes-teal)' }} />
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>Payment Details</h2>
                  <span className="badge badge-teal" style={{ marginLeft: 'auto', fontSize: '0.7rem' }}>🔒 Test Mode</span>
                </div>
                <div style={{ background: 'rgba(0,210,190,0.05)', border: '1px solid rgba(0,210,190,0.2)', borderRadius: 'var(--radius)', padding: '0.75rem', marginBottom: '1rem', fontSize: '0.8rem', color: 'var(--mercedes-teal)' }}>
                  ℹ️ This is a demo. Use test card: 4242 4242 4242 4242
                </div>
                {[['cardNumber', 'Card Number', '4242 4242 4242 4242'], ['cardExpiry', 'Expiry (MM/YY)', '12/28'], ['cardCvc', 'CVC', '123']].map(([name, label, placeholder]) => (
                  <div key={name} className="form-group">
                    <label>{label}</label>
                    <input type="text" name={name} value={form[name]} onChange={handleChange} placeholder={placeholder} style={{ fontFamily: 'var(--font-mono)' }} />
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Summary */}
            <div style={{ position: 'sticky', top: '5rem', background: 'var(--black-card)', border: '1px solid var(--black-border)', borderRadius: 'var(--radius-lg)', padding: '1.75rem' }}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', marginBottom: '1.25rem' }}>Order Summary</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem' }}>
                {items.map((item) => (
                  <div key={item._id} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <div style={{ width: 48, height: 48, borderRadius: 'var(--radius)', overflow: 'hidden', background: 'var(--black-hover)', flexShrink: 0 }}>
                      {item.productId?.image && <img src={item.productId.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                    </div>
                    <div style={{ flex: 1, fontSize: '0.85rem' }}>
                      <div style={{ fontWeight: 600 }}>{item.productId?.name}</div>
                      <div style={{ color: 'var(--gray-400)' }}>×{item.quantity}</div>
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.9rem' }}>£{((item.productId?.price || 0) * item.quantity).toFixed(2)}</div>
                  </div>
                ))}
              </div>
              <hr className="divider" />
              {[['Subtotal', `£${subtotal.toFixed(2)}`], ['Shipping', shipping === 0 ? 'FREE' : `£${shipping.toFixed(2)}`], ['Tax (10%)', `£${tax.toFixed(2)}`]].map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.65rem', color: 'var(--gray-400)', fontSize: '0.9rem' }}>
                  <span>{k}</span><span style={{ color: v === 'FREE' ? 'var(--success)' : 'var(--white)' }}>{v}</span>
                </div>
              ))}
              <hr className="divider" />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', marginBottom: '1.5rem' }}>
                <span>Total</span><span style={{ color: 'var(--mercedes-teal)' }}>£{total.toFixed(2)}</span>
              </div>
              <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
                <Lock size={16} />{loading ? 'Processing…' : 'Place Order'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
