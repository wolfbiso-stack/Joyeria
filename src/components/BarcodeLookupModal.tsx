import React, { useState } from 'react';
import { X, Search, ShoppingBag } from 'lucide-react';
import { BarcodeScanner } from './BarcodeScanner';
import type { Product } from '../hooks/useProducts';

interface BarcodeLookupModalProps {
  products: Product[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const BarcodeLookupModal: React.FC<BarcodeLookupModalProps> = ({ products, onClose, onSelectProduct }) => {
  const [showScanner, setShowScanner] = useState(true);
  const [result, setResult] = useState<Product | null>(null);
  const [notFound, setNotFound] = useState(false);

  const handleScan = (code: string) => {
    const found = products.find(p => p.barcode === code);
    if (found) {
      setResult(found);
      setNotFound(false);
      setShowScanner(false);
    } else {
      setNotFound(true);
      setResult(null);
      setShowScanner(false);
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 2500, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
      <div className="card fade-in" style={{ width: '100%', maxWidth: '400px', background: 'white' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 className="luxury-font">Consultar Código</h2>
          <button onClick={onClose} style={{ border: 'none', background: 'none' }}><X /></button>
        </div>

        {notFound && (
          <div style={{ textAlign: 'center', padding: '1rem', color: 'var(--error)', marginBottom: '1rem' }}>
            <p>Producto no encontrado para ese código.</p>
          </div>
        )}

        {result ? (
          <div style={{ textAlign: 'center' }}>
            <div style={{ width: '100px', height: '100px', margin: '0 auto 1rem', borderRadius: '12px', overflow: 'hidden' }}>
              {result.image_url ? <img src={result.image_url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <ShoppingBag size={48} />}
            </div>
            <h3 style={{ marginBottom: '0.5rem' }}>{result.name}</h3>
            <p style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '1.2rem', marginBottom: '1rem' }}>${result.price}</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Status: {result.status.toUpperCase()}</p>
            
            <button 
              className="btn btn-gold" 
              style={{ width: '100%', marginTop: '1.5rem' }}
              onClick={() => onSelectProduct(result)}
            >
              Ver Detalles / Gestionar
            </button>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <button className="btn btn-primary" onClick={() => { setShowScanner(true); setNotFound(false); }}>
              <Search size={20} style={{ marginRight: '8px' }} />
              Escanear de nuevo
            </button>
          </div>
        )}
      </div>

      {showScanner && (
        <BarcodeScanner 
          onScan={handleScan} 
          onClose={() => setShowScanner(false)} 
        />
      )}
    </div>
  );
};
