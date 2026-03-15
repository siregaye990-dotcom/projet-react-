import React from 'react';

export default function Inscription({ setPage }) {
  return (
    <div className="auth-screen">
      <div className="auth-card">
        <h2 style={{color: '#2d6a4f'}}>Inscription</h2>
        <p style={{fontSize: '0.8rem', color: '#666'}}>Créez votre compte pour accéder au contenu</p>
        <input type="text" placeholder="Votre nom complet" className="auth-input" />
        <input type="email" placeholder="votre@email.com" className="auth-input" />
        <input type="password" placeholder="Mot de passe" className="auth-input" />
        <input type="password" placeholder="Confirmer le mot de passe" className="auth-input" />
        <button className="btn-green">S'inscrire</button>
        <p style={{fontSize: '0.8rem', marginTop: '20px'}}>
          Déjà un compte ? <span style={{color: '#2d6a4f', fontWeight: 'bold', cursor: 'pointer'}} onClick={() => setPage('login')}>Se connecter</span>
        </p>
      </div>
    </div>
  );
}