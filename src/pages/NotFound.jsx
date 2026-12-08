import { Link } from "react-router-dom";
import "./Pages.css";

function NotFound() {
  return (
    <section className="page page-notfound">
      <h2>404</h2>
      <p>Page introuvable</p>
      <Link to="/" className="btn-page">
        Retourner à l'accueil
      </Link>
    </section>
  );
}

export default NotFound;
