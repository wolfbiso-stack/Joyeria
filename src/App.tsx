import React, { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import { Login } from './components/Login';
import { Navbar } from './components/Navbar';
import { useCampaigns, type Campaign } from './hooks/useCampaigns';
import { ActiveCampaignView } from './views/ActiveCampaign';
import { CampaignHistory } from './views/CampaignHistory';
import { InventoryView } from './views/InventoryView';
import { PlusCircle, Diamond, Package } from 'lucide-react';

function App() {
  const { user, loading: authLoading } = useAuth();
  const { activeCampaign, loading: campaignLoading, createCampaign, finishCampaign } = useCampaigns();
  const [activeTab, setActiveTab] = useState('active');
  const [newCampaignName, setNewCampaignName] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  if (authLoading || campaignLoading) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-color)' }}>
        <div className="luxury-font" style={{ fontSize: '1.5rem', color: 'var(--primary)' }}>Cargando...</div>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  const handleStartCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCampaignName) return;
    setIsCreating(true);
    try {
      await createCampaign(newCampaignName);
      setNewCampaignName('');
    } catch (err) {
      console.error(err);
      alert('Error al crear campaña');
    } finally {
      setIsCreating(false);
    }
  };

  const renderContent = () => {
    if (activeTab === 'active') {
      if (!activeCampaign) {
        return (
          <div className="content-padding fade-in" style={{ textAlign: 'center', paddingTop: '4rem' }}>
            <Diamond size={64} color="var(--primary)" strokeWidth={1} style={{ marginBottom: '1.5rem' }} />
            <h2 className="luxury-font" style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>No hay campaña activa</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Inicia una nueva campaña para comenzar a registrar tus joyas y ventas.</p>
            
            <form onSubmit={handleStartCampaign} className="card" style={{ maxWidth: '400px', margin: '0 auto' }}>
              <label>Nombre de la Campaña</label>
              <input 
                value={newCampaignName} 
                onChange={e => setNewCampaignName(e.target.value)} 
                placeholder="Ej. Temporada Verano 2024" 
                required
                style={{ marginBottom: '1rem' }}
              />
              <button className="btn btn-gold" type="submit" disabled={isCreating} style={{ width: '100%' }}>
                <PlusCircle size={20} style={{ marginRight: '8px' }} />
                Iniciar Campaña
              </button>
            </form>
          </div>
        );
      }
      return <ActiveCampaignView campaign={activeCampaign} onFinish={() => finishCampaign(activeCampaign.id)} />;
    }

    if (activeTab === 'history') {
      return <CampaignHistory />;
    }

    if (activeTab === 'inventory') {
      return <InventoryView activeCampaign={activeCampaign} />;
    }

    return null;
  };

  return (
    <div className="app-container">
      <main style={{ flex: 1 }}>
        {renderContent()}
      </main>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default App;
