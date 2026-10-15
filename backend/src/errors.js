// Un errore che sa quale codice HTTP restituire (400, 404…).
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export const notFound = (what = "Risorsa") => new HttpError(404, `${what} non trovato.`);
export const badRequest = (message) => new HttpError(400, message);
