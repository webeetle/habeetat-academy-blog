import { Link } from "react-router";

/**
 * Il bottone del design system.
 *   <Button>Salva</Button>                         un <button>
 *   <Button variant="outline" to="/gestione">       un link interno (React Router)
 *   <Button variant="danger" icon={icona}>          con un'icona a sinistra
 */
export default function Button({ variant, icon, to, className = "", children, ...props }) {
  const classes = ["button", variant && `button--${variant}`, className].filter(Boolean).join(" ");
  const content = (
    <>
      {icon && <img className="button__icon" src={icon} alt="" />}
      {children}
    </>
  );

  if (to) {
    return (
      <Link className={classes} to={to} {...props}>
        {content}
      </Link>
    );
  }
  return (
    <button className={classes} type="button" {...props}>
      {content}
    </button>
  );
}
