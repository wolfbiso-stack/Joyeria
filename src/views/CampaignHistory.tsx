import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { Campaign } from '../hooks/useCampaigns';
import { Calendar, ChevronRight, Package } from 'lucide-react';

export const CampaignHistory: React.FC = () => {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      const { data, error } = await supabase
        .from('campaigns')
        .select('*')
        .eq('status', 'finished')
        .order('finished_at', { ascending: false });

      if (error) console.error(error);
      else setCampaigns(data || []);
      setLoading(false);
    };

    fetchHistory();
  }, []);

  if (loading) return <div className="content-padding">Cargando historial...</div>;

  return (
    <div className="fade-in">
      <div style={{ padding: '2rem 1.5rem', background: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
        <h1 className="luxury-font" style={{ fontSize: '1.8rem' }}>Historial de Campañas</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Consulta campañas finalizadas</p>
      </div>

      <div className="content-padding" style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
        {campaigns.length > 0 ? (
          campaigns.map(c => (
            <div key={c.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ fontSize: '1rem', marginBottom: '4px' }}>{c.name}</h3>
                <div style={{ display: 'flex', gap: '12px', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Calendar size={14} /> {new Date(c.finished_at || '').toLocaleDateString()}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Package size={14} /> Campaña Finalizada
                  </span>
                </div>
              </div>
              <ChevronRight size={20} color="var(--border)" />
            </div>
          ))
        ) : (
          <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--text-muted)' }}>
            <p>Aún no has finalizado ninguna campaña.</p>
          </div>
        )}
      </div>
    </div>
  );
};
