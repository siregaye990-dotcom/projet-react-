const piliers = [
  { n: "La Chahada", ar: "(الشهادة)", ico: "☝️", d: "L'attestation de foi : témoigner qu'il n'y a de divinité digne d'adoration qu'Allah." },
  { n: "La Salat", ar: "(الصلاة)", ico: "🕌", d: "La prière rituelle accomplie cinq fois par jour." },
  { n: "La Zakat", ar: "(الزكاة)", ico: "🤲", d: "L'aumône obligatoire, soit 2,5% de l'épargne annuelle." },
  { n: "Le Sawm", ar: "(الصوم)", ico: "🌙", d: "Le jeûne du mois de Ramadan, de l'aube au coucher du soleil." },
  { n: "Le Hajj", ar: "(الحج)", ico: "🕋", d: "Le pèlerinage à La Mecque, obligatoire au moins une fois." }
];

export default function Piliers() {
  return (
    <section className="container">
      <h2 className="section-title" style={{ marginBottom: '30px' }}>Les 5 Piliers de l'Islam</h2>
      <div className="grid">
        {piliers.map((p, i) => (
          <div key={i} className="card">
            <div style={{ color: '#2d6a4f', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <span>{p.ico}</span> {p.n} <span style={{ fontWeight: 'normal' }}>{p.ar}</span>
            </div>
            <p style={{ color: '#666', fontSize: '0.9rem' }}>{p.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}