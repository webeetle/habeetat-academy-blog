import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import { imageUrl } from "../lib/utils.js";

/**
 * Il testo dell'articolo, da Markdown a elementi React.
 * react-markdown non usa innerHTML: niente rischio di codice malevolo nel testo.
 * urlTransform rende assoluti i percorsi delle immagini ("assets/…" → "/assets/…").
 */
export default function Markdown({ children }) {
  return <ReactMarkdown urlTransform={(url) => imageUrl(defaultUrlTransform(url))}>{children}</ReactMarkdown>;
}
