// Variable to hold project data
const services = [
  {
    number: "01",
    title: "Web Development",
    text: "Building responsive websites and learning modern web application development with React and JavaScript."
  },
  {
    number: "02",
    title: "Healthcare Technology",
    text: "Bringing a healthcare perspective to technology projects involving medical information, workflows, and digital systems."
  },
  {
    number: "03",
    title: "Data Visualization",
    text: "Turning healthcare and other datasets into understandable visualizations and dashboards."
  },
  {
    number: "04",
    title: "Technology Projects",
    text: "Developing practical programming projects while continuing to expand my technical skills."
  }
];

function Services() {
  return (
    <section id="services" className="section">
      <div className="section-heading">
        <p className="eyebrow">SERVICES</p>
        <h2>How I can contribute</h2>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <article className="service-card" key={service.number}>
            <span>{service.number}</span>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Services;
