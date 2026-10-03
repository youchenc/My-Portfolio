function Education() {
  return (
    <section id="education" className="section section-alt">
      <div className="section-heading">
        <p className="eyebrow">EDUCATION</p>
        <h2>What I'm learning now</h2>
      </div>

      <div className="timeline">
        <article className="timeline-item">
          <div className="timeline-dot"></div>
          <div>
            <span className="date">CURRENT</span>
            <h3>Technology & Programming Studies</h3>
            <p>
              Developing practical skills in web application development,
              programming, databases, systems, networking, data visualization,
              and software development.
            </p>
          </div>
        </article>

        <article className="timeline-item">
          <div className="timeline-dot"></div>
          <div>
            <span className="date">PREVIOUS</span>
            <h3>Healthcare Background</h3>
            <p>
              Experience working with healthcare information, medical data,
              project coordination, reports, and information systems.
            </p>
          </div>
        </article>

        <article className="timeline-item">
          <div className="timeline-dot"></div>
          <div>
            <span className="date">ONGOING</span>
            <h3>Continuous Learning</h3>
            <p>
              Building projects and strengthening skills through coursework,
              hands-on practice, and independent learning.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Education;
