import { ArrowRight, Compass } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.main
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
    >
      <section className="inner-hero">
        <p className="eyebrow">
          <span className="eyebrow-line" /> ABOUT DREAMS MEDIA
        </p>
        <h1>
          Building better
          <br />
          <em>spaces, together.</em>
        </h1>
        <p>
          Manufacturers, distributors and interior partners—helping you bring
          considered spaces to life in Ranchi.
        </p>
      </section>
      <section className="about-story section">
        <div className="about-photo">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
            alt="Interior with warm natural finishes"
          />
        </div>
        <div>
          <div className="section-kicker">OUR APPROACH</div>
          <h2>
            One team. A more
            <br />
            <em>connected process.</em>
          </h2>
          <p>
            DREAMS MEDIA works across interior product manufacturing,
            distribution and interiors. Bringing these capabilities together
            means builders can have one conversation about products, supply and
            the finished space.
          </p>
          <p>
            Based in Upper Bazar, Ranchi, our team is here to understand your
            project, help you explore options and connect you with the right
            next step.
          </p>
          <div className="about-owner">
            <span className="owner-monogram">AM</span>
            <span>
              <strong>Mr. Atul</strong>
              <small>Contact person · DREAMS MEDIA</small>
            </span>
          </div>
          <Link className="underlined-link" to="/contact">
            Talk to our team <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <section className="values-section">
        <div className="section-kicker">WHAT GUIDES US</div>
        <div className="values-grid">
          <motion.article
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: reduceMotion ? 0 : 0.4 }}
          >
            <span>01</span>
            <h3>Useful by design</h3>
            <p>
              Products and solutions should work for real project needs, not
              just look good in a catalogue.
            </p>
          </motion.article>
          <motion.article
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: reduceMotion ? 0 : 0.4,
              delay: reduceMotion ? 0 : 0.08,
            }}
          >
            <span>02</span>
            <h3>Better choices</h3>
            <p>
              We welcome conversations about eco-friendly options and more
              mindful material decisions.
            </p>
          </motion.article>
          <motion.article
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: reduceMotion ? 0 : 0.4,
              delay: reduceMotion ? 0 : 0.16,
            }}
          >
            <span>03</span>
            <h3>Built on partnership</h3>
            <p>
              Builders deserve responsive product and interior support
              throughout their project journey.
            </p>
          </motion.article>
        </div>
      </section>
      <section className="about-cta">
        <Compass />
        <p>Let’s talk about your next project</p>
        <Link className="button button-light" to="/contact">
          Get in touch <ArrowRight size={17} />
        </Link>
      </section>
    </motion.main>
  );
}
