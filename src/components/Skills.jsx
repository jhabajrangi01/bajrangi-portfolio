import { skillGroups } from "../data/portfolioData";

export default function Skills() {
  return (
    <section id="skills" className="section container">
      <h2 className="section-title">Technical Toolkit</h2>
      <p className="section-desc">
        Core languages, querying methods, and BI tools used across my projects.
      </p>

      <div className="grid-2">
        {skillGroups.map((group) => (
          <div key={group.title} className="info-card">
            <h4>{group.title}</h4>
            <div className="tag-list">
              {group.items.map((skill) => (
                <span key={skill} className="tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}