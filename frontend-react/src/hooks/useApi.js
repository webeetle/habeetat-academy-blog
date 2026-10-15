import { useEffect, useState } from "react";

/**
 * Carica dei dati con una funzione async e tiene traccia di caricamento ed errore.
 *
 *   const { data, loading, error, reload } = useApi(() => getPost(slug), [slug]);
 *
 * Quando cambiano le dipendenze (deps) i dati si ricaricano; reload() li ricarica a comando.
 */
export function useApi(load, deps) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    // Se le dipendenze cambiano prima che arrivi la risposta, quella vecchia va ignorata
    let ignore = false;
    setState((previous) => ({ ...previous, loading: true, error: null }));
    load().then(
      (data) => !ignore && setState({ data, loading: false, error: null }),
      (error) => !ignore && setState({ data: null, loading: false, error }),
    );
    return () => {
      ignore = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, version]);

  return { ...state, reload: () => setVersion((v) => v + 1) };
}
