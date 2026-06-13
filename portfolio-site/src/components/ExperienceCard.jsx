import { Link } from "react-router-dom";

export default function ExperienceCard({ experience }) {
  return (
    <article className="card experience-card">
      <p className="eyebrow">{experience.role}</p>
      <h3>{experience.company}</h3>
      <p>{experience.short}</p>

      <Link to={`/experience/${experience.slug}`} className="text-link">
        View work sample →
      </Link>
    </article>
  );
}