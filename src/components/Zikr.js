const zikrs = [
  { ar: "سُبْحَانَ اللهِ", ph: "Subhan'Allah", tr: "Gloire à Allah", ins: "À répéter 33 fois après chaque prière" },
  { ar: "الْحَمْدُ لِلَّهِ", ph: "Al-hamdulillah", tr: "Louange à Allah", ins: "À répéter 33 fois après chaque prière" },
  { ar: "اللهُ أَكْبَرُ", ph: "Allahu Akbar", tr: "Allah est le Plus Grand", ins: "À répéter 34 fois après chaque prière" },
  { ar: "لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ", ph: "La ilaha illa Allah wahdahu la sharika lah", tr: "Il n'y a de divinité digne d'adoration qu'Allah...", ins: "À dire 100 fois par jour" },
  { ar: "أَسْتَغْفِرُ اللهَ", ph: "Astaghfirullah", tr: "Je demande pardon à Allah", ins: "À répéter fréquemment" },
  { ar: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللهِ", ph: "La hawla wa la quwwata illa billah", tr: "Il n'y a de force ni de puissance qu'en Allah", ins: "Un trésor du Paradis" }
];

export default function Zikr() {
  return (
    <section className="container">
      <div className="section-header">
        <h2 className="section-title">Zikr & Invocations</h2>
      </div>
      <div className="grid">
        {zikrs.map((z, i) => (
          <div key={i} className="card" style={{ textAlign: 'center' }}>
            <div style={{ color: '#c4a47c', fontSize: '1.8rem', marginBottom: '10px' }}>{z.ar}</div>
            <div style={{ color: '#2d6a4f', fontWeight: 'bold' }}>{z.ph}</div>
            <div style={{ color: '#666', marginBottom: '15px' }}>{z.tr}</div>
            <div style={{ background: '#e9ecef', padding: '8px', borderRadius: '5px', fontSize: '0.8rem' }}>{z.ins}</div>
          </div>
        ))}
      </div>
    </section>
  );
}