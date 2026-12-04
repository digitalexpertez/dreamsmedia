import {
  ArrowRight,
  ArrowUpRight,
  Armchair,
  BadgeCheck,
  Building2,
  Check,
  Clock3,
  Factory,
  HeartPulse,
  Hotel,
  House,
  School,
  Store,
  Mail,
  MapPin,
  Phone,
  Ruler,
  ShieldCheck,
  Star,
  Truck,
  Utensils,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";

const products = [
  {
    title: "Doors",
    slug: "doors",
    image: "photo-1600607687939-ce8a6c25118c",
    icon: House,
    copy: "A versatile range for homes, hospitality and commercial spaces.",
    items: ["WPC Doors", "PVC Doors", "Designer Doors", "Customized Doors"],
  },
  {
    title: "Door Frames",
    slug: "door-frames",
    image: "photo-1600210492486-724fe5c67fb0",
    icon: Building2,
    copy: "A reliable, well-finished foundation for your door installation.",
    items: ["Wooden Door Frames", "WPC Door Frames"],
  },
  {
    title: "Flooring",
    slug: "flooring",
    image: "photo-1600566753086-00f18fb6b3ea",
    icon: Ruler,
    copy: "Comfortable, considered flooring for the spaces you use every day.",
    items: ["Wooden Flooring", "LVT Flooring"],
  },
  {
    title: "Boards & Panels",
    slug: "boards-panels",
    image: "photo-1618221195710-dd6b41faaea6",
    icon: Building2,
    copy: "Versatile board and panel options for interior projects.",
    items: [
      "MDF Boards",
      "HDF Boards",
      "WPC Boards",
      "Wall Panels",
      "Ceiling Panels",
    ],
  },
];

const coreSpecialities = [
  {
    title: "Institutional Furniture",
    image: "photo-1580582932707-520aed937b7b",
    copy: "Durable furniture for schools, colleges, offices and institutes.",
  },
  {
    title: "Commercial Space Furniture",
    image: "photo-1497366754035-f200968a6e72",
    copy: "Furniture for offices, showrooms, retail and restaurants.",
  },
  {
    title: "Customised Doors",
    image: "photo-1600607687920-4e2a09cf159d",
    copy: "Doors made to your size, design and finish.",
  },
  {
    title: "Residential Modular Furniture",
    image: "photo-1600566753086-00f18fb6b3ea",
    copy: "Modular kitchens, wardrobes, TV units and storage.",
  },
];

const interiorProjects = [
  {
    title: "Home Interiors",
    image: "photo-1600210492486-724fe5c67fb0",
    copy: "Warm, considered interiors shaped around the way you live.",
  },
  {
    title: "Commercial Spaces",
    image: "photo-1441986300917-64674bd600d8",
    copy: "Polished, practical spaces for retail, offices and showrooms.",
  },
  {
    title: "Institutional Projects",
    image: "photo-1562774053-701939374585",
    copy: "Durable, welcoming environments for learning and community.",
  },
  {
    title: "Hospitality Interior Design",
    image: "photo-1566073771259-6a8506099945",
    copy: "Memorable interiors for hotels, restaurants and guest spaces.",
  },
];

const distributionCategories = [
  {
    title: "Doors",
    image: "photo-1600607687939-ce8a6c25118c",
    copy: "Designer wooden, WPC and PVC doors for every space.",
  },
  {
    title: "WPC Door Frames",
    image: "photo-1600607687920-4e2a09cf159d",
    copy: "Smooth-finished, dependable frames for a lasting fit.",
  },
  {
    title: "Flooring",
    image: "photo-1600566753086-00f18fb6b3ea",
    copy: "Warm wood-look and LVT flooring for everyday living.",
  },
  {
    title: "Boards",
    image: "photo-1618221195710-dd6b41faaea6",
    copy: "Versatile interior boards in a range of finishes.",
  },
  {
    title: "Wall Panels",
    image: "photo-1616486338812-3dadae4b4ace",
    copy: "Textured and decorative panels for feature walls.",
  },
  {
    title: "Ceiling Materials",
    image: "photo-1600210491369-e753d80a41f3",
    copy: "Finishing materials for thoughtful modern ceilings.",
  },
];

const interiors = [
  {
    title: "Residential",
    icon: House,
    copy: "Premium doors and flooring for homes and apartments.",
  },
  {
    title: "Office",
    icon: Building2,
    copy: "Practical, polished finishes for productive workspaces.",
  },
  {
    title: "Hotels",
    icon: Hotel,
    copy: "Welcoming materials and details for guest spaces.",
  },
  {
    title: "Restaurants",
    icon: Utensils,
    copy: "Distinctive finishes made for gathering and dining.",
  },
  {
    title: "Marriage Halls",
    icon: Armchair,
    copy: "Elegant, dependable solutions for special occasions.",
  },
  {
    title: "Hospitals",
    icon: HeartPulse,
    copy: "Durable, easy-care products for busy environments.",
  },
  {
    title: "Schools",
    icon: School,
    copy: "Hard-wearing interior products for classrooms and learning spaces.",
  },
  {
    title: "Showrooms",
    icon: Store,
    copy: "Polished finishes that help products and displays stand out.",
  },
];

const manufacturing = [
  [
    "School Bench Desks",
    "photo-1598300056393-4aac492f4344",
    "school-bench-desks",
  ],
  ["Doors", "photo-1600607687920-4e2a09cf159d", "doors"],
  ["Furniture", "photo-1616486338812-3dadae4b4ace", "furniture"],
  ["Windows", "photo-1600607687939-ce8a6c25118c", "windows"],
];

const doorCollection = [
  [
    "WPC Doors",
    "Waterproof · termite resistant",
    "photo-1600607687939-ce8a6c25118c",
  ],
  [
    "PVC Doors",
    "Affordable · durable · easy care",
    "photo-1600210492486-724fe5c67fb0",
  ],
  [
    "Designer Doors",
    "Modern profiles · elegant finishes",
    "photo-1600566753086-00f18fb6b3ea",
  ],
  [
    "Customized Doors",
    "Made to suit your requirements",
    "photo-1600607687920-4e2a09cf159d",
  ],
];

const gallery = [
  "photo-1600607687939-ce8a6c25118c",
  "photo-1600210492486-724fe5c67fb0",
  "photo-1600566753086-00f18fb6b3ea",
  "photo-1600607687920-4e2a09cf159d",
  "photo-1616486338812-3dadae4b4ace",
  "photo-1600210491369-e753d80a41f3",
  "photo-1600566753190-17f0baa2a6c3",
  "photo-1600607687939-ce8a6c25118c",
  "photo-1600210492486-724fe5c67fb0",
];

const reasons = [
  [
    Factory,
    "Manufacturer & distributor",
    "One dependable partner from product selection to supply.",
  ],
  [
    BadgeCheck,
    "Quality materials",
    "Carefully selected products for lasting everyday performance.",
  ],
  [
    Ruler,
    "Customized designs",
    "A range of styles and made-to-measure options for your space.",
  ],
  [
    Truck,
    "On-time delivery",
    "Reliable coordination to help keep projects moving.",
  ],
  [
    Check,
    "Competitive pricing",
    "Helpful options to suit different projects and budgets.",
  ],
  [
    ShieldCheck,
    "Experienced team",
    "Practical advice and responsive support at every step.",
  ],
];

const projects = [
  [
    "Residential Projects",
    "Homes & apartments",
    "photo-1600607687939-ce8a6c25118c",
  ],
  ["Hotels", "Hospitality", "photo-1600210491369-e753d80a41f3"],
  ["Offices", "Workspaces", "photo-1497366754035-f200968a6e72"],
  ["Commercial Buildings", "Commercial", "photo-1600566753190-17f0baa2a6c3"],
];

function ImageUrl({ id, width = 900 }) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;
}

function Heading({ label, children, description, light = false }) {
  return (
    <div className={`dm-section-heading${light ? " dm-light" : ""}`}>
      <div>
        <p className="dm-eyebrow">{label}</p>
        <h2>{children}</h2>
      </div>
      {description && <p className="dm-section-description">{description}</p>}
    </div>
  );
}

function sendEnquiry(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const message = [
    `Hello DREAMS MEDIA, my name is ${form.get("name")}.`,
    `Phone: ${form.get("phone")}`,
    `Email: ${form.get("email") || "Not provided"}`,
    `Product requirement: ${form.get("requirement")}`,
    `Message: ${form.get("message") || "Please contact me."}`,
  ].join("\n");
  window.open(
    `https://wa.me/919162711976?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener,noreferrer",
  );
}

function Home() {
  const reduceMotion = useReducedMotion();

  return (
    <main className="dm-home">
      <section className="dm-hero">
        <div className="dm-hero-image">
          <img
            src={ImageUrl({
              id: "photo-1600210492486-724fe5c67fb0",
              width: 1800,
            })}
            alt="Premium contemporary home interior with a warm wood door"
            fetchPriority="high"
          />
        </div>
        <div className="dm-hero-overlay" />
        <motion.div
          className="dm-hero-content dm-wrap"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.55, ease: "easeOut" }}
        >
          <p className="dm-eyebrow dm-hero-eyebrow">
            <span /> RANCHI · DISTRIBUTOR · INTERIOR SOLUTIONS · MANUFACTURER
          </p>
          <h1>
            Distributor of <em>Premium Interior Solutions</em> &amp;
            <br />
            Manufacturer of Quality Products
          </h1>
          <p className="dm-hero-copy">
            Doors, door frames, wooden flooring, LVT flooring and interior
            products for residential and commercial projects.
          </p>
          <div className="dm-hero-actions">
            <Link className="dm-button dm-button-accent" to="/products">
              View Products <ArrowRight size={17} />
            </Link>
            <Link className="dm-button dm-button-outline" to="/contact">
              Get Quote <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="dm-hero-proof">
            <span>
              <BadgeCheck size={18} /> Distributor · Interiors · Manufacturer
            </span>
            <i />
            <span>
              <MapPin size={17} /> Based in Ranchi
            </span>
            <i />
            <span>
              <Clock3 size={17} /> On-time support
            </span>
          </div>
        </motion.div>
        <a className="dm-hero-scroll" href="#products">
          Explore our products <span>↓</span>
        </a>
      </section>

      <section className="dm-specialities dm-wrap" aria-labelledby="specialities-title">
        <Heading
          label="OUR CORE SPECIALITIES"
          description="Thoughtful furniture and made-to-fit solutions for homes, businesses and institutions."
        >
          Built around
          <br />
          <em>what matters most.</em>
        </Heading>
        <div className="dm-image-card-grid dm-speciality-grid">
          {coreSpecialities.map(({ title, image, copy }) => (
            <article className="dm-image-card" key={title}>
              <img
                src={ImageUrl({ id: image, width: 800 })}
                alt={`${title} in a premium modern Indian setting`}
                loading="lazy"
              />
              <div className="dm-image-card-content">
                <h3>{title}</h3>
                <p>{copy}</p>
                <a className="dm-card-enquire" href="#enquiry">
                  Enquire Now <ArrowRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="dm-products dm-wrap" id="products">
        <Heading
          label="01 / OUR PRODUCTS"
          description="From the first frame to the final floor, find dependable products for projects of every scale."
        >
          Interior essentials,
          <br />
          <em>beautifully considered.</em>
        </Heading>
        <div className="dm-product-grid">
          {products.map(
            ({ title, slug, image, icon: Icon, copy, items }, index) => (
              <motion.article
                className="dm-product-card"
                key={title}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.45,
                  delay: reduceMotion ? 0 : index * 0.07,
                  ease: "easeOut",
                }}
              >
                <Link
                  className="dm-product-image"
                  to={`/products#product-${slug}`}
                >
                  <img
                    src={ImageUrl({ id: image })}
                    alt={`${title} for residential and commercial projects`}
                    loading="lazy"
                  />
                  <span>0{index + 1}</span>
                </Link>
                <div className="dm-product-content">
                  <div className="dm-card-title">
                    <span>
                      <Icon size={20} />
                    </span>
                    <h3>{title}</h3>
                  </div>
                  <p>{copy}</p>
                  <ul>
                    {items.map((item) => (
                      <li key={item}>
                        <Check size={14} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    className="dm-text-link"
                    to={`/products#product-${slug}`}
                  >
                    Explore {title} <ArrowRight size={15} />
                  </Link>
                </div>
              </motion.article>
            ),
          )}
        </div>
        <Link
          className="dm-button dm-button-dark dm-catalogue-cta"
          to="/products"
        >
          Browse all products <ArrowRight size={16} />
        </Link>
      </section>

      <section className="dm-manufacturing dm-wrap">
        <Heading
          label="03 / OUR MANUFACTURING"
          description="Made with care for homes, projects and shared spaces."
        >
          Made for living.
          <br />
          <em>Made to last.</em>
        </Heading>
        <div className="dm-manufacturing-grid">
          {manufacturing.map(([title, image, slug]) => (
            <article className="dm-manufacturing-card" key={title}>
              <img
                src={ImageUrl({ id: image })}
                alt={`${title} from DREAMS MEDIA manufacturing`}
                loading="lazy"
              />
              <div>
                <span>MANUFACTURING</span>
                <h3>{title}</h3>
                <Link
                  to={`/products#manufacturing-${slug}`}
                  aria-label={`View ${title} details`}
                >
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="dm-interiors">
        <div className="dm-wrap" id="interiors">
          <Heading
            label="04 / INTERIORS"
            description="Inspired, practical spaces for living, working, learning and welcoming guests."
          >
            Interiors made
            <br />
            <em>for real life.</em>
          </Heading>
          <div className="dm-image-card-grid dm-interior-feature-grid">
            {interiorProjects.map(({ title, image, copy }) => (
              <article className="dm-image-card" key={title}>
                <img
                  src={ImageUrl({ id: image, width: 800 })}
                  alt={`${title} design by DREAMS MEDIA`}
                  loading="lazy"
                />
                <div className="dm-image-card-content">
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  <a className="dm-card-enquire" href="#enquiry">
                    Enquire Now <ArrowRight size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <h3 className="dm-interior-subheading">More spaces we serve</h3>
          <div className="dm-interior-grid">
            {interiors.map(({ title, icon: Icon, copy }) => {
              const serviceTarget =
                title === "Residential"
                  ? "residential-interiors"
                  : ["Office", "Schools", "Showrooms"].includes(title)
                    ? "commercial-interiors"
                    : "hospitality-interiors";

              return (
                <Link
                  className="dm-interior-card"
                  key={title}
                  to={`/services#${serviceTarget}`}
                  aria-label={`Explore ${title} interior solutions`}
                >
                  <span className="dm-interior-icon">
                    <Icon size={23} />
                  </span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  <ArrowUpRight className="dm-interior-arrow" size={17} />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="dm-distribution" id="distribution">
        <div className="dm-wrap">
          <Heading
            label="WE DISTRIBUTE"
            description="Dependable materials, carefully selected to bring your interior ideas together."
          >
            Finishing touches
            <br />
            <em>for every space.</em>
          </Heading>
          <div className="dm-image-card-grid dm-distribution-grid">
            {distributionCategories.map(({ title, image, copy }) => (
              <article className="dm-image-card" key={title}>
                <img
                  src={ImageUrl({ id: image, width: 800 })}
                  alt={`${title} materials and finishes`}
                  loading="lazy"
                />
                <div className="dm-image-card-content">
                  <h3>{title}</h3>
                  <p>{copy}</p>
                  <a className="dm-card-enquire" href="#enquiry">
                    Enquire Now <ArrowRight size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dm-door-section">
        <div className="dm-wrap">
          <Heading
            label="05 / PREMIUM DOORS COLLECTION"
            description="Choose a style that suits your space, with practical features and custom options."
          >
            A warm welcome
            <br />
            <em>starts at the door.</em>
          </Heading>
          <div className="dm-door-grid">
            {doorCollection.map(([title, feature, image]) => (
              <Link
                className="dm-door-card"
                to={`/products#door-${title.toLowerCase().replaceAll(" ", "-")}`}
                key={title}
              >
                <img
                  src={ImageUrl({ id: image })}
                  alt={`${title} style and finish`}
                  loading="lazy"
                />
                <div>
                  <span>{feature}</span>
                  <h3>{title}</h3>
                  <ArrowUpRight size={18} />
                </div>
              </Link>
            ))}
          </div>
          <Link
            className="dm-button dm-button-dark dm-catalogue-cta"
            to="/products#door-collections"
          >
            Explore all door collections <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="dm-gallery dm-wrap" id="gallery">
        <Heading
          label="06 / RECENT DOOR DESIGNS"
          description="Find inspiration for your next project. Ask us about available styles, finishes and customisation."
        >
          Find a finish
          <br />
          <em>that feels like you.</em>
        </Heading>
        <div className="dm-gallery-grid">
          {gallery.map((image, index) => (
            <Link
              className="dm-gallery-item"
              to="/portfolio"
              key={`${image}-${index}`}
              aria-label={`View door and interior design ${index + 1}`}
            >
              <img
                src={ImageUrl({ id: image, width: 700 })}
                alt={`Door design inspiration ${index + 1}`}
                loading="lazy"
              />
              <span>
                DESIGN 0{index + 1}
                <ArrowUpRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="dm-sizes">
        <div className="dm-wrap dm-sizes-inner">
          <div>
            <p className="dm-eyebrow">07 / MADE TO FIT</p>
            <h2>
              Available door
              <br />
              <em>sizes.</em>
            </h2>
            <p>
              Standard dimensions for a straightforward fit, with
              made-to-measure options available.
            </p>
            <Link className="dm-button dm-button-accent" to="/contact">
              Request Custom Size <ArrowRight size={16} />
            </Link>
          </div>
          <div className="dm-size-table-wrap">
            <table className="dm-size-table">
              <thead>
                <tr>
                  <th>WIDTH</th>
                  <th>HEIGHT</th>
                  <th>AVAILABILITY</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>2.5 ft</td>
                  <td>7 ft</td>
                  <td>Standard</td>
                </tr>
                <tr>
                  <td>3 ft</td>
                  <td>7 ft</td>
                  <td>Standard</td>
                </tr>
                <tr>
                  <td>3 ft</td>
                  <td>8 ft</td>
                  <td>Standard</td>
                </tr>
                <tr>
                  <td>Custom</td>
                  <td>Custom</td>
                  <td>Made to measure</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="dm-why dm-wrap">
        <Heading
          label="08 / WHY DREAMS MEDIA"
          description="Reliable products, responsive service and practical guidance for your project."
        >
          Good products.
          <br />
          <em>Good people.</em>
        </Heading>
        <div className="dm-reason-grid">
          {reasons.map(([Icon, title, copy], index) => (
            <article key={title}>
              <span className="dm-reason-number">0{index + 1}</span>
              <Icon size={23} />
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="dm-projects">
        <div className="dm-wrap">
          <Heading
            label="09 / CLIENT PROJECTS"
            description="Interior product inspiration across residential, hospitality and commercial spaces."
          >
            Built around
            <br />
            <em>your everyday.</em>
          </Heading>
          <div className="dm-project-grid">
            {projects.map(([title, kind, image]) => (
              <Link className="dm-project-card" to="/portfolio" key={title}>
                <img
                  src={ImageUrl({ id: image })}
                  alt={`${kind} interior project`}
                  loading="lazy"
                />
                <div>
                  <span>{kind}</span>
                  <h3>{title}</h3>
                  <ArrowUpRight size={18} />
                </div>
              </Link>
            ))}
          </div>
          <Link to="/portfolio" className="dm-text-link">
            Explore our gallery <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <section
        className="dm-testimonial dm-wrap"
        aria-label="Customer testimonial"
      >
        <p className="dm-eyebrow">10 / A NOTE FROM OUR CLIENTS</p>
        <div className="dm-stars" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }, (_, index) => (
            <Star key={index} size={18} fill="currentColor" />
          ))}
        </div>
        <blockquote>
          “Quality doors and flooring with professional service.”
        </blockquote>
        <span>DREAMS MEDIA CUSTOMER</span>
      </section>

      <section className="dm-enquiry" id="enquiry">
        <div className="dm-wrap dm-enquiry-layout">
          <div className="dm-enquiry-copy">
            <p className="dm-eyebrow">11 / LET’S TALK ABOUT YOUR PROJECT</p>
            <h2>
              Get a free
              <br />
              <em>consultation.</em>
            </h2>
            <p>
              Tell us what you’re looking for. Our Ranchi team can help you
              explore products, finishes and sizes for your project.
            </p>
            <a href="tel:+919162711976">
              <Phone size={17} /> +91 91627 11976
            </a>
            <a href="mailto:dreamsmediaranchi@gmail.com">
              <Mail size={17} /> dreamsmediaranchi@gmail.com
            </a>
            <span>
              <MapPin size={17} /> Upper Bazar, Ranchi, Jharkhand
            </span>
          </div>
          <form className="dm-enquiry-form" onSubmit={sendEnquiry}>
            <span className="dm-form-kicker">START AN ENQUIRY</span>
            <h3>How can we help?</h3>
            <div className="dm-form-grid">
              <label>
                Name
                <input
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                />
              </label>
              <label>
                Phone
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Your phone number"
                  required
                />
              </label>
              <label>
                Email <span>(optional)</span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </label>
              <label>
                Product requirement
                <select name="requirement" defaultValue="" required>
                  <option value="" disabled>
                    Select a product
                  </option>
                  <option>WPC / PVC Doors</option>
                  <option>Designer / Customized Doors</option>
                  <option>Wooden / WPC Door Frames</option>
                  <option>Wooden / LVT Flooring</option>
                  <option>Interior Project</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="dm-message-field">
                Message <span>(optional)</span>
                <textarea
                  name="message"
                  rows="3"
                  placeholder="A few details about your project"
                />
              </label>
            </div>
            <button className="dm-button dm-button-dark" type="submit">
              Send Enquiry on WhatsApp <ArrowRight size={16} />
            </button>
            <small>
              Your message opens in WhatsApp for you to review before sending.
            </small>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Home;
