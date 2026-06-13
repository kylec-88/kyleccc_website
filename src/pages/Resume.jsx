export default function Resume() {
  const base = import.meta.env.BASE_URL;

  return (
    <section className="section">
      <div className="section-heading">
        <p className="eyebrow">Resume</p>
        <h1>Resume</h1>
      </div>

      <article className="card">
        <p>
          You can view or download my resume here. This page can later be expanded into a full web-based resume.
        </p>

        <a className="button primary" href={`${base}Kyle_Chen_Resume.pdf`} target="_blank">
          Open Resume PDF
        </a>
      </article>
    </section>
  );
}