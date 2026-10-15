import { useLayoutEffect, useRef } from "react";

/** Una textarea che cresce insieme al testo che contiene */
export default function AutoTextarea(props) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const textarea = ref.current;
    textarea.style.height = "auto";
    textarea.style.height = `${textarea.scrollHeight}px`;
  }, [props.value]);

  return <textarea ref={ref} {...props} />;
}
