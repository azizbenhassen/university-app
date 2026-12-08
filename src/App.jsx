import { useState } from "react";
import "./App.css";
import Header from "./components/Header.jsx";
import Navbar from "./components/Navbar.jsx";
import StudentCard from "./components/StudentCard.jsx";
import Footer from "./components/Footer.jsx";
import student1 from "./assets/student.svg";
import student2 from "./assets/student2.svg";
import student3 from "./assets/student3.svg";

const etudiantsInitiaux = [
  {
    id: 1,
    prenom: "Slim",
    nom: "Boubaker",
    email: "slimboubaker@gmail.com",
    telephone: "+216 99 999 999",
    filiere: "Génie Logiciel et Systèmes d'Information",
    anneeEtude: "2ème année",
    groupe: "GLSI 2",
    ville: "Mahdia",
    image: student1,
  },
  {
    id: 2,
    prenom: "Sarra",
    nom: "Trabelsi",
    email: "sarra.trabelsi@gmail.com",
    telephone: "+216 22 345 678",
    filiere: "Réseaux et Télécommunications",
    anneeEtude: "2ème année",
    groupe: "RT 1",
    ville: "Sousse",
    image: student2,
  },
  {
    id: 3,
    prenom: "Mariem",
    nom: "Khalfallah",
    email: "mariem.khalfallah@gmail.com",
    telephone: "+216 55 123 456",
    filiere: "Informatique de Gestion",
    anneeEtude: "2ème année",
    groupe: "IG 2",
    // pas de ville : la valeur par défaut "Non renseignée" sera affichée
    image: student3,
  },
];

function App() {
  const [etudiants, setEtudiants] = useState(etudiantsInitiaux);
  const [recherche, setRecherche] = useState("");

  // 1. Ajouter un étudiant
  function ajouterEtudiant() {
    const nouvelEtudiant = {
      id: Date.now(),
      prenom: "Yassine",
      nom: "Ben Salem",
      email: `yassine.bensalem${etudiants.length + 1}@gmail.com`,
      telephone: "+216 44 444 444",
      filiere: "Génie Logiciel et Systèmes d'Information",
      anneeEtude: "2ème année",
      groupe: "GLSI 2",
      ville: "Monastir",
      image: student1,
    };

    setEtudiants([...etudiants, nouvelEtudiant]);
  }

  // 3. Supprimer un étudiant
  function supprimerEtudiant(id) {
    setEtudiants(etudiants.filter((etudiant) => etudiant.id !== id));
  }

  // 4. Modifier le prénom d'un étudiant
  function modifierEtudiant(id) {
    const nouveauPrenom = prompt("Nouveau prénom :");

    if (nouveauPrenom !== null && nouveauPrenom.trim() !== "") {
      setEtudiants((anciens) =>
        anciens.map((etudiant) =>
          etudiant.id === id
            ? { ...etudiant, prenom: nouveauPrenom.trim() }
            : etudiant
        )
      );
    }
  }

  // 5. Filtrer les étudiants selon leur filière
  const etudiantsFiltres = etudiants.filter((etudiant) =>
    etudiant.filiere.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div className="app">
      <Header />
      <Navbar />

      <section className="toolbar">
        <input
          type="text"
          className="search"
          placeholder="Filtrer par filière (ex : Génie Logiciel)..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        <button className="btn-add" onClick={ajouterEtudiant}>
          Ajouter un étudiant
        </button>
      </section>

      <p className="compteur">
        {etudiantsFiltres.length} étudiant(s) affiché(s)
      </p>

      <main className="container">
        {etudiantsFiltres.length === 0 && (
          <p className="vide">Aucun étudiant ne correspond à cette filière.</p>
        )}

        {etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            id={etudiant.id}
            prenom={etudiant.prenom}
            nom={etudiant.nom}
            email={etudiant.email}
            telephone={etudiant.telephone}
            filiere={etudiant.filiere}
            anneeEtude={etudiant.anneeEtude}
            groupe={etudiant.groupe}
            ville={etudiant.ville}
            image={etudiant.image}
            onSupprimer={supprimerEtudiant}
            onModifier={modifierEtudiant}
          />
        ))}
      </main>

      <Footer />
    </div>
  );
}

export default App;
