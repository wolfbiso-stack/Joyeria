import React, { useState } from 'react';
import { supabase } from '../lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<'login' | 'signup'>('login');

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
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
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
    <div className="premium-bg app-container" style={{ paddingBottom: 0, justifyContent: 'center', minHeight: '100dvh' }}>
      <div className="content-padding" style={{ width: '100%', maxWidth: '480px', margin: '0 auto' }}>
        
        {/* Logo Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <img 
            src={`${import.meta.env.BASE_URL}logo.png`} 
            alt="Logo" 
            style={{ width: '140px', height: 'auto', marginBottom: '1.5rem' }} 
          />
          <h1 className="luxury-font" style={{ fontSize: '2.8rem', color: '#1a1a1a', letterSpacing: '1px', lineHeight: 1.1 }}>Joyeria Control</h1>
          <p style={{ color: '#888', fontSize: '1rem', marginTop: '0.5rem' }}>Elegancia en cada gestión</p>
        </motion.div>

        <div className="glass-card" style={{ padding: '2.5rem 1.5rem' }}>
          {/* Mode Switcher */}
          <div className="mode-switch" style={{ marginBottom: '2.5rem' }}>
            <motion.div 
              className="mode-switch-active"
              animate={{ left: mode === 'login' ? '4px' : '50%' }}
              style={{ width: 'calc(50% - 4px)' }}
            />
            <button 
              className={`mode-btn ${mode === 'login' ? 'active' : ''}`}
              onClick={() => { setMode('login'); setError(null); }}
              style={{ fontSize: '1rem', padding: '14px' }}
            >
              Iniciar Sesión
            </button>
            <button 
              className={`mode-btn ${mode === 'signup' ? 'active' : ''}`}
              onClick={() => { setMode('signup'); setError(null); }}
              style={{ fontSize: '1rem', padding: '14px' }}
            >
              Registrarse
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.form 
              key={mode}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              onSubmit={mode === 'login' ? handleLogin : handleSignUp}
              style={{ display: 'grid', gap: '1.75rem' }}
            >
              <div>
                <label style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>Correo Electrónico</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#aaa' }} />
                  <input 
                    type="email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    required 
                    placeholder="tu@email.com"
                    style={{ padding: '18px 18px 18px 48px', fontSize: '1.1rem' }} 
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>Contraseña</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#aaa' }} />
                  <input 
                    type={showPassword ? "text" : "password"} 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    required 
                    placeholder="••••••••"
                    style={{ padding: '18px 48px 18px 48px', fontSize: '1.1rem' }} 
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#aaa', cursor: 'pointer', padding: '4px' }}
                  >
                    {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                  </button>
                </div>
              </div>

              {mode === 'signup' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  style={{ display: 'grid', gap: '0.75rem' }}
                >
                  <label style={{ fontSize: '1rem' }}>Confirmar Contraseña</label>
                  <div style={{ position: 'relative' }}>
                    <Lock size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#aaa' }} />
                    <input 
                      type={showPassword ? "text" : "password"} 
                      value={confirmPassword} 
                      onChange={(e) => setConfirmPassword(e.target.value)} 
                      required 
                      placeholder="••••••••"
                      style={{ padding: '18px 18px 18px 48px', fontSize: '1.1rem' }} 
                    />
                  </div>
                </motion.div>
              )}
              
              {error && (
                <p style={{ color: 'var(--error)', fontSize: '0.95rem', textAlign: 'center', fontWeight: 500 }}>
                  {error}
                </p>
              )}

              <button 
                className="btn btn-gold" 
                type="submit" 
                disabled={loading}
                style={{ 
                  width: '100%', 
                  padding: '1.25rem', 
                  fontSize: '1.1rem',
                  marginTop: '0.5rem',
                  boxShadow: '0 12px 20px -5px rgba(212, 175, 55, 0.4)',
                  borderRadius: '16px'
                }}
              >
                {loading ? 'Procesando...' : (mode === 'login' ? 'Iniciar Sesión' : 'Crear Cuenta')}
                {!loading && <ArrowRight size={20} style={{ marginLeft: '12px' }} />}
              </button>
            </motion.form>
          </AnimatePresence>

          <p style={{ textAlign: 'center', marginTop: '3rem', fontSize: '0.85rem', color: '#aaa' }}>
            Acceso seguro · Joyeria Control v1.0
          </p>
        </div>
      </div>
    </div>
  );
};
