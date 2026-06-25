'use client';
import { useState, useEffect } from 'react';
import { useToast } from '@/context/ToastContext';

export default function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    const handler = (e: any) => {
      // Prevent Chrome 67 and earlier from automatically showing the prompt
      e.preventDefault();
      // Stash the event so it can be triggered later.
      setDeferredPrompt(e);
      // Check if user already dismissed it this session
      if (!sessionStorage.getItem('installPromptDismissed')) {
        setShowPrompt(true);
      }
    };
    
    window.addEventListener('beforeinstallprompt', handler);
    
    // Register Service Worker for PWA
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(err => {
        console.error('Service Worker registration failed:', err);
      });
    }
    
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    // Show the install prompt
    deferredPrompt.prompt();
    // Wait for the user to respond to the prompt
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      showToast('Thanks for installing our app!', 'success');
    }
    // We've used the prompt, and can't use it again, throw it away
    setDeferredPrompt(null);
    setShowPrompt(false);
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    sessionStorage.setItem('installPromptDismissed', 'true');
  };

  if (!showPrompt) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '100px', // Above the toasts
      left: '50%',
      transform: 'translateX(-50%)',
      backgroundColor: 'rgba(20, 20, 20, 0.95)',
      backdropFilter: 'blur(10px)',
      border: '1px solid var(--gold-primary)',
      padding: '1.5rem',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      gap: '1.5rem',
      zIndex: 10000,
      boxShadow: '0 10px 40px rgba(0,0,0,0.8)',
      width: '90%',
      maxWidth: '450px'
    }}>
      <div style={{ fontSize: '2.5rem', flexShrink: 0 }}>📱</div>
      <div style={{ flex: 1 }}>
        <h4 style={{ margin: '0 0 0.5rem', color: 'var(--gold-primary)', fontSize: '1.2rem' }}>Install Wicked Smokes</h4>
        <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
          Add our app to your home screen for quick access, faster loading, and a better shopping experience.
        </p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <button onClick={handleInstall} style={{
          background: 'var(--gold-primary)',
          border: 'none',
          color: 'var(--bg-color)',
          fontWeight: 'bold',
          padding: '0.6rem 1.2rem',
          borderRadius: '6px',
          cursor: 'pointer',
          width: '100%'
        }}>Install App</button>
        <button onClick={handleDismiss} style={{
          background: 'transparent',
          border: '1px solid var(--border-color)',
          color: 'var(--text-color)',
          padding: '0.6rem 1.2rem',
          borderRadius: '6px',
          cursor: 'pointer',
          width: '100%'
        }}>Later</button>
      </div>
    </div>
  );
}
