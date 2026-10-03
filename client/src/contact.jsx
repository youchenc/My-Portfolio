  import React, { useState } from "react";
  import { useNavigate } from "react-router-dom";

  function Contact() {
  //Variable to hold form data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    alert(
      `Name: ${formData.name}, Email: ${formData.email}, Message: ${formData.message}`
    );

    navigate("/");
  };

  const navigate = useNavigate();

  return (
    <section id="contact" className="section contact">
      <div className="section-heading">
        <p className="eyebrow">CONTACT</p>
        <h2>Let's connect.</h2>
        <p>
          I'm always interested in learning, building new projects, and
          exploring new possibilities.
        </p>
      </div>



      <div className="contact-card">
        <p>Get in touch with me!</p>

    <form onSubmit={handleSubmit} className="multiple">
      <label className="multiple__text" htmlFor="name">
        Name
      </label>
      <input
        type="text"
        id="name"
        className="multiple__input"
        name="name"
        value={formData.name}
        onChange={handleChange}
      />
      <label className="multiple__text" htmlFor="email">
        Email
      </label>
      <input
        type="email"
        id="email"
        className="multiple__input"
        name="email"
        value={formData.email}
        onChange={handleChange}
      />
      <label className="multiple__text" htmlFor="message">
        Message
      </label>
      <textarea
        id="message"
        className="multiple__textarea"
        name="message"
        value={formData.message}
        onChange={handleChange}
      />
      <button className="multiple__button" type="submit">
        Submit
      </button>
    </form>

      </div>



      <div className="contact-card">

        <p>Want to see more of my work?</p>

        <div className="contact-links">
          <a href="mailto:chengyouchen2@gmail.com">Email Me</a>
          <a href="https://github.com/youchenc/My-Portfolio.git" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/youchen-c-4327233b8" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
