import { useContext } from "react";
import { Link, useParams } from "react-router-dom";
import { StudentContext } from "../context/StudentContext";
import { imageParDefaut } from "../data/student";
import "./Pages.css";

function DetailEtudiant() {
  // id correspond à la valeur présente dans l'URL : /etudiants/:id
  const { id } = useParams();
  const { etudiants, loading } = useContext(StudentContext);

  if (loading) {
    return <p className="message-etat">Chargement de l'étudiant...</p>;
  }

  // JSON Server utilise des identifiants de type texte ("1", "2"...)
  const etudiant = etudiants.find((e) => String(e.id) === id);

  if (!etudiant) {
    return (
      <section className="page">
        <h2>Étudiant introuvable</h2>
        <p>Aucun étudiant ne correspond à l'identifiant {id}.</p>
        <Link to="/etudiants" className="btn-page">
          ← Retour à la liste
        </Link>
      </section>
    );
  }

  return (
    <section className="page page-detail">
      <Link to="/etudiants" className="btn-retour">
        ← Retour à la liste
      </Link>

      <h2>Détails de l'étudiant</h2>

      <img
        className="detail-photo"
        src={etudiant.image || imageParDefaut}
        alt={`Photo de ${etudiant.prenom} ${etudiant.nom}`}
      />

      <ul className="detail-infos">
        <li><span>Nom :</span> {etudiant.nom}</li>
        <li><span>Prénom :</span> {etudiant.prenom}</li>
        <li><span>Email :</span> {etudiant.email}</li>
        <li><span>Téléphone :</span> {etudiant.telephone}</li>
        <li><span>Filière :</span> {etudiant.filiere}</li>
        <li><span>Année d'étude :</span> {etudiant.anneeEtude || "Non renseignée"}</li>
        <li><span>Groupe :</span> {etudiant.groupe || "Non renseigné"}</li>
        <li><span>Ville :</span> {etudiant.ville || "Non renseignée"}</li>
      </ul>

      <a className="btn-page" href={`mailto:${etudiant.email}`}>
        Contacter
      </a>
    </section>
  );
}

export default DetailEtudiant;
