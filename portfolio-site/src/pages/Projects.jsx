export default function Projects() {
  return (
    <section className="section">
      <div className="section-heading">
        <p className="eyebrow">Projects</p>
        <h1>Selected Projects</h1>
      </div>

      <div className="grid two">
        <article className="card">
          <h2>Personal Mobility Dashboard</h2>
          <p>
            Coming soon: a privacy-preserving data dashboard using aggregated location history, scheduled ETL workflows,
            and interactive map visualizations.
          </p>
          <div className="tag-list">
            <span className="tag">Python</span>
            <span className="tag">ETL</span>
            <span className="tag">Maps</span>
            <span className="tag">Data Visualization</span>
          </div>
        </article>

        <article className="card">
          <h2>Personal Finance ETL Dashboard</h2>
          <p>
            Coming soon: an automated transaction-style pipeline that normalizes merchants, categorizes expenses, and
            publishes aggregated spending metrics.
          </p>
          <div className="tag-list">
            <span className="tag">API Pipeline</span>
            <span className="tag">Data Cleaning</span>
            <span className="tag">Dashboard</span>
          </div>
        </article>
      </div>
    </section>
  );
}