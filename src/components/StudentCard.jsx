import { useState } from "react";
import "./StudentCard.css";

function StudentCard(props) {
  // Props par défaut : si la ville n'est pas fournie
  const ville = props.ville || "Non renseignée";

  // 2. Afficher / masquer les coordonnées (état propre à chaque fiche)
  const [coordonneesVisibles, setCoordonneesVisibles] = useState(false);

  function basculerInformations() {
    setCoordonneesVisibles(!coordonneesVisibles);
  }

  return (
    <div className="card">
      <img
        className="photo"
        src={props.image}
        alt={`Photo de ${props.prenom} ${props.nom}`}
      />

      <h2>Fiche étudiant</h2>

      <ul className="infos">
        <li><span>Nom &amp; Prénom :</span> {props.prenom} {props.nom}</li>
        <li><span>Filière :</span> {props.filiere}</li>
        <li><span>Année :</span> {props.anneeEtude}</li>
        <li><span>Groupe :</span> {props.groupe}</li>
        <li><span>Ville :</span> {ville}</li>

        {coordonneesVisibles && (
          <>
            <li><span>Email :</span> {props.email}</li>
            <li><span>Téléphone :</span> {props.telephone}</li>
          </>
        )}
      </ul>

      <button className="btn btn-toggle" onClick={basculerInformations}>
        {coordonneesVisibles ? "Masquer les coordonnées" : "Afficher les coordonnées"}
      </button>

      <div className="actions">
        <a className="btn btn-contact" href={`mailto:${props.email}`}>
          Contacter
        </a>
        <button className="btn btn-edit" onClick={() => props.onModifier(props.id)}>
          Modifier
        </button>
        <button className="btn btn-delete" onClick={() => props.onSupprimer(props.id)}>
          Supprimer
        </button>
      </div>
    </div>
  );
}

export default StudentCard;
