import { Link } from "react-router";
import facebookIcon from "@frontend/assets/icons/facebook.svg";
import instagramIcon from "@frontend/assets/icons/instagram.svg";
import linkedinIcon from "@frontend/assets/icons/linkedin.svg";
import logoMark from "@frontend/assets/img/logo/habeetat-simbolo.svg";
import logoWordmark from "@frontend/assets/img/logo/habeetat-academy-scritta.svg";

const SITE = "https://habeetat-academy.webeetle.com";

// Le sezioni del sito principale dell'Academy: i dati, separati dal disegno
const SECTIONS = [
  { number: "01", label: "Cos'è", href: `${SITE}/#cosa-facciamo`, tone: "" },
  { number: "02", label: "A chi si rivolge", href: `${SITE}/#a-chi-si-rivolge`, tone: "tertiary" },
  { number: "03", label: "Il format", href: `${SITE}/#il-formato`, tone: "amber" },
  { number: "04", label: "Cosa imparerai", href: `${SITE}/#cosa-imparerai`, tone: "secondary" },
  { number: "05", label: "Come partecipare", href: `${SITE}/#come-partecipare`, tone: "" },
];

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/webeetle/", icon: instagramIcon },
  { label: "Facebook", href: "https://it-it.facebook.com/webeetle/", icon: facebookIcon },
  { label: "LinkedIn", href: "https://it.linkedin.com/company/webeetle-s.r.l.", icon: linkedinIcon },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <a className="logo" href={SITE}>
        <span className="logo__images">
          <img className="logo__mark" src={logoMark} alt="" />
          <img className="logo__wordmark" src={logoWordmark} alt="Habeetat Academy" />
        </span>
        <span className="logo__by">by weBeetle</span>
      </a>

      <nav className="nav" aria-label="Sezioni di Habeetat Academy">
        {SECTIONS.map((section) => (
          <a
            key={section.number}
            className={section.tone ? `nav-link nav-link--${section.tone}` : "nav-link"}
            href={section.href}
          >
            <span>{section.number}</span>
            <span className="nav-link__label">{section.label}</span>
          </a>
        ))}
        <Link className="nav-link nav-link--tertiary nav-link--active" to="/" aria-current="true">
          <span>06</span>
          <span className="nav-link__label">Blog</span>
        </Link>
      </nav>

      <a className="cta-button" href={`${SITE}/candidatura`}>
        Unisciti a noi
      </a>

      <div className="social">
        {SOCIALS.map((social) => (
          <a
            key={social.label}
            className="social__link"
            href={social.href}
            target="_blank"
            rel="noreferrer"
            aria-label={social.label}
          >
            <img src={social.icon} alt="" />
          </a>
        ))}
      </div>
    </aside>
  );
}
