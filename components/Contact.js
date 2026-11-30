
"use client";

import { useState } from "react";
import Reveal from "./Reveal";

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [formMessage, setFormMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;

    if (sending) return;

    setSending(true);
    setFormMessage("");
    setMessageType("");

    // Get values directly from form elements
    const data = {
      name: form.elements.namedItem("name")?.value?.trim() || "",
      email: form.elements.namedItem("email")?.value?.trim() || "",
      subject: form.elements.namedItem("subject")?.value?.trim() || "",
      phone: form.elements.namedItem("phone")?.value?.trim() || "",
      message: form.elements.namedItem("message")?.value?.trim() || "",
    };

    console.log("Submitting contact data:", data);

    // Frontend validation
    if (!data.name || !data.email || !data.message) {
      setFormMessage("Please fill all required fields.");
      setMessageType("error");
      setSending(false);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      setFormMessage("Please enter a valid email address.");
      setMessageType("error");
      setSending(false);
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      console.log("API response:", result);

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to send your message."
        );
      }

      form.reset();

      setFormMessage(
        "Thank you! Your message has been sent successfully."
      );
      setMessageType("success");

    } catch (error) {
      console.error("Contact form error:", error);

      setFormMessage(
        error.message || "Unable to send your message. Please try again."
      );
      setMessageType("error");

    } finally {
      setSending(false);
    }
  };

  return (
    <section
      className="section contact"
      id="contact"
      data-testid="contact-section"
    >
      <div className="container contact-grid">

        {/* Contact Information */}
        <Reveal className="reveal">
          <span className="sub">Contact Us</span>

          <h2 className="title">
            Let’s Build Something <i>Remarkable</i>
          </h2>

          <ul className="contact-info">
            <li>
              <span>Phone</span>
              <a href="tel:+919050940303">
                +91-90509-40303
              </a>
            </li>

            <li>
              <span>Email</span>
              <a href="mailto:vikaskaith2011@gmail.com">
                vikaskaith2011@gmail.com
              </a>
            </li>

            <li>
              <span>Address</span>
              <p>Karnal, Haryana</p>
            </li>
          </ul>
        </Reveal>

        {/* Contact Form */}
        <Reveal
          as="form"
          className="contact-form reveal"
          id="contactForm"
          onSubmit={handleSubmit}
        >
          <div className="row">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              autoComplete="name"
              required
              disabled={sending}
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              autoComplete="email"
              required
              disabled={sending}
            />
          </div>

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            disabled={sending}
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            autoComplete="tel"
            disabled={sending}
          />

          <textarea
            rows="5"
            name="message"
            placeholder="Your Message"
            required
            disabled={sending}
          />

          <button
            type="submit"
            className="btn-duo solid"
            disabled={sending}
          >
            <span className="ico">↗</span>

            <span className="lbl">
              {sending ? "Sending..." : "Send Message"}
            </span>
          </button>

          <p
            className="form-note"
            id="formNote"
            aria-live="polite"
            style={{
              color:
                messageType === "success"
                  ? "#22c55e"
                  : messageType === "error"
                  ? "#ef4444"
                  : "inherit",
            }}
          >
            {formMessage}
          </p>
        </Reveal>

      </div>
    </section>
  );
}
