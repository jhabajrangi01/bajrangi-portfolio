import { useState } from "react";
import { profileInfo, metrics } from "../data/portfolioData";

export default function Hero() {
  const [photo, setPhoto] = useState(profileInfo.avatarUrl);

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhoto(URL.createObjectURL(file));
    }
  };

  return (
    <section className="hero container">
      <div className="status-pill">
        <span className="dot" />
        Open to Data Analyst Roles • {profileInfo.location}
      </div>

      <div className="hero-header">
        <label className="avatar-wrapper" title="Click to preview your photo">
          {photo ? (
            <img src={photo} alt={profileInfo.name} />
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            style={{ display: "none" }}
          />
        </label>

        <h1>{profileInfo.headline}</h1>
      </div>

      <p className="hero-subtitle">{profileInfo.subtitle}</p>

      <div className="stats-grid">
        {metrics.map((item) => (
          <div key={item.label} className="stat-card">
            <div>
              <div className="stat-value">{item.value}</div>
              <div className="stat-label">{item.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="hero-actions">
        <a href="#projects" className="btn-primary">
          Explore Projects ↓
        </a>
        <a
          href={profileInfo.github}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary"
        >
          GitHub ↗
        </a>
        <a
          href={profileInfo.linkedin}
          target="_blank"
          rel="noreferrer"
          className="btn-secondary"
        >
          LinkedIn ↗
        </a>
      </div>
    </section>
  );
}