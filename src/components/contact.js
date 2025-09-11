// src/pages/Contact.js
import React, { useState } from "react";
import "../styles/contact.css";

const Contact = () => {
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    const form = e.target;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
        setTimeout(() => setStatus(""), 5000); // Clear success after 5s
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <div className="contact-container">
      {/* Hero Banner */}
      <section className="contact-hero">
        <h1>Let’s Work Together 🤝</h1>
        <p>
          Have a project in mind? Want to collaborate? Or just say hi?
          <br />
          I’d love to hear from you — drop me a message below!
        </p>
      </section>

      {/* Contact Form + Info */}
      <section className="contact-content">
        <div className="contact-info">
          <h2>📬 Get In Touch</h2>
          <p>
            I respond to all messages within 24–48 hours. Whether it’s freelance work, mentorship, collabs, or just tech talk — I’m here for it.
          </p>

          <div className="contact-methods">
            <div className="method-item">
              <div className="method-icon">📧</div>
              <div>
                <h3>Email</h3>
                <a href="mailto:yourname@example.com">yourname@example.com</a>
              </div>
            </div>
            <div className="method-item">
              <div className="method-icon">☕</div>
              <div>
                <h3>Coffee Chat</h3>
                <p>Open to virtual coffee meetings! Let me know in your message.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-wrapper">
          <h2>📨 Send Me a Message</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
              />
            </div>
            <div className="form-group">
              <input
                type="text"
                name="subject"
                placeholder="Subject (e.g., Project, Collab, Mentorship)"
                required
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                rows="6"
                placeholder="Tell me about your project, idea, or just say hello 😊"
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="submit-btn"
              disabled={status === "sending"}
            >
              {status === "sending"
                ? "Sending..."
                : status === "success"
                ? "✅ Sent — Thank You!"
                : "Send Message →"}
            </button>

            {status === "error" && (
              <p className="error-message">
                ❌ Oops! Something went wrong. Try again or email me directly.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* CTA Section */}
      <section className="contact-cta">
        <h2>Prefer to Email Directly? 📩</h2>
        <p>Click below to open your email app with a pre-filled message.</p>
        <a
          href="mailto:yourname@example.com?subject=Let's Connect!&body=Hi Aisha,%0D%0A%0D%0AI found your portfolio and would love to chat about...%0D%0A%0D%0ABest,%0D%0A"
          className="cta-button"
        >
          ✉️ yourname@example.com
        </a>
      </section>
    </div>
  );
};

export default Contact;