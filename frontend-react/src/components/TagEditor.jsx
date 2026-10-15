import { useState } from "react";

/** I tag dell'articolo: ✕ per toglierne uno, + per aggiungerne uno nuovo */
export default function TagEditor({ tags, suggestions = [], onChange }) {
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");

  function add() {
    const value = name.trim();
    if (value && !tags.some((tag) => tag.toLowerCase() === value.toLowerCase())) {
      onChange([...tags, value]);
    }
    setName("");
    setAdding(false);
  }

  function handleKeyDown(event) {
    if (event.key === "Enter") {
      event.preventDefault(); // altrimenti Invio salverebbe tutto il form
      add();
    }
    if (event.key === "Escape") {
      setName("");
      setAdding(false);
    }
  }

  return (
    <div className="editor-tags">
      <ul className="badge-list">
        {tags.map((tag) => (
          <li key={tag}>
            <button
              className="badge badge--button"
              type="button"
              aria-label={`Rimuovi il tag ${tag}`}
              onClick={() => onChange(tags.filter((t) => t !== tag))}
            >
              {tag} ✕
            </button>
          </li>
        ))}
      </ul>
      {adding ? (
        <input
          className="badge-input"
          type="text"
          list="tag-suggestions"
          placeholder="Nuovo tag"
          aria-label="Nuovo tag"
          autoFocus
          value={name}
          onChange={(event) => setName(event.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={add}
        />
      ) : (
        <button className="badge badge--button" type="button" aria-label="Aggiungi un tag" onClick={() => setAdding(true)}>
          +
        </button>
      )}
      <datalist id="tag-suggestions">
        {suggestions.map((tag) => (
          <option key={tag.slug} value={tag.name} />
        ))}
      </datalist>
    </div>
  );
}
