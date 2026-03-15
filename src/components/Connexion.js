import React from 'react';

export default function Connexion({ setPage }) {
  return (
    <div className="auth-screen">
      <div className="auth-card">
        <div className="auth-icon">📖</div>
        <h2 style={{color: '#2d6a4f'}}>Connexion</h2>
        <p style={{fontSize: '0.8rem', color: '#666'}}>Accédez aux enseignements du Prophète ﷺ</p>
        <input type="email" placeholder="votre@email.com" className="auth-input" />
        <input type="password" placeholder="••••••••" className="auth-input" />
        <button className="btn-green">Se connecter</button>
        <p style={{color: '#c4a47c', fontSize: '0.8rem', marginTop: '15px', cursor: 'pointer'}}>Mot de passe oublié ?</p>
        <p style={{fontSize: '0.8rem', marginTop: '10px'}}>
          Pas encore de compte ? <span style={{color: '#2d6a4f', fontWeight: 'bold', cursor: 'pointer'}} onClick={() => setPage('register')}>S'inscrire</span>
        </p>
      </div>
    </div>
  );
}