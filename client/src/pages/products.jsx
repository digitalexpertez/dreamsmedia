import { ArrowUpRight, Building2, House, Trees } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";

const categories = [
  {
    title: "Doors",
    photo: "photo-1600607687939-ce8a6c25118c",
    icon: House,
    description:
      "WPC, PVC, designer and customised doors for homes and commercial spaces.",
  },
  {
    title: "Door Frames",
    photo: "photo-1600210492486-724fe5c67fb0",
    icon: Building2,
    description:
      "Wooden and WPC door frames to complete your installation with a clean finish.",
  },
  {
    title: "MDF Boards",
    photo: "photo-1618221195710-dd6b41faaea6",
    icon: Building2,
    description:
      "Versatile MDF boards for interior fit-outs, furniture and finishing work.",
  },
  {
    title: "HDF Boards",
    photo: "photo-1616486338812-3dadae4b4ace",
    icon: Building2,
    description:
      "Durable HDF boards for projects that need a smooth, hard-wearing surface.",
  },
  {
    title: "Flooring",
    photo: "photo-1600566753086-00f18fb6b3ea",
    icon: Trees,
    description:
      "Wooden flooring and LVT flooring selected for residential and commercial interiors.",
  },
  {
    title: "Wall Panels",
    photo: "photo-1600210492486-724fe5c67fb0",
    icon: House,
    description:
      "Decorative wall panels to bring texture and a finished look to interior spaces.",
  },
  {
    title: "WPC Boards",
    photo: "photo-1600607687939-ce8a6c25118c",
    icon: Building2,
    description:
      "WPC boards for practical interior and construction applications.",
  },
  {
    title: "Ceiling Panels",
    photo: "photo-1600566753190-17f0baa2a6c3",
    icon: House,
    description:
      "Ceiling panel options to complete residential and commercial interiors.",
  },
];

const doorCollections = [
  {
    title: "WPC Doors",
    detail: "Waterproof · termite resistant",
    photo: "photo-1600607687939-ce8a6c25118c",
  },
  {
    title: "PVC Doors",
    detail: "Affordable · durable · easy care",
    photo: "photo-1600210492486-724fe5c67fb0",
  },
  {
    title: "Designer Doors",
    detail: "Modern profiles · elegant finishes",
    photo: "photo-1600566753086-00f18fb6b3ea",
  },
  {
    title: "Customized Doors",
    detail: "Made to suit your requirements",
    photo: "photo-1600607687920-4e2a09cf159d",
  },
];

const manufacturingItems = [
  {
    title: "School Bench Desks",
    slug: "school-bench-desks",
    photo: "photo-1598300056393-4aac492f4344",
    description:
      "Purposeful seating for shared, residential and commercial spaces.",
  },
  {
    title: "Doors",
    slug: "doors",
    photo: "photo-1600607687920-4e2a09cf159d",
    description:
      "Interior door options made for everyday use and varied project needs.",
  },
  {
    title: "Furniture",
    slug: "furniture",
    photo: "photo-1616486338812-3dadae4b4ace",
    description:
      "Furniture pieces to bring comfort and function into your space.",
  },
  {
    title: "Windows",
    slug: "windows",
    photo: "photo-1600607687939-ce8a6c25118c",
    description:
      "Window solutions manufactured for everyday use across homes and projects.",
  },
];

export default function Products() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.main
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
    >
      <section className="inner-hero">
        <p className="eyebrow">
          <span className="eyebrow-line" /> PRODUCTS &amp; MATERIALS
        </p>
        <h1>
          Find the right
          <br />
          <em>finish for your vision.</em>
        </h1>
        <p>
          Explore our distribution range of doors, boards, flooring and interior
          panels, alongside products made by DREAMS MEDIA.
        </p>
      </section>
      <section className="section product-page-grid">
        <div
          className="door-collections-heading product-range-heading"
          id="product-boards-panels"
        >
          <div>
            <p className="section-kicker">DREAMS MEDIA / DISTRIBUTION</p>
            <h2>
              Distribution <em>product range.</em>
            </h2>
          </div>
          <p>
            Browse the materials and finishes available through our distribution
            range.
          </p>
        </div>
        {categories.map((item, index) => (
          <motion.article
            className="catalogue-card"
            id={`product-${item.title.toLowerCase().replaceAll(" ", "-")}`}
            key={item.title}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reduceMotion ? 0 : 0.4,
              delay: reduceMotion ? 0 : (index % 4) * 0.06,
            }}
          >
            <img
              src={`https://images.unsplash.com/${item.photo}?auto=format&fit=crop&w=1000&q=85`}
              alt={`${item.title} in Ranchi`}
            />
            <div>
              <p className="section-kicker">DISTRIBUTION RANGE</p>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
              <Link className="underlined-link" to="/contact">
                Enquire about this <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.article>
        ))}
      </section>
      <section className="door-collections-section" id="door-collections">
        <div className="door-collections-inner">
          <div className="door-collections-heading">
            <div>
              <p className="section-kicker">DREAMS MEDIA / DOORS</p>
              <h2>
                Explore our <em>door collections.</em>
              </h2>
            </div>
            <p>
              Browse the styles below and ask our team for current designs,
              finishes, sizes and availability.
            </p>
          </div>
          <div className="door-collections-grid">
            {doorCollections.map(({ title, detail, photo }, index) => (
              <motion.article
                className="door-collection-card"
                id={`door-${title.toLowerCase().replaceAll(" ", "-")}`}
                key={title}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                  delay: reduceMotion ? 0 : index * 0.06,
                }}
              >
                <img
                  src={`https://images.unsplash.com/${photo}?auto=format&fit=crop&w=900&q=82`}
                  alt={`${title} collection inspiration`}
                  loading="lazy"
                />
                <div>
                  <span>{detail}</span>
                  <h3>{title}</h3>
                  <Link className="underlined-link" to="/contact">
                    Enquire about this door <ArrowUpRight size={15} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
          <p className="door-collections-note">
            Images are for style inspiration. Ask DREAMS MEDIA for actual
            product photos, specifications and current catalogue availability.
          </p>
        </div>
      </section>
      <section
        className="manufacturing-catalogue-section"
        id="manufacturing-products"
      >
        <div className="manufacturing-catalogue-inner">
          <div className="door-collections-heading">
            <div>
              <p className="section-kicker">DREAMS MEDIA / MANUFACTURING</p>
              <h2>
                Made for <em>everyday spaces.</em>
              </h2>
            </div>
            <p>
              Explore our manufacturing range. Contact us for product details
              and current availability.
            </p>
          </div>
          <div className="manufacturing-catalogue-grid">
            {manufacturingItems.map(
              ({ title, slug, photo, description }, index) => (
                <motion.article
                  className="manufacturing-catalogue-card"
                  id={`manufacturing-${slug}`}
                  key={title}
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.4,
                    delay: reduceMotion ? 0 : index * 0.06,
                  }}
                >
                  <img
                    src={`https://images.unsplash.com/${photo}?auto=format&fit=crop&w=900&q=82`}
                    alt={`${title} manufacturing range`}
                    loading="lazy"
                  />
                  <div>
                    <p className="section-kicker">MANUFACTURING RANGE</p>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <Link className="underlined-link" to="/contact">
                      Request details <ArrowUpRight size={15} />
                    </Link>
                  </div>
                </motion.article>
              ),
            )}
          </div>
        </div>
      </section>
      <section className="eco-callout">
        <div>
          <Building2 />
          <div>
            <h2>Looking for a product recommendation?</h2>
            <p>
              Tell us about your project and our team can help you explore
              product options and availability.
            </p>
          </div>
        </div>
        <Link className="button button-dark" to="/contact">
          Ask our team <ArrowUpRight size={16} />
        </Link>
      </section>
      <p className="catalogue-disclaimer">
        Product specifications and availability can vary. Contact DREAMS MEDIA
        for current catalogue details and product guidance.
      </p>
    </motion.main>
  );
}
