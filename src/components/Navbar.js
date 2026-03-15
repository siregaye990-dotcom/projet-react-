import React from 'react';

const Navbar = ({ setPage }) => {
  return (
    <nav style={{
      backgroundColor: '#2d5a43',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '12px 40px',
      color: 'white',
      fontFamily: 'serif'
    }}>
      
      {/* CÔTÉ GAUCHE */}
      <div 
        style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
        onClick={() => setPage('home')}
      >
        <span style={{ fontSize: '1.4rem' }}>📖</span>
        <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>
          Hadith & Zikr
        </span>
      </div>

      {/* CÔTÉ DROIT */}
      <div style={{ display: 'flex', gap: '25px' }}>
        
        <button
          onClick={() => setPage('login')}
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            fontSize: '0.95rem',
            fontWeight: '500',
            cursor: 'pointer'
          }}
        >
          Connexion
        </button>

        <button
          onClick={() => setPage('register')}
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            fontSize: '0.95rem',
            fontWeight: '500',
            cursor: 'pointer'
          }}
        >
          Inscription
        </button>

      </div>
      
    </nav>
  );
};

export default Navbar;