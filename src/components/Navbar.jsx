import { profileInfo } from "../data/portfolioData";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#" className="brand">
          {profileInfo.name} <span>| {profileInfo.role}</span>
        </a>

        <nav className="nav-links">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
          <a
            href={profileInfo.github}
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            View GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}