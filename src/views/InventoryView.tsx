import React, { useState } from 'react';
import { PlusSquare, Search, Barcode as BarcodeIcon, Package } from 'lucide-react';
import type { Campaign } from '../hooks/useCampaigns';
import { useProducts, type Product } from '../hooks/useProducts';
import { ProductCard } from '../components/ProductCard';
import { ProductFormModal } from '../components/ProductFormModal';
import { SaleModal } from '../components/SaleModal';
import { BarcodeLookupModal } from '../components/BarcodeLookupModal';

interface InventoryViewProps {
  activeCampaign: Campaign | null;
}

export const InventoryView: React.FC<InventoryViewProps> = ({ activeCampaign }) => {
  // Use inventory mode (isInventory: true)
  const { products, loading, addProduct, updateProduct, deleteProduct, addPayment } = useProducts(activeCampaign?.id, true);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [managingSale, setManagingSale] = useState<Product | null>(null);
  const [isLookingUp, setIsLookingUp] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.barcode?.includes(searchTerm)
  );

  return (
    <div className="fade-in">
      <div style={{ padding: '2rem 1.5rem', background: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
          <div>
            <h1 className="luxury-font" style={{ fontSize: '1.8rem' }}>Inventario Global</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Stock permanente + Campaña activa</p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn btn-outline" onClick={() => setIsLookingUp(true)}>
              <BarcodeIcon size={20} />
            </button>
            <button className="btn btn-gold" onClick={() => setIsAddingProduct(true)}>
              <PlusSquare size={20} />
            </button>
          </div>
        </div>

        <div style={{ position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            placeholder="Buscar en todo el inventario..." 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '40px', background: '#f5f5f5', border: 'none' }} 
          />
        </div>
      </div>

      <div className="content-padding">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '1rem' }}>
          {loading ? (
            <p>Cargando inventario...</p>
          ) : filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onEdit={setEditingProduct} 
                onManageSale={setManagingSale}
                onDelete={deleteProduct}
              />
            ))
          ) : (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '4rem 1rem', color: 'var(--text-muted)' }}>
              <Package size={48} strokeWidth={1} style={{ marginBottom: '1rem', opacity: 0.5 }} />
              <p>No hay productos en el inventario actual.</p>
            </div>
          )}
        </div>
      </div>

      {(isAddingProduct || editingProduct) && (
        <ProductFormModal 
          onClose={() => { setIsAddingProduct(false); setEditingProduct(null); }}
          onSave={editingProduct ? (data, img) => updateProduct(editingProduct.id, data, img) : addProduct}
          initialData={editingProduct || undefined}
        />
      )}

      {managingSale && (
        <SaleModal 
          product={managingSale}
          onClose={() => setManagingSale(null)}
          onUpdate={(updates) => updateProduct(managingSale.id, updates)}
          onAddPayment={(amt, notes) => addPayment(managingSale.id, amt, notes)}
        />
      )}

      {isLookingUp && (
        <BarcodeLookupModal 
          products={products}
          onClose={() => setIsLookingUp(false)}
          onSelectProduct={(p) => { setManagingSale(p); setIsLookingUp(false); }}
        />
      )}
    </div>
  );
};
