import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Layout } from 'lucide-react';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
    setLoading(false);
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Por favor, completa todos los campos.');
      return;
    }
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) {
      setError(error.message);
    } else {
      setError('Registro exitoso. Revisa tu correo para el enlace de confirmación.');
    }
    setLoading(false);
  };

  return (
    <div className="content-padding fade-in" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '100vh', gap: '2rem' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ background: 'var(--primary)', color: 'white', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', boxShadow: '0 10px 15px -3px rgba(212, 175, 55, 0.4)' }}>
          <Layout size={32} />
        </div>
        <h1 className="luxury-font" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Joyeria Control</h1>
        <p style={{ color: 'var(--text-muted)' }}>Gestin premium de inventario y ventas</p>
      </div>

      <div className="card">
        <form onSubmit={handleLogin} style={{ display: 'grid', gap: '1.25rem' }}>
          <div>
            <label>Correo Electrnico</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="tu@email.com" />
          </div>
          <div>
            <label>Contrasea</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••" />
          </div>
          
          {error && <p style={{ color: 'var(--error)', fontSize: '0.85rem' }}>{error}</p>}

          <div style={{ display: 'grid', gap: '0.75rem', marginTop: '0.5rem' }}>
            <button className="btn btn-gold" type="submit" disabled={loading}>
              {loading ? 'Cargando...' : 'Iniciar Sesin'}
            </button>
            <button className="btn btn-outline" type="button" onClick={handleSignUp} disabled={loading}>
              Registrarse
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
