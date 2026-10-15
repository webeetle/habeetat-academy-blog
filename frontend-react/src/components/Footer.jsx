import webeetleLogo from "@frontend/assets/img/logo/webeetle-bianco.png";

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/webeetle/" },
  { label: "Facebook", href: "https://it-it.facebook.com/webeetle/" },
  { label: "LinkedIn", href: "https://it.linkedin.com/company/webeetle-s.r.l." },
];

const LEGAL = [
  { label: "Privacy Policy", href: "https://webeetle.com/assets/allegati/privacy/WEBEETLE_privacy_policy_2025.docx.pdf" },
  { label: "Cookie Policy", href: "https://habeetat-academy.webeetle.com/cookie-policy" },
];

/** Un link esterno che si apre in una nuova scheda */
function ExternalLink({ href, children, className = "footer__link" }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <p className="footer__title">Habeetat Academy</p>
          <p className="footer__text">
            Il percorso gratuito di weBeetle per scoprire come si progetta e sviluppa software in un'azienda.
          </p>
        </div>
        <div className="footer__contacts">
          <ExternalLink href="https://webeetle.com/" className="">
            <img className="footer__logo" src={webeetleLogo} alt="weBeetle" />
          </ExternalLink>
          <a className="footer__link" href="mailto:info@webeetle.com">
            info@webeetle.com
          </a>
          <ExternalLink href="https://maps.app.goo.gl/dJq2m4mAHdHfjmcv5">Via Semetelle 26, Angri (SA) - Italy</ExternalLink>
        </div>
        <div className="footer__links">
          {SOCIALS.map((social) => (
            <ExternalLink key={social.label} href={social.href}>
              {social.label}
            </ExternalLink>
          ))}
        </div>
      </div>
      <div className="footer__bottom">
        <p className="footer__credits">
          Crafted with ❤️ by <ExternalLink href="https://webeetle.com/" className="">weBeetle</ExternalLink>.
        </p>
        <div className="footer__links">
          {LEGAL.map((link) => (
            <ExternalLink key={link.label} href={link.href}>
              {link.label}
            </ExternalLink>
          ))}
        </div>
      </div>
    </footer>
  );
}
