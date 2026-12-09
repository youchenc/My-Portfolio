  import React, { useState } from "react";
  import {
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
  } from "@mui/material";
  import { create } from "../contact/api-contact.js";

  function Contact() {
  //Variable to hold form data
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    error: "",
  });

  const [open, setOpen] = useState(false);
  
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormData((previous) => ({ ...previous, error: "" }));

    const contact = {
      name: formData.name,
      email: formData.email,
      message: formData.message,
    };

    try {
      await create(contact);
      setFormData({ name: "", email: "", message: "", error: "" });
      setOpen(true);
    } catch (error) {
      setFormData((previous) => ({ ...previous, error: error.message }));
    }
  };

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
      {formData.error && <p role="alert">{formData.error}</p>}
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
        required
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
        required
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
        required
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

    <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Message Sent</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Thank you for reaching out! Your message has been submitted.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button color="primary" autoFocus variant="contained" onClick={handleClose}>
            OK
          </Button>
        </DialogActions>
      </Dialog>
    </section>
  );
}

export default Contact;
