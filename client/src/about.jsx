function About() {
  return (
    <section id="about" className="section">
      <div className="section-heading-about">
        <div>
          <p className="eyebrow">ABOUT ME</p>
          <h2>A journey from healthcare to technology.</h2>
        </div>
        <div className="profile-container">
          <img src="/MyProjects/profile.jpg" alt="Profile" className="profile-image" />
          <p>Youchen Cheng</p>
        </div>
      </div>

      <div className="about-grid">
        <div>
          <p>
            Before transitioning into technology, my professional background
            was in healthcare. I worked with medical information, data systems,
            project coordination, and information that needed to be accurate
            and carefully managed.
          </p>

          <p>
            Today, I am expanding my knowledge in programming and web
            application development. I enjoy the feeling of creating something
            with code and seeing it actually work.
          </p>

          <p>
            My goal is to combine my healthcare experience with technology,
            especially in areas such as healthcare data, web applications,
            visualization, and AI.
          </p>
          <p><a href="/public/Resume_YC.pdf" target="_blank" rel="noopener noreferrer">See My Resume</a></p>
        </div>

        <div className="info-card">
          <h3>What I'm interested in</h3>
          <ul>
            <li>Web Application Development</li>
            <li>Healthcare Technology</li>
            <li>Data & Visualization</li>
            <li>Artificial Intelligence in Healthcare</li>
            <li>Learning New Technologies</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
