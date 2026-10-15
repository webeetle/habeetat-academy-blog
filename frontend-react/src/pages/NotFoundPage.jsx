import { Link } from "react-router";
import Panel from "../components/Panel.jsx";

export default function NotFoundPage() {
  return (
    <>
      <title>Pagina non trovata | Habeetat Academy</title>
      <main className="main">
        <Panel>
          <h1 className="page-title page-title--md">Pagina non trovata</h1>
          <p className="lead">
            Questa pagina non esiste.{" "}
            <Link className="text-link" to="/">
              Torna al blog
            </Link>
            .
          </p>
        </Panel>
      </main>
    </>
  );
}
