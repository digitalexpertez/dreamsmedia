import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const navigationLinks = [
  ["Home", "/"],
  ["About", "/about"],
  ["Interiors", "/services"],
  ["Products", "/products"],
  ["Distribution", "/#distribution"],
  ["Gallery", "/portfolio"],
  ["Contact", "/contact"],
];

export default function NavigationMenu4() {
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      className="site-header"
      initial={reduceMotion ? false : { opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
    >
      <div className="header-inner">
        <Link
          to="/"
          className="brand"
          aria-label="Dreams Media home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-mark">D</span>
          <span>
            DREAMS<span className="brand-light"> MEDIA</span>
            <small>MANUFACTURERS · DISTRIBUTORS · INTERIORS</small>
          </span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav
          className={`main-nav${menuOpen ? " is-open" : ""}`}
          aria-label="Main navigation"
        >
          {navigationLinks.map(([label, href]) => (
            <NavLink key={href} to={href} onClick={() => setMenuOpen(false)}>
              {label}
            </NavLink>
          ))}
          <div className="mobile-header-actions">
            <a href="tel:+919162711976" onClick={() => setMenuOpen(false)}>
              <Phone size={16} /> Call now
            </a>
            <a
              href="https://wa.me/919162711976"
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
            <Link to="/contact" onClick={() => setMenuOpen(false)}>
              Get a quote <ArrowRight size={16} />
            </Link>
          </div>
        </nav>
        <div className="header-actions">
          <a
            className="header-phone"
            href="tel:+919162711976"
            aria-label="Call DREAMS MEDIA now"
          >
            <Phone size={16} /> <span>+91 91627 11976</span>
          </a>
          <a
            className="header-whatsapp"
            href="https://wa.me/919162711976"
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={16} />
            <span>WhatsApp</span>
          </a>
          <Link className="button button-dark header-cta" to="/contact">
            Get a quote <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
      <nav className="mobile-nav-shortcuts" aria-label="Quick navigation">
        {navigationLinks.map(([label, href]) => (
          <NavLink key={href} to={href} onClick={() => setMenuOpen(false)}>
            {label}
          </NavLink>
        ))}
      </nav>
    </motion.header>
  );
}
