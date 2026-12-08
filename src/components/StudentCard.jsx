import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { StudentContext } from "../context/StudentContext";
import { imageParDefaut } from "../data/student";
import "./StudentCard.css";

function StudentCard({ etudiant, onModifier }) {
  // La suppression est récupérée directement depuis le contexte (pas de prop drilling)
  const { supprimerEtudiant } = useContext(StudentContext);

  // Props par défaut : si la ville n'est pas fournie
  const ville = etudiant.ville || "Non renseignée";

  // 2. Afficher / masquer les coordonnées (état propre à chaque fiche)
  const [coordonneesVisibles, setCoordonneesVisibles] = useState(false);

  function handleSupprimer() {
    if (window.confirm(`Supprimer ${etudiant.prenom} ${etudiant.nom} ?`)) {
      supprimerEtudiant(etudiant.id);
    }
  }

  function basculerInformations() {
    setCoordonneesVisibles(!coordonneesVisibles);
  }

  return (
    <div className="card">
      <img
        className="photo"
        src={etudiant.image || imageParDefaut}
        alt={`Photo de ${etudiant.prenom} ${etudiant.nom}`}
      />

      <h2>Fiche étudiant</h2>

      <ul className="infos">
        <li><span>Nom &amp; Prénom :</span> {etudiant.prenom} {etudiant.nom}</li>
        <li><span>Filière :</span> {etudiant.filiere}</li>
        <li><span>Année :</span> {etudiant.anneeEtude || "Non renseignée"}</li>
        <li><span>Groupe :</span> {etudiant.groupe || "Non renseigné"}</li>
        <li><span>Ville :</span> {ville}</li>

        {coordonneesVisibles && (
          <>
            <li><span>Email :</span> {etudiant.email}</li>
            <li><span>Téléphone :</span> {etudiant.telephone}</li>
          </>
        )}
      </ul>

      <button className="btn btn-toggle" onClick={basculerInformations}>
        {coordonneesVisibles ? "Masquer les coordonnées" : "Afficher les coordonnées"}
      </button>

      <Link className="btn btn-details" to={`/etudiants/${etudiant.id}`}>
        Voir les détails
      </Link>

      <div className="actions">
        <a className="btn btn-contact" href={`mailto:${etudiant.email}`}>
          Contacter
        </a>
        <button className="btn btn-edit" onClick={() => onModifier(etudiant)}>
          Modifier
        </button>
        <button className="btn btn-delete" onClick={handleSupprimer}>
          Supprimer
        </button>
      </div>
    </div>
  );
}

export default StudentCard;
