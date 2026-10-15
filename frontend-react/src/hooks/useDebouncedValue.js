import { useEffect, useState } from "react";

/** Restituisce value solo quando smette di cambiare per `delay` millisecondi (es. la ricerca). */
export function useDebouncedValue(value, delay = 250) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
