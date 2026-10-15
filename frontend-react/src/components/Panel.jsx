/** I grandi riquadri bianchi con il bordo sottile. compact = meno spazio interno. */
export default function Panel({ as: Tag = "section", compact = false, className = "", children, ...props }) {
  const classes = ["panel", compact && "panel--compact", className].filter(Boolean).join(" ");
  return (
    <Tag className={classes} {...props}>
      {children}
    </Tag>
  );
}
