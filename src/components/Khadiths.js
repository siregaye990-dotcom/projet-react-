const hadiths = [
  { t: "Les actes ne valent que par les intentions...", a: "Omar ibn Al-Khattab", s: "Al-Boukhari et Mouslim" },
  { t: "Aucun d'entre vous ne sera véritablement croyant...", a: "Anas ibn Malik", s: "Al-Boukhari et Mouslim" },
  { t: "Celui qui croit en Allah... qu'il dise du bien ou qu'il se taise.", a: "Abou Houreira", s: "Al-Boukhari et Mouslim" },
  { t: "La religion c'est le bon conseil...", a: "Tamim Ad-Dari", s: "Mouslim" },
  { t: "Fait partie du bel islam... de délaisser ce qui ne la concerne pas.", a: "Abou Houreira", s: "At-Tirmidhi" },
  { t: "Ne vous mettez pas en colère.", a: "Abou Houreira", s: "Al-Boukhari" }
];

export default function Khadiths() {
  return (
    <section className="container">
      <div className="section-header">
        <h2 className="section-title">Hadiths</h2>
      </div>
      <div className="grid">
        {hadiths.map((h, i) => (
          <div key={i} className="card">
            <p style={{ fontStyle: 'italic', flexGrow: 1 }}>"{h.t}"</p>
            <div style={{ borderTop: '1px solid #eee', paddingTop: '10px' }}>
              <div style={{ color: '#2d6a4f', fontWeight: 'bold' }}>{h.a} (رضي الله عنه)</div>
              <div style={{ color: '#aaa', fontSize: '0.75rem' }}>Rapporté par {h.s}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}