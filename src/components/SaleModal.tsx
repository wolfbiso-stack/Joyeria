import React, { useState } from 'react';
import { X, DollarSign, User, MapPin, Calendar, CreditCard } from 'lucide-react';
import type { Product } from '../hooks/useProducts';

interface SaleModalProps {
  product: Product;
  onClose: () => void;
  onUpdate: (updates: Partial<Product>) => Promise<void>;
  onAddPayment: (amount: number, notes?: string) => Promise<void>;
}

export const SaleModal: React.FC<SaleModalProps> = ({ product, onClose, onUpdate, onAddPayment }) => {
  const [buyerName, setBuyerName] = useState(product.buyer_name || '');
  const [buyerAddress, setBuyerAddress] = useState(product.buyer_address || '');
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentNotes, setPaymentNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleUpdateBuyer = async () => {
    setLoading(true);
    await onUpdate({ 
      buyer_name: buyerName, 
      buyer_address: buyerAddress,
      status: product.status === 'disponible' ? 'pendiente_pago' : product.status
    });
    setLoading(false);
  };

  const handleAddPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentAmount || isNaN(Number(paymentAmount))) return;
    
    setLoading(true);
    await onAddPayment(Number(paymentAmount), paymentNotes);
    
    // Check if fully paid
    const newTotalPaid = (product.total_paid || 0) + Number(paymentAmount);
    if (newTotalPaid >= product.price) {
      await onUpdate({ status: 'vendido' });
    }
    
    setPaymentAmount('');
    setPaymentNotes('');
    setLoading(false);
  };

  const markStatus = async (status: Product['status']) => {
    setLoading(true);
    await onUpdate({ status });
    setLoading(false);
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 2000, display: 'flex', alignItems: 'flex-end', backdropFilter: 'blur(4px)' }}>
      <div className="fade-in" style={{ background: 'var(--bg-color)', width: '100%', borderTopLeftRadius: '32px', borderTopRightRadius: '32px', maxHeight: '95vh', overflowY: 'auto', boxShadow: '0 -10px 25px rgba(0,0,0,0.1)' }}>
        
        {/* Header Style */}
        <div style={{ padding: '1.5rem', background: 'var(--surface)', borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, zIndex: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Control de Venta</span>
            <h2 className="luxury-font" style={{ fontSize: '1.25rem' }}>{product.name}</h2>
          </div>
          <button onClick={onClose} style={{ border: 'none', background: '#f0f0f0', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><X size={18} /></button>
        </div>

        <div className="content-padding" style={{ display: 'grid', gap: '1.5rem' }}>
          
          {/* Stats Summary */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="card" style={{ textAlign: 'center', borderLeft: '4px solid var(--primary)' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>PRECIO TOTAL</span>
              <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>${product.price}</div>
            </div>
            <div className="card" style={{ textAlign: 'center', borderLeft: '4px solid var(--success)' }}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>DEUDA ACTUAL</span>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: (product.balance || 0) > 0 ? 'var(--error)' : 'var(--success)' }}>
                ${product.balance?.toFixed(2)}
              </div>
            </div>
          </div>

          {/* Buyer Info Section */}
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem', color: 'var(--primary)' }}>
              <User size={18} />
              <h3 style={{ fontSize: '1rem' }}>Información del Comprador</h3>
            </div>
            <div style={{ display: 'grid', gap: '1rem' }}>
              <div>
                <label>Nombre Completo</label>
                <input value={buyerName} onChange={e => setBuyerName(e.target.value)} placeholder="¿Quién compra?" />
              </div>
              <div>
                <label>Dirección / Contacto</label>
                <input value={buyerAddress} onChange={e => setBuyerAddress(e.target.value)} placeholder="Dirección, teléfono..." />
              </div>
              <button 
                className="btn btn-primary" 
                onClick={handleUpdateBuyer} 
                disabled={loading}
                style={{ width: '100%', fontSize: '0.85rem' }}
              >
                Actualizar Datos del Comprador
              </button>
            </div>
          </div>

          {/* Payments Section */}
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem', color: 'var(--success)' }}>
              <CreditCard size={18} />
              <h3 style={{ fontSize: '1rem' }}>Registrar Abono</h3>
            </div>
            <form onSubmit={handleAddPayment} style={{ display: 'grid', gap: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.5fr', gap: '0.75rem' }}>
                <input 
                  type="number" 
                  value={paymentAmount} 
                  onChange={e => setPaymentAmount(e.target.value)} 
                  placeholder="Monto $" 
                  required 
                />
                <button className="btn btn-gold" type="submit" disabled={loading} style={{ padding: '0.5rem' }}>
                  Abonar
                </button>
              </div>
              <input 
                value={paymentNotes} 
                onChange={e => setPaymentNotes(e.target.value)} 
                placeholder="Notas (opcional, ej. Efectivo)"
                style={{ fontSize: '0.85rem' }}
              />
            </form>
          </div>

          {/* Status Actions */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
            <button 
              onClick={() => markStatus('disponible')} 
              className={`btn ${product.status === 'disponible' ? 'btn-gold' : 'btn-outline'}`}
              style={{ padding: '0.5rem', fontSize: '0.75rem' }}
            >
              Disponible
            </button>
            <button 
              onClick={() => markStatus('pendiente_pago')} 
              className={`btn ${product.status === 'pendiente_pago' ? 'btn-gold' : 'btn-outline'}`}
              style={{ padding: '0.5rem', fontSize: '0.75rem' }}
            >
              Pendiente
            </button>
            <button 
              onClick={() => markStatus('vendido')} 
              className={`btn ${product.status === 'vendido' ? 'btn-gold' : 'btn-outline'}`}
              style={{ padding: '0.5rem', fontSize: '0.75rem' }}
            >
              Vendido
            </button>
          </div>

          <div style={{ height: '2rem' }}></div>
        </div>
      </div>
    </div>
  );
};
