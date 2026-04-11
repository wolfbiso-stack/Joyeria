import React from 'react';
import { Edit2, ShoppingBag, Trash2, CheckCircle, Clock, Package } from 'lucide-react';
import type { Product } from '../hooks/useProducts';

interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;
  onManageSale: (product: Product) => void;
  onDelete: (id: string, imageUrl?: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onEdit, onManageSale, onDelete }) => {
  const statusColors = {
    disponible: { bg: '#ECFDF5', text: '#059669', icon: <Package size={14} /> },
    pendiente_pago: { bg: '#FFF7ED', text: '#D97706', icon: <Clock size={14} /> },
    vendido: { bg: '#F0F9FF', text: '#0284C7', icon: <CheckCircle size={14} /> },
  };

  const status = statusColors[product.status];

  return (
    <div className="card fade-in" style={{ padding: '0', overflow: 'hidden', position: 'relative' }}>
      {/* Status Badge Overlay */}
      <div style={{ 
        position: 'absolute', top: '12px', left: '12px', zIndex: 5,
        background: status.bg, color: status.text, padding: '4px 10px',
        borderRadius: '20px', fontSize: '0.7rem', fontWeight: 700,
        display: 'flex', alignItems: 'center', gap: '6px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
      }}>
        {status.icon}
        {product.status.replace('_', ' ').toUpperCase()}
      </div>

      {/* Source Badge */}
      <div style={{ 
        position: 'absolute', top: '12px', right: '12px', zIndex: 5,
        background: 'rgba(0,0,0,0.5)', color: 'white', padding: '4px 8px',
        borderRadius: '4px', fontSize: '0.6rem', fontWeight: 600,
        backdropFilter: 'blur(4px)', textTransform: 'uppercase'
      }}>
        {product.campaign_id ? 'Campaña' : 'Inventario'}
      </div>

      {/* Image Section */}
      <div style={{ height: '180px', background: '#f0f0f0' }}>
        {product.image_url ? (
          <img src={product.image_url} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ccc' }}>
            <ShoppingBag size={48} strokeWidth={1} />
          </div>
        )}
      </div>

      {/* Content Section */}
      <div style={{ padding: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, margin: 0 }}>{product.name}</h3>
          <span style={{ fontWeight: 700, color: 'var(--primary-dark)', fontSize: '1.1rem' }}>${product.price}</span>
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '12px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {product.detail || 'Sin descripción'}
        </p>

        {product.buyer_name && (
          <div style={{ background: '#f9f9f9', padding: '8px', borderRadius: '8px', marginBottom: '12px', fontSize: '0.75rem' }}>
            <div style={{ fontWeight: 600 }}>Comprador: {product.buyer_name}</div>
            <div style={{ color: (product.balance || 0) > 0 ? 'var(--error)' : 'var(--success)', fontWeight: 700 }}>
              {(product.balance || 0) > 0 ? `Resta: $${product.balance?.toFixed(2)}` : 'Saldado'}
            </div>
          </div>
        )}

        {/* Actions */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 40px', gap: '8px' }}>
          <button className="btn btn-primary" onClick={() => onManageSale(product)} style={{ padding: '0.5rem', fontSize: '0.75rem' }}>
            Gestionar Venta
          </button>
          <button className="btn btn-outline" onClick={() => onEdit(product)} style={{ padding: '0.5rem', fontSize: '0.75rem' }}>
            <Edit2 size={14} style={{ marginRight: '4px' }} /> Editar
          </button>
          <button 
            className="btn btn-outline" 
            onClick={() => confirm('Eliminar?') && onDelete(product.id, product.image_url)} 
            style={{ padding: '0', color: 'var(--error)', borderColor: '#fee2e2' }}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
