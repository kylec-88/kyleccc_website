import { Link, useParams } from "react-router-dom";
import { caseStudies } from "../data/portfolio.js";

export default function CaseStudyPage() {
  const { slug } = useParams();
  const study = caseStudies[slug];

  if (!study) {
    return (
      <section className="section">
        <h1>Case study not found</h1>
        <Link className="text-link" to="/">
          Back to homepage
        </Link>
      </section>
    );
  }

  return (
    <section className="section case-study">
      <Link className="text-link" to="/">
        ← Back to homepage
      </Link>

      <div className="case-header">
        <p className="eyebrow">
          {study.company} · {study.role}
        </p>
        <h1>{study.title}</h1>
      </div>

      <div className="case-grid">
        <article className="card">
          <h2>Business Problem</h2>
          <p>{study.problem}</p>
        </article>

        <article className="card">
          <h2>My Role</h2>
          <p>{study.myRole}</p>
        </article>
      </div>

      <article className="card">
        <h2>Tools Used</h2>
        <div className="tag-list">
          {study.tools.map((tool) => (
            <span className="tag" key={tool}>
              {tool}
            </span>
          ))}
        </div>
      </article>

      <article className="card">
        <h2>Technical Approach</h2>
        <ul className="clean-list">
          {study.approach.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </article>

      <div className="case-grid">
        <article className="card">
          <h2>Output</h2>
          <p>{study.output}</p>
        </article>

        <article className="card">
          <h2>Impact</h2>
          <p>{study.impact}</p>
        </article>
      </div>

      <article className="card viz-placeholder">
        <p className="eyebrow">Data Visualization Placeholder</p>
        <h2>Visualization coming soon</h2>
        <p>{study.visualizationNote}</p>
      </article>
    </section>
  );
}