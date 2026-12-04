import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";

const images = [
  ["photo-1600210492486-724fe5c67fb0", "Living spaces", "INTERIORS"],
  ["photo-1600607687939-ce8a6c25118c", "Natural light & texture", "INTERIORS"],
  ["photo-1600566753086-00f18fb6b3ea", "Contemporary details", "MATERIALS"],
  ["photo-1600210491369-e753d80a41f3", "A place to unwind", "RESIDENTIAL"],
];

export default function Portfolio() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.main
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
    >
      <section className="inner-hero">
        <p className="eyebrow">
          <span className="eyebrow-line" /> PORTFOLIO / GALLERY
        </p>
        <h1>
          Spaces that tell
          <br />
          <em>their own story.</em>
        </h1>
        <p>
          A preview of the styles and material conversations that inspire our
          work.
        </p>
      </section>
      <section className="section gallery-grid">
        {images.map(([photo, title, category], index) => (
          <motion.article
            className="gallery-card"
            key={title}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reduceMotion ? 0 : 0.4,
              delay: reduceMotion ? 0 : index * 0.07,
            }}
          >
            <img
              src={`https://images.unsplash.com/${photo}?auto=format&fit=crop&w=1100&q=85`}
              alt={title}
            />
            <div>
              <span>{category}</span>
              <h2>{title}</h2>
              <ArrowUpRight />
            </div>
          </motion.article>
        ))}
      </section>
      <div className="portfolio-note">
        <p>
          These images are for visual inspiration. DREAMS MEDIA project
          photographs and portfolio details can be added when provided.
        </p>
        <Link className="underlined-link" to="/contact">
          Share a project brief <ArrowUpRight size={16} />
        </Link>
      </div>
    </motion.main>
  );
}
