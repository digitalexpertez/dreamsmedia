import { ArrowRightIcon, SparklesIcon } from "lucide-react";

/**
 * Centered hero with a drifting aurora, a dotted backdrop and staggered
 * copy. Replace the copy and links; everything else re-themes from your
 * brand tokens.
 */
export function HeroAurora() {
  return (
    <section className="dreams-hero">
      <div className="dreams-hero__glow" aria-hidden="true" />
      <div className="dreams-hero__content">
        <a href="#about" className="dreams-hero__eyebrow">
          <SparklesIcon aria-hidden="true" />
          Creative stories, made unforgettable
        </a>

        <h1>
          Bring your <span>dreams</span> into focus.
        </h1>

        <p>
          Dreams Media turns bold ideas into thoughtful content and digital
          experiences that connect your brand with the people who matter.
        </p>

        <div className="dreams-hero__actions">
          <a className="dreams-hero__primary" href="/contact">
            Let’s work together <ArrowRightIcon aria-hidden="true" />
          </a>
          <a className="dreams-hero__secondary" href="#about">
            Discover our story
          </a>
        </div>
      </div>
    </section>
  );
}

export default HeroAurora;
