import { useState } from "react";
import { profileInfo } from "../data/portfolioData";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(profileInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="section container">
      <div className="contact-box">
        <div>
          <h2 className="section-title">Get In Touch</h2>
          <p style={{ color: "#94a3b8", fontSize: "0.95rem" }}>
            Available for Data Analyst and BI reporting opportunities in Noida / Delhi NCR.
          </p>
          <div style={{ marginTop: "12px", fontSize: "0.9rem", color: "#cbd5e1" }}>
            <span style={{ marginRight: "18px" }}>Email: {profileInfo.email}</span>
            <span>Phone: {profileInfo.phone}</span>
          </div>
        </div>

        <button
          onClick={copyEmail}
          className="btn-primary"
          style={{ border: "none", cursor: "pointer" }}
        >
          {copied ? "✓ Email Copied" : "Copy Email"}
        </button>
      </div>
    </section>
  );
}