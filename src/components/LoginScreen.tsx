'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { signInWithGoogle } from '@/lib/firebaseService';

interface LoginScreenProps {
  onLogin: () => void;
  onDevLogin?: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, onDevLogin }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const isStandalone = (typeof window !== 'undefined') && (window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone);
    
    if (isMobile && !isStandalone) {
      const timer = setTimeout(() => setLoading(false), 2500);
      return () => clearTimeout(timer);
    } else {
      setLoading(false);
    }
  }, []);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError('');
    try {
      await signInWithGoogle();
      onLogin();
    } catch (e: any) {
      console.error("Login Error:", e);
      if (e.code !== 'auth/popup-closed-by-user') {
        if (e.code && e.code.startsWith('auth/')) {
          setError(`Erro (Auth): ${e.code}`);
        } else {
          setError(e.message || 'Erro Desconhecido');
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      height: '100vh', width: '100%',
      background: '#000',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '32px 24px',
      boxSizing: 'border-box',
      position: 'relative', overflow: 'hidden',
    }}>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        style={{
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', width: '100%', maxWidth: '360px',
          position: 'relative', zIndex: 1,
        }}
      >
        <div style={{
          width: '80px', height: '80px',
          overflow: 'hidden',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: '28px',
          background: 'none'
        }}>
          <img 
            src="/fitcoach-logo.png" 
            alt="FitCoach Logo" 
            style={{ 
              width: '120%', height: '120%', 
              objectFit: 'contain',
              transform: 'scale(1.3)'
            }} 
          />
        </div>

        <h1 style={{
          fontSize: '34px', fontWeight: 700, color: 'white',
          margin: '0 0 8px', textAlign: 'center', lineHeight: 1.15,
          letterSpacing: '-0.5px',
        }}>
          FitCoach AI
        </h1>
        <p style={{
          fontSize: '15px', color: '#8E8E93',
          margin: '0 0 52px', textAlign: 'center', lineHeight: 1.5, fontWeight: 400,
        }}>
          Seu personal trainer com IA,{' '}sempre disponível.
        </p>

        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          style={{
            width: '100%', padding: '14px 20px',
            background: '#1C1C1E',
            border: '0.5px solid rgba(255,255,255,0.15)', borderRadius: '14px',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
            cursor: loading ? 'default' : 'pointer',
            opacity: loading ? 0.6 : 1,
            transition: 'opacity 0.2s, transform 0.15s',
            WebkitTapHighlightColor: 'transparent',
          }}
        >
          {!loading ? (
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
          ) : (
            <div style={{
              width: '20px', height: '20px', borderRadius: '50%',
              border: '2px solid rgba(255,255,255,0.15)', borderTopColor: '#8E8E93',
              animation: 'spin 0.8s linear infinite',
            }} />
          )}
          <span style={{
            fontSize: '16px', fontWeight: 600, color: 'white', letterSpacing: '-0.2px',
          }}>
            {loading ? 'Entrando...' : 'Entrar com Google'}
          </span>
        </button>

        {typeof window !== 'undefined' && window.self !== window.top && onDevLogin && (
          <button
            onClick={onDevLogin}
            style={{
              width: '100%', padding: '14px 20px', marginTop: '12px',
              background: '#007AFF', color: 'white',
              border: 'none', borderRadius: '14px',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              cursor: 'pointer', fontWeight: 600, fontSize: '15px'
            }}
          >
            Acessar Modo Preview (Sem Login)
          </button>
        )}

        {error && (
          <p style={{
            marginTop: '16px', fontSize: '13px',
            color: '#FF3B30', textAlign: 'center',
          }}>
            {error}
          </p>
        )}

        <p style={{
          marginTop: '36px', fontSize: '11px',
          color: 'rgba(255,255,255,0.18)', textAlign: 'center', lineHeight: 1.6,
          letterSpacing: '0.1px',
        }}>
          Ao entrar, você concorda com nossos{' '}
          Termos de Uso e Política de Privacidade.
        </p>
      </motion.div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default LoginScreen;
