import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  CircleDollarSign,
  ClipboardCheck,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";

const insights = [
  {
    icon: MapPin,
    label: "MATERIAL PLANNING",
    title: "Choose finishes with the whole room in mind",
    copy: "A finish works best as part of a palette. Consider light, neighbouring materials, maintenance and how the space will be used before you finalise a product.",
  },
  {
    icon: CircleDollarSign,
    label: "MINDFUL MATERIALS",
    title: "Questions to ask about eco-friendly products",
    copy: "Ask for clear product information, composition and available certifications. The right choice depends on your project requirements and verifiable product details.",
  },
  {
    icon: ClipboardCheck,
    label: "BUILDER’S CHECKLIST",
    title: "Bring these details to a product discussion",
    copy: "Room measurements, intended use, preferred look, quantity estimates and project timelines help your supplier recommend relevant options faster.",
  },
];

export default function Blog() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.main
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
    >
      <section className="inner-hero">
        <p className="eyebrow">
          <span className="eyebrow-line" /> THE DREAMS MEDIA JOURNAL
        </p>
        <h1>
          Ideas for better
          <br />
          <em>built spaces.</em>
        </h1>
        <p>
          Notes on interior products, material choices and the details that make
          a space feel right.
        </p>
      </section>
      <section className="journal-section section">
        <div className="journal-feature">
          <div className="journal-feature-copy">
            <div className="section-kicker">FIELD NOTES / 01</div>
            <h2>
              Start with the
              <br />
              <em>way it needs to work.</em>
            </h2>
            <p>
              For builders, choosing an interior product is part of solving a
              bigger brief. Start with how a space will be used, then narrow
              down look, finish and care requirements.
            </p>
            <Link className="underlined-link" to="/contact">
              Discuss your material needs <ArrowRight size={16} />
            </Link>
          </div>
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85"
            alt="Warm natural textures in a considered interior"
          />
        </div>
        <div className="journal-list-heading">
          <div>
            <div className="section-kicker">PRACTICAL IDEAS</div>
            <h2>
              Notes for your <em>next project.</em>
            </h2>
          </div>
          <span>DESIGN · MATERIALS · BUILDING</span>
        </div>
        <div className="journal-grid">
          {insights.map(({ icon: Icon, label, title, copy }, index) => (
            <motion.article
              className="journal-card"
              key={title}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: reduceMotion ? 0 : 0.4,
                delay: reduceMotion ? 0 : index * 0.08,
              }}
            >
              <div className="journal-card-top">
                <span>
                  <Icon />
                </span>
                <span>0{index + 1}</span>
              </div>
              <div className="section-kicker">{label}</div>
              <h3>{title}</h3>
              <p>{copy}</p>
              <Link
                to="/contact"
                aria-label={`Ask DREAMS MEDIA about ${title}`}
              >
                Ask our team <ArrowUpRight size={15} />
              </Link>
            </motion.article>
          ))}
        </div>
        <p className="journal-note">
          General project guidance only. Product specifications, sustainability
          claims and suitability should always be verified against the product
          information supplied by the manufacturer.
        </p>
      </section>
    </motion.main>
  );
}
