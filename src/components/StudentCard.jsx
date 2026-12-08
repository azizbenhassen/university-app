import "./StudentCard.css";

function StudentCard(props) {
  // Props par défaut : si la ville n'est pas fournie
  const ville = props.ville || "Non renseignée";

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
        <li><span>Email :</span> {props.email}</li>
        <li><span>Téléphone :</span> {props.telephone}</li>
        <li><span>Filière :</span> {props.filiere}</li>
        <li><span>Année :</span> {props.anneeEtude}</li>
        <li><span>Groupe :</span> {props.groupe}</li>
        <li><span>Ville :</span> {ville}</li>
      </ul>

      <a className="btn-contact" href={`mailto:${props.email}`}>
        Contacter
      </a>
    </div>
  );
}

export default StudentCard;
