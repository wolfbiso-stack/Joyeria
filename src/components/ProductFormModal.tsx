import React, { useState } from 'react';
import { Camera, X, Save, Barcode as BarcodeIcon } from 'lucide-react';
import type { Product } from '../hooks/useProducts';
import { BarcodeScanner } from './BarcodeScanner';

interface ProductFormModalProps {
  onClose: () => void;
  onSave: (product: Partial<Product>, image?: File) => Promise<void>;
  initialData?: Product;
}

export const ProductFormModal: React.FC<ProductFormModalProps> = ({ onClose, onSave, initialData }) => {
  const [name, setName] = useState(initialData?.name || '');
  const [detail, setDetail] = useState(initialData?.detail || '');
  const [price, setPrice] = useState(initialData?.price.toString() || '');
  const [stock, setStock] = useState(initialData?.stock.toString() || '1');
  const [barcode, setBarcode] = useState(initialData?.barcode || '');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>(initialData?.image_url || '');
  const [loading, setLoading] = useState(false);
  const [showScanner, setShowScanner] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSave({
        name,
        detail,
        price: Number(price),
        stock: Number(stock),
        barcode
      }, imageFile || undefined);
      onClose();
    } catch (err: any) {
      console.error('Error saving product:', err);
      alert('Error: ' + (err.message || 'Error al guardar el producto'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 2000, display: 'flex', alignItems: 'flex-end' }}>
      <div className="fade-in" style={{ background: 'white', width: '100%', borderTopLeftRadius: '24px', borderTopRightRadius: '24px', padding: '1.5rem', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', alignItems: 'center' }}>
          <h2 className="luxury-font" style={{ fontSize: '1.5rem' }}>{initialData ? 'Editar Joya' : 'Nueva Joya'}</h2>
          <button onClick={onClose} style={{ border: 'none', background: 'none' }}><X /></button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.25rem' }}>
          <div style={{ textAlign: 'center' }}>
            <label style={{ display: 'block', height: '180px', background: '#f5f5f5', borderRadius: '16px', position: 'relative', overflow: 'hidden', cursor: 'pointer', border: '2px dashed var(--border)' }}>
              {previewUrl ? (
                <img src={previewUrl} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Preview" />
              ) : (
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '10px', color: 'var(--text-muted)' }}>
                  <Camera size={40} strokeWidth={1} />
                  <span style={{ fontSize: '0.8rem' }}>Presiona para agregar foto</span>
                </div>
              )}
              <input type="file" accept="image/*" onChange={handleFileChange} style={{ display: 'none' }} />
            </label>
          </div>

          <div>
            <label>Nombre del Producto</label>
            <input value={name} onChange={e => setName(e.target.value)} required placeholder="Ej. Anillo de Oro 14k" />
          </div>

          <div>
            <label>Detalle / Descripción</label>
            <textarea value={detail} onChange={e => setDetail(e.target.value)} rows={3} placeholder="Detalles, quilates, peso, etc." />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label>Precio</label>
              <input type="number" value={price} onChange={e => setPrice(e.target.value)} required placeholder="0.00" />
            </div>
            <div>
              <label>Stock</label>
              <input type="number" value={stock} onChange={e => setStock(e.target.value)} required />
            </div>
          </div>

          <div>
            <label>Código de Barras</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input value={barcode} onChange={e => setBarcode(e.target.value)} placeholder="Opcional" />
              <button 
                type="button" 
                onClick={() => setShowScanner(true)}
                className="btn btn-primary" 
                style={{ padding: '0.75rem' }}
              >
                <BarcodeIcon size={20} />
              </button>
            </div>
          </div>

          <button className="btn btn-gold" type="submit" disabled={loading} style={{ width: '100%', padding: '1rem', marginTop: '1rem' }}>
            <Save size={20} style={{ marginRight: '8px' }} />
            {loading ? 'Guardando...' : 'Guardar Producto'}
          </button>
        </form>
      </div>

      {showScanner && (
        <BarcodeScanner 
          onScan={(code) => setBarcode(code)} 
          onClose={() => setShowScanner(false)} 
        />
      )}
    </div>
  );
};
