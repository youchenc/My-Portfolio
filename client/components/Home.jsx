import auth from "../lib/auth-helper.js";
import { Link } from 'react-router-dom';



function Home() {
  const projectsPath = auth.isAuthenticated() ? "/projects" : "/signin";

  return (
    <section id="home" className="hero">
      <div className="hero-text">
        <p className="eyebrow">HEALTHCARE × TECHNOLOGY</p>

        <h1>
          Hello, I'm <span>Youchen</span>.
        </h1>

        <h2>Exploring new possibilities through technology.</h2>

        <p className="hero-description">
          With a background in healthcare and a growing passion for technology,
          I am building my skills in programming, web development, data, and
          AI while creating practical projects along the way.
        </p>

        <div className="hero-buttons">
          <Link
            className="button primary"
            to={auth.isAuthenticated() ? "/projects" : "/signin"}
            state={!auth.isAuthenticated() ? { from: { pathname: "/projects" } } : undefined}
          >
            View My Projects
          </Link>

          <Link
            className="button secondary"
            to={auth.isAuthenticated() ? "/about" : "/signin"}
            state={!auth.isAuthenticated() ? { from: { pathname: "/about" } } : undefined}
          >
            About Me
          </Link>
        </div>
      </div>

      <div className="hero-card">
        <div className="avatar">YC</div>
        <p>Healthcare → Technology</p>
        <small>Learning • Building • Growing</small>
      </div>
    </section>
  );
}

export default Home;
