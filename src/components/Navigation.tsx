import { useEffect, useState } from 'react';
import { audioManager } from '../utils/AudioManager';

export default function Navigation() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [audioState, setAudioState] = useState<'OFF' | 'IGNITING' | 'ON'>('OFF');

  const handleAudioToggle = () => {
    if (audioState !== 'OFF') return;
    setAudioState('IGNITING');
    audioManager.isEnabled = true;
    
    audioManager.play('bgm', true, 0.0);
    audioManager.fade('bgm', 0.25, 2000);
    
    setTimeout(() => {
      setAudioState('ON');
    }, 2000);
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setIsVisible(false); // Scrolling down
      } else {
        setIsVisible(true);  // Scrolling up
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <nav 
      className={`glass-surface ${isVisible ? 'nav-visible' : 'nav-hidden'}`}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 50,
        padding: '2rem 4rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        transition: 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.8s ease'
      }}
    >
      <div className="logo breathe-subtle-1" style={{ 
        fontSize: '1.2rem', 
        fontWeight: 700, 
        letterSpacing: '4px',
        color: 'var(--color-text-primary)',
        position: 'relative',
        zIndex: 2
      }}>
        NISSAN
      </div>
      
      <div className="menu-links breathe-subtle-2" style={{
        display: 'flex',
        gap: '2.5rem',
        fontSize: '0.8rem',
        textTransform: 'uppercase',
        letterSpacing: '3px',
        fontWeight: 500,
        color: 'rgba(255, 255, 255, 0.6)',
        position: 'relative',
        zIndex: 2,
        alignItems: 'center'
      }}>
        <span 
          className="interactive" 
          onClick={handleAudioToggle}
          style={{ 
            cursor: audioState === 'OFF' ? 'pointer' : 'default', 
            transition: 'color 0.4s ease',
            color: audioState === 'ON' ? '#fff' : 'rgba(255, 255, 255, 0.6)'
          }} 
          onMouseEnter={(e) => { if(audioState === 'OFF') e.currentTarget.style.color = '#fff'; }} 
          onMouseLeave={(e) => { if(audioState === 'OFF') e.currentTarget.style.color = 'rgba(255, 255, 255, 0.6)'; }}
        >
          SOUND <span style={{ opacity: audioState === 'IGNITING' ? 0.5 : 1, transition: 'opacity 0.4s ease' }}>{audioState === 'OFF' ? 'OFF' : (audioState === 'IGNITING' ? '...' : 'ON')}</span>
        </span>
        <span className="interactive" style={{ cursor: 'pointer', transition: 'color 0.4s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.6)'}>Legacy</span>
        <span className="interactive" style={{ cursor: 'pointer', transition: 'color 0.4s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.6)'}>Engineering</span>
        <span className="interactive" style={{ cursor: 'pointer', transition: 'color 0.4s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.6)'}>Design</span>
      </div>
    </nav>
  );
}
