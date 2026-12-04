import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

const phone = "919162711976";
const address =
  "Near Vishnu Talkies Lane, near Retreat Continental hotel, Upper Bazar, Ranchi - 834001";

export default function Contact() {
  const reduceMotion = useReducedMotion();
  const [form, setForm] = useState({ name: "", phone: "", project: "" });
  const handleSubmit = (event) => {
    event.preventDefault();
    const message = `Hello DREAMS MEDIA, my name is ${form.name}. My phone number is ${form.phone}. Project enquiry: ${form.project}`;
    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };
  const update = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value });

  return (
    <motion.main
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
    >
      <section className="inner-hero contact-hero">
        <p className="eyebrow">
          <span className="eyebrow-line" /> CONTACT DREAMS MEDIA
        </p>
        <h1>
          Your next project
          <br />
          <em>starts with a hello.</em>
        </h1>
        <p>
          Tell us what you’re building. Mr. Atul and the team will be happy to
          hear from you.
        </p>
      </section>
      <section className="contact-layout section">
        <motion.div
          className="contact-details"
          initial={reduceMotion ? false : { opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reduceMotion ? 0 : 0.45 }}
        >
          <div className="section-kicker">GET IN TOUCH</div>
          <h2>
            We’re here to
            <br />
            <em>help you build.</em>
          </h2>
          <a className="contact-detail" href="tel:+919162711976">
            <span>
              <Phone />
            </span>
            <span>
              <small>Call us</small>
              <strong>+91 91627 11976</strong>
            </span>
          </a>
          <a
            className="contact-detail"
            href="https://wa.me/919162711976"
            target="_blank"
            rel="noreferrer"
          >
            <span>
              <MessageCircle />
            </span>
            <span>
              <small>WhatsApp</small>
              <strong>Chat with DREAMS MEDIA</strong>
            </span>
          </a>
          <a
            className="contact-detail"
            href="mailto:dreamsmediaranchi@gmail.com"
          >
            <span>
              <Mail />
            </span>
            <span>
              <small>Email</small>
              <strong>dreamsmediaranchi@gmail.com</strong>
            </span>
          </a>
          <div className="contact-detail">
            <span>
              <Clock3 />
            </span>
            <span>
              <small>Business hours</small>
              <strong>10:30 AM – 7:30 PM</strong>
            </span>
          </div>
          <div className="address-card">
            <MapPin />
            <div>
              <small>Visit us</small>
              <strong>{address}</strong>
              <a
                href="https://maps.google.com/?q=Near+Vishnu+Talkies+Lane+Upper+Bazar+Ranchi+834001"
                target="_blank"
                rel="noreferrer"
              >
                Open in Google Maps <ArrowRight size={14} />
              </a>
            </div>
          </div>
          <p className="second-address-note">
            A second address can be featured here once the location details are
            shared.
          </p>
        </motion.div>
        <motion.form
          className="enquiry-form"
          onSubmit={handleSubmit}
          initial={reduceMotion ? false : { opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: reduceMotion ? 0 : 0.45,
            delay: reduceMotion ? 0 : 0.08,
          }}
        >
          <div className="section-kicker">PROJECT ENQUIRY</div>
          <h2>Let’s talk details.</h2>
          <p>Fill this in and continue the conversation with us on WhatsApp.</p>
          <label>
            Your name
            <input
              name="name"
              autoComplete="name"
              value={form.name}
              onChange={update}
              placeholder="e.g. Priya Sharma"
              required
            />
          </label>
          <label>
            Phone number
            <input
              name="phone"
              autoComplete="tel"
              type="tel"
              value={form.phone}
              onChange={update}
              placeholder="Your contact number"
              required
            />
          </label>
          <label>
            Tell us about your project
            <textarea
              name="project"
              value={form.project}
              onChange={update}
              placeholder="Products, interiors, project timeline…"
              rows="4"
              required
            />
          </label>
          <button className="button button-dark" type="submit">
            Send enquiry on WhatsApp <ArrowRight size={17} />
          </button>
          <small className="form-privacy">
            This opens WhatsApp with your message ready to send. No information
            is stored on this website.
          </small>
        </motion.form>
      </section>
    </motion.main>
  );
}
