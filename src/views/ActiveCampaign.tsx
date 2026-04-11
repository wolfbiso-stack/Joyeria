import React, { useState } from 'react';
import { Plus, CheckSquare, PlusSquare, Search } from 'lucide-react';
import type { Campaign } from '../hooks/useCampaigns';
import { useProducts, type Product } from '../hooks/useProducts';
import { ProductCard } from '../components/ProductCard';
import { ProductFormModal } from '../components/ProductFormModal';
import { SaleModal } from '../components/SaleModal';
import { BarcodeLookupModal } from '../components/BarcodeLookupModal';
import { Barcode as BarcodeIcon } from 'lucide-react';

interface ActiveCampaignViewProps {
  campaign: Campaign;
  onFinish: () => Promise<void>;
}

export const ActiveCampaignView: React.FC<ActiveCampaignViewProps> = ({ campaign, onFinish }) => {
  const { products, loading, addProduct, updateProduct, deleteProduct, addPayment } = useProducts(campaign.id);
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
      {/* View Header */}
      <div style={{ background: 'var(--secondary)', color: 'white', padding: '2rem 1.5rem', borderBottomLeftRadius: '32px', borderBottomRightRadius: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
          <div>
            <span style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.8rem', textTransform: 'uppercase' }}>Campaña Activa</span>
            <h1 className="luxury-font" style={{ fontSize: '1.8rem' }}>{campaign.name}</h1>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn btn-outline" style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white' }} onClick={() => setIsLookingUp(true)}>
              <BarcodeIcon size={20} />
            </button>
            <button className="btn btn-gold" onClick={() => setIsAddingProduct(true)}>
              <PlusSquare size={20} />
            </button>
          </div>
        </div>
        
        {/* Search Bar */}
        <div style={{ position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            placeholder="Buscar por nombre o código..." 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '40px', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white' }} 
          />
        </div>
      </div>

      <div className="content-padding">
        {/* Summary Stats */}
        <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', paddingBottom: '1rem', scrollbarWidth: 'none' }}>
          <div className="card" style={{ minWidth: '140px', flex: 1 }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>TOTAL JOYAS</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>{products.length}</div>
          </div>
          <div className="card" style={{ minWidth: '140px', flex: 1 }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>VENDIDO</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--success)' }}>
              ${products.reduce((acc, p) => acc + (p.total_paid || 0), 0).toLocaleString()}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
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
            <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>
              No hay productos con esos criterios.
            </div>
          )}
        </div>

        {/* Finalize Campaign Button */}
        <div style={{ marginTop: '3rem' }}>
          <button 
            className="btn btn-outline" 
            style={{ width: '100%', color: 'var(--error)', borderColor: '#fee2e2' }}
            onClick={() => confirm('¿Finalizar esta campaña? Todos los productos se archivarán.') && onFinish()}
          >
            <CheckSquare size={18} style={{ marginRight: '8px' }} />
            Finalizar Campaña Manualmente
          </button>
        </div>
      </div>

      {/* Modals */}
      {(isAddingProduct || editingProduct) && (
        <ProductFormModal 
          onClose={() => { setIsAddingProduct(false); setEditingProduct(null); }}
          onSave={editingProduct 
            ? (data, img) => updateProduct(editingProduct.id, data, img) 
            : addProduct}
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
