import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const defaultLinks = {
  product: [
    { name: "Doors & door frames", url: "/products" },
    { name: "Wooden & LVT flooring", url: "/products" },
    { name: "Interior solutions", url: "/services" },
  ],
  company: [
    { name: "About us", url: "/about" },
    { name: "Gallery", url: "/portfolio" },
    { name: "Journal", url: "/blog" },
    { name: "Contact", url: "/contact" },
  ],
  support: [
    { name: "Start a project", url: "/contact" },
    { name: "Ask a question", url: "/contact" },
  ],
};

const socialIcons = {
  instagram: ArrowUpRight,
  linkedin: ArrowUpRight,
  website: ArrowUpRight,
};

function FooterLink({ link }) {
  const className =
    "text-sm text-foreground/65 transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-none";

  if (link.url.startsWith("/")) {
    return (
      <Link className={className} to={link.url}>
        {link.name}
      </Link>
    );
  }

  return (
    <a className={className} href={link.url}>
      {link.name}
    </a>
  );
}

export function FooterSimple({
  companyName = "DREAMS MEDIA",
  description = "Manufacturers, distributors and interior solutions for builders and better spaces in Ranchi, Jharkhand.",
  links = defaultLinks,
  social = {},
  copyright = "© 2026 DREAMS MEDIA. All rights reserved.",
}) {
  const reduceMotion = useReducedMotion();
  const groups = [
    { title: "What we do", links: links.product },
    { title: "Company", links: links.company },
    { title: "Get in touch", links: links.support },
  ].filter((group) => group.links?.length);
  const socialLinks = Object.entries(social).filter(([, url]) => url);

  return (
    <footer className="site-footer">
      <motion.div
        className="footer-main"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: reduceMotion ? 0 : 0.55, ease: "easeOut" }}
      >
        <div className="footer-brand-block">
          <Link to="/" className="footer-brand">
            <span className="brand-mark">D</span>
            <span>
              {companyName}
              <small>INTERIORS &amp; MATERIALS</small>
            </span>
          </Link>
          <p>{description}</p>
          <span className="footer-local-tag">
            <MapPin size={13} /> ROOTED IN RANCHI, JHARKHAND
          </span>
          {socialLinks.length > 0 && (
            <div className="footer-socials">
              {socialLinks.map(([network, url]) => {
                const Icon = socialIcons[network];
                return Icon ? (
                  <a
                    key={network}
                    aria-label={network}
                    href={url}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <Icon size={17} />
                  </a>
                ) : null;
              })}
            </div>
          )}
        </div>
        {groups.map((group) => (
          <nav
            className="footer-links"
            key={group.title}
            aria-label={group.title}
          >
            <h2>{group.title}</h2>
            {group.links.map((link) => (
              <FooterLink key={link.name} link={link} />
            ))}
          </nav>
        ))}
        <div className="footer-contact">
          <h2>Come say hello</h2>
          <a href="tel:+919162711976">
            <Phone size={15} /> +91 91627 11976
          </a>
          <a href="mailto:dreamsmediaranchi@gmail.com">
            <Mail size={15} /> dreamsmediaranchi@gmail.com
          </a>
          <p>
            <MapPin size={15} /> Near Vishnu Talkies Lane, near Retreat
            Continental hotel, Upper Bazar, Ranchi - 834001
          </p>
          <p>
            <Clock3 size={15} /> Open daily · 10:30 AM – 7:30 PM
          </p>
        </div>
      </motion.div>
      <div className="footer-bottom">
        <span>{copyright}</span>
        <span>
          MADE FOR BETTER SPACES <span aria-hidden="true">✳</span>
        </span>
      </div>
    </footer>
  );
}

export default FooterSimple;
