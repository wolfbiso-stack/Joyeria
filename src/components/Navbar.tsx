import React from 'react';
import { Home, History, Package, LogOut } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  return (
    <nav className="bottom-nav">
      <button 
        onClick={() => setActiveTab('active')} 
        className={`nav-item ${activeTab === 'active' ? 'active' : ''}`}
        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
      >
        <Home size={24} />
        <span>Campaña</span>
      </button>
      <button 
        onClick={() => setActiveTab('inventory')} 
        className={`nav-item ${activeTab === 'inventory' ? 'active' : ''}`}
        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
      >
        <Package size={24} />
        <span>Inventario</span>
      </button>
      <button 
        onClick={() => setActiveTab('history')} 
        className={`nav-item ${activeTab === 'history' ? 'active' : ''}`}
        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
      >
        <History size={24} />
        <span>Historial</span>
      </button>
      <button 
        onClick={() => supabase.auth.signOut()} 
        className="nav-item"
        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
      >
        <LogOut size={24} />
        <span>Salir</span>
      </button>
    </nav>
  );
};
