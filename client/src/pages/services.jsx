import {
  ArrowRight,
  Building2,
  Factory,
  House,
  Hotel,
  Truck,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";

const services = [
  {
    no: "01",
    title: "Manufacturing",
    icon: Factory,
    copy: "Interior product manufacturing for projects that need considered materials and dependable coordination. Share your requirements and our team can guide you through the available range.",
  },
  {
    no: "02",
    title: "Distribution",
    icon: Truck,
    copy: "Interior product distribution and supplier support for builders. We help make it easier to discuss product options, requirements and supply for your project.",
  },
  {
    no: "03",
    title: "Interiors",
    icon: House,
    copy: "Interior solutions that bring product choices and the needs of a space together. Tell us about your site, design direction and goals to start a conversation.",
  },
];

const interiorSolutions = [
  {
    id: "residential-interiors",
    title: "Residential interiors",
    icon: House,
    copy: "Premium doors, frames and flooring for homes and apartments. Find practical options that complement the way your family lives.",
    spaces: "Homes · Apartments",
  },
  {
    id: "commercial-interiors",
    title: "Commercial interiors",
    icon: Building2,
    copy: "Durable, considered interior products for offices, schools, showrooms and other busy commercial environments. Tell us about your space and project schedule.",
    spaces: "Offices · Schools · Showrooms",
  },
  {
    id: "hospitality-interiors",
    title: "Hospitality & institutions",
    icon: Hotel,
    copy: "Interior solutions for hotels, restaurants, marriage halls and hospitals, with product choices tailored to each environment.",
    spaces: "Hotels · Restaurants · Marriage halls · Hospitals",
  },
];

export default function Services() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.main
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
    >
      <section className="inner-hero">
        <p className="eyebrow">
          <span className="eyebrow-line" /> OUR SERVICES
        </p>
        <h1>
          Practical support.
          <br />
          <em>Thoughtful spaces.</em>
        </h1>
        <p>
          From manufacturing and distribution to interior solutions, DREAMS
          MEDIA brings the pieces together.
        </p>
      </section>
      <section className="services-list section">
        {services.map(({ no, title, icon: Icon, copy }, index) => (
          <motion.article
            className="service-row"
            key={no}
            initial={reduceMotion ? false : { opacity: 0, x: -14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: reduceMotion ? 0 : 0.4,
              delay: reduceMotion ? 0 : index * 0.07,
            }}
          >
            <span className="service-no">{no}</span>
            <span className="service-row-icon">
              <Icon />
            </span>
            <div>
              <h2>{title}</h2>
              <p>{copy}</p>
            </div>
            <Link to="/contact" aria-label={`Enquire about ${title}`}>
              <ArrowRight />
            </Link>
          </motion.article>
        ))}
      </section>
      <section
        className="interior-solutions-catalogue"
        aria-labelledby="interior-solutions-title"
      >
        <div className="interior-solutions-inner">
          <div className="section-kicker">
            INTERIOR SOLUTIONS / WHO WE SERVE
          </div>
          <h2 id="interior-solutions-title">
            Find the right fit <em>for your space.</em>
          </h2>
          <div className="interior-solutions-grid">
            {interiorSolutions.map(
              ({ id, title, icon: Icon, copy, spaces }, index) => (
                <motion.article
                  className="interior-solution-card"
                  id={id}
                  key={id}
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.4,
                    delay: reduceMotion ? 0 : index * 0.08,
                  }}
                >
                  <span className="interior-solution-icon">
                    <Icon size={22} />
                  </span>
                  <p className="section-kicker">{spaces}</p>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  <Link to="/contact" aria-label={`Enquire about ${title}`}>
                    Discuss your requirements <ArrowRight size={15} />
                  </Link>
                </motion.article>
              ),
            )}
          </div>
        </div>
      </section>
      <section className="service-bottom">
        <div className="section-kicker">LET’S GET STARTED</div>
        <h2>
          Tell us what you’re
          <br />
          <em>working on.</em>
        </h2>
        <p>Share a few details and our team will get back to you.</p>
        <Link className="button button-dark" to="/contact">
          Make an enquiry <ArrowRight size={17} />
        </Link>
      </section>
    </motion.main>
  );
}
