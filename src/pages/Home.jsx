import ExperienceCard from "../components/ExperienceCard.jsx";
import { profile, education, skillGroups, experiences } from "../data/portfolio.js";

export default function Home() {
  const base = import.meta.env.BASE_URL;

  return (
    <>
      <section className="hero section">
        <div className="hero-text">
          <p className="eyebrow">Portfolio</p>
          <h1>{profile.name}</h1>
          <h2>{profile.title}</h2>
          <p className="hero-summary">{profile.summary}</p>

          <div className="button-row">
            <a className="button primary" href={`${base}Kyle_Chen_Resume.pdf`} target="_blank">
              View Resume
            </a>
            <a className="button" href={profile.github} target="_blank">
              GitHub
            </a>
            <a className="button" href={`mailto:${profile.email}`}>
              Email Me
            </a>
          </div>
        </div>

        <div className="hero-photo-wrap">
          <img className="hero-photo" src={`${base}profile.jpg`} alt="Kyle Chen profile" />
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">Background</p>
          <h2>Education</h2>
        </div>

        <div className="grid two">
          {education.map((item) => (
            <article className="card" key={item.degree}>
              <h3>{item.school}</h3>
              <p className="strong">{item.degree}</p>
              <div className="education-details">
                {item.gpa && (
                  <p>
                    <strong>GPA:</strong> {item.gpa}
                  </p>
                )}
                {item.detail.length > 0 && (
                  <p>{item.detail.join(", ")}</p>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">Technical Toolkit</p>
          <h2>Skills</h2>
        </div>

        <div className="grid four">
          {skillGroups.map((group) => (
            <article className="card" key={group.title}>
              <h3>{group.title}</h3>
              <div className="tag-list">
                {group.skills.map((skill) => (
                  <span className="tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">Experience</p>
          <h2>Professional Background</h2>
        </div>

        <div className="grid three">
          {experiences.map((experience) => (
            <ExperienceCard experience={experience} key={experience.slug} />
          ))}
        </div>
      </section>

      <section className="section highlight-section">
        <div>
          <p className="eyebrow">Featured Case Studies</p>
          <h2>Data work with business impact</h2>
        </div>

        <div className="highlight-grid">
          <div className="highlight-card">
            <h3>Counterfeit Listing Detection Pipeline</h3>
            <p>
              Designed a reproducible analytical pipeline to identify suspicious marketplace listings using brand rules,
              SKU logic, pricing signals, and review prioritization.
            </p>
          </div>

          <div className="highlight-card">
            <h3>Audit ETL Automation</h3>
            <p>
              Standardized manual audit workflows into reusable SQL procedures and automated outputs, reducing repetitive
              manual work.
            </p>
          </div>

          <div className="highlight-card muted">
            <h3>Personal Data Dashboard</h3>
            <p>
              Coming soon: a privacy-preserving dashboard built from personal mobility or finance data using scheduled
              ETL workflows.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}