import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Zikr from './components/Zikr';
import Khadiths from './components/Khadiths';
import Piliers from './components/Piliers';
import Footer from './components/Footer';
import Connexion from './components/Connexion';
import Inscription from './components/Inscription';

function App() {
  const [page, setPage] = useState('home');

  return (
    <div className="App">
      <Navbar setPage={setPage} />
      
      {page === 'home' ? (
        <>
          <header className="hero">
            <div style={{ fontSize: '3rem' }}>🌙</div>
            <h1>بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</h1>
            <p>Enseignements du Prophète Muhammad ﷺ</p>
          </header>

          <Zikr />
          <Khadiths />
          <Piliers />
        </>
      ) : page === 'login' ? (
        <Connexion setPage={setPage} />
      ) : (
        <Inscription setPage={setPage} />
      )}

      <Footer />
    </div>
  );
}

export default App;