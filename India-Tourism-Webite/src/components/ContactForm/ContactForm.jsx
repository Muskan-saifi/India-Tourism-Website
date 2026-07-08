import { useState } from 'react';
import './ContactForm.css';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    alert('Your message has been submitted successfully!');

    setFormData({
      name: '',
      email: '',
      message: ''
    });
  };

  return (
    <section className="contact-container">
      <h2 className="contact-title">Contact Us</h2>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label className="contact-label" htmlFor="name">
          Name
        </label>

        <input
          className="contact-input"
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label className="contact-label" htmlFor="email">
          Email
        </label>

        <input
          className="contact-input"
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label className="contact-label" htmlFor="message">
          Message
        </label>

        <textarea
          className="contact-textarea"
          id="message"
          name="message"
          rows="4"
          value={formData.message}
          onChange={handleChange}
          required
        />

        <button className="contact-submit-button" type="submit">
          Submit
        </button>
      </form>
    </section>
  );
}

export default ContactForm;