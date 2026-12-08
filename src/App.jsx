import "./App.css";
import photo from "./assets/student.svg";

const student = {
  nom: "Slim Boubaker",
  email: "slimboubaker@gmail.com",
  telephone: "+216 99 999 999",
  filiere: "Génie Logiciel et Systèmes d'Information",
  annee: "2ème année",
  groupe: "GLSI 2",
  ville: "Mahdia",
};

function App() {
  return (
    <div className="card">
      <img className="photo" src={photo} alt={`Photo de ${student.nom}`} />

      <h1>Fiche étudiant</h1>

      <ul className="infos">
        <li><span>Nom &amp; Prénom :</span> {student.nom}</li>
        <li><span>Email :</span> {student.email}</li>
        <li><span>Téléphone :</span> {student.telephone}</li>
        <li><span>Filière :</span> {student.filiere}</li>
        <li><span>Année d'étude :</span> {student.annee}</li>
        <li><span>Groupe :</span> {student.groupe}</li>
        <li><span>Ville :</span> {student.ville}</li>
      </ul>

      <a className="btn-contact" href={`mailto:${student.email}`}>
        Contacter
      </a>
    </div>
  );
}

export default App;
