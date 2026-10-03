// Variable to hold project data
const skills = [
  { name: "React", level: "Learning" },
  { name: "JavaScript", level: "Learning" },
  { name: "HTML / CSS", level: "Developing" },
  { name: "Python", level: "Developing" },
  { name: "C#", level: "Developing" },
  { name: "Databases / SQL", level: "Developing" },
  { name: "Tableau", level: "Developing" },
  { name: "Healthcare Data", level: "Experience" },
  { name: "AI in Healthcare", level: "Academic Projects" }
];

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section-heading">
        <p className="eyebrow">SKILLS</p>
        <h2>Technologies & areas I'm exploring</h2>
      </div>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <h3>{skill.name}</h3>
            <span>{skill.level}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
