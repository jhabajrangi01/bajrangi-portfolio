import { education, certifications } from "../data/portfolioData";

export default function Education() {
  return (
    <section id="education" className="section container">
      <h2 className="section-title">Education & Certifications</h2>
      <p className="section-desc">Academic background and 2026 practical credentials.</p>

      <div className="grid-2">
        <div className="info-card">
          <h4>Education</h4>
          {education.map((edu) => (
            <div key={edu.degree} style={{ marginBottom: "16px" }}>
              <strong>{edu.degree}</strong>
              <div style={{ color: "#94a3b8", fontSize: "0.9rem" }}>
                {edu.institute}
              </div>
              <div style={{ color: "#22d3ee", fontSize: "0.82rem", marginTop: "2px" }}>
                {edu.year} • {edu.score}
              </div>
            </div>
          ))}
        </div>

        <div className="info-card">
          <h4>Certifications (2026)</h4>
          <ul style={{ paddingLeft: "18px", color: "#cbd5e1", fontSize: "0.92rem" }}>
            {certifications.map((cert) => (
              <li key={cert} style={{ marginBottom: "10px" }}>
                {cert}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}