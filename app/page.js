
"use client";

import { useState } from "react";

export default function Home() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.target.reset();
  }

  return (
    <main className="container">
      <div className="contact-form">
        <h1>Contact Us</h1>
        <p>We would love to hear from you!</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            placeholder="Enter your name"
            required
          />

          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            required
          />

          <label htmlFor="subject">Subject</label>
          <input
            id="subject"
            type="text"
            placeholder="Enter subject"
            required
          />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            placeholder="Write your message"
            rows={4}
            required
          />

          <button type="submit">Send Message</button>

          {submitted && (
            <p className="success-message">
              Form submitted successfully!
            </p>
          )}
        </form>
      </div>
    </main>
  );
}
