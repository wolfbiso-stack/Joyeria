import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export interface Campaign {
  id: string;
  name: string;
  status: 'active' | 'finished';
  created_at: string;
  finished_at?: string;
}

export function useCampaigns() {
  const [activeCampaign, setActiveCampaign] = useState<Campaign | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchActiveCampaign = async () => {
    const { data, error } = await supabase
      .from('campaigns')
      .select('*')
      .eq('status', 'active')
      .maybeSingle();

    if (error && error.code !== 'PGRST116') { // PGRST116 is "no rows found"
      console.error('Error fetching campaign:', error);
    }
    setActiveCampaign(data || null);
    setLoading(false);
  };

  const createCampaign = async (name: string) => {
    const { data, error } = await supabase
      .from('campaigns')
      .insert([{ name, status: 'active' }])
      .select()
      .single();

    if (error) throw error;
    setActiveCampaign(data);
    return data;
  };

  const finishCampaign = async (id: string) => {
    const { error } = await supabase
      .from('campaigns')
      .update({ status: 'finished', finished_at: new Date().toISOString() })
      .eq('id', id);

    if (error) throw error;
    setActiveCampaign(null);
  };

  useEffect(() => {
    fetchActiveCampaign();
  }, []);

  return { activeCampaign, loading, createCampaign, finishCampaign, fetchActiveCampaign };
}
