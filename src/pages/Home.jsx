import { useContext } from "react";
import { Link } from "react-router-dom";
import { StudentContext } from "../context/StudentContext";
import "./Pages.css";

function Home() {
  const { etudiants, loading } = useContext(StudentContext);

  return (
    <section className="page page-home">
      <h2>Bienvenue sur University App</h2>
      <p>
        Cette application permet de gérer les étudiants de la section GLSI 2 :
        consulter leurs fiches, ajouter un nouvel étudiant, modifier ses
        informations ou le supprimer.
      </p>

      <div className="stat">
        <span className="stat-nombre">{loading ? "..." : etudiants.length}</span>
        <span>étudiant(s) inscrit(s)</span>
      </div>

      <Link to="/etudiants" className="btn-page">
        Voir la liste des étudiants
      </Link>
    </section>
  );
}

export default Home;
