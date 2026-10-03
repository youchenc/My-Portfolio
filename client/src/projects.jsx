import { Link } from 'react-router-dom';

// Variable to hold project data
const projects = [
  {
    title: "Grandma's Kitchen",
    category: "Web Development",
    image: "/MyProjects/grandmas_kitchen.png",
    description:
      "A web project using HTML, CSS, and JavaScript, with search functionality and a focus on creating a practical user experience.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Ontario Health Data Visualization",
    category: "Data Visualization",
    image: "/MyProjects/ontario_health_data.png",
    description:
      "A Tableau project exploring nursing data in Ontario, including regional comparisons, nurse types, age groups, gender, and yearly trends.",
    tags: ["Tableau", "Healthcare Data", "Visualization"],
  },
  {
    title: "AI in Canadian Healthcare",
    category: "AI / Healthcare",
    image: "/MyProjects/ai_in_canadian_healthcare.png",
    description:
      "Academic research exploring how AI can support clinical decision-making and healthcare workflows in Canada.",
    tags: ["AI", "Healthcare", "Research"],
  },
  {
    title: "More Projects Coming",
    category: "Programming",
    image: "/MyProjects/upload_later.png",
    description:
      "This space is ready for future React, Python, C#, database, networking, and other school projects.",
    tags: ["React", "Python", "C#", "Database"],
  }
];

function Projects() {
  return (
    <section id="projects" className="section section-alt">
      <div className="section-heading">
        <p className="eyebrow">PROJECTS</p>
        <h2>Things I've built and explored</h2>
        <p>
          This section can grow with me. More screenshots, GitHub links,
          project descriptions, and live demos can be added later.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>

            <img
              src={project.image}
              alt={project.title}
              className="project-image"
            />

            <div className="project-content">
              <span className="project-category">{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <Link className="project-link" to="/contact">View project →</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
