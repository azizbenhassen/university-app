import { useState } from "react";
import "./App.css";
import Header from "./components/Header.jsx";
import Navbar from "./components/Navbar.jsx";
import StudentCard from "./components/StudentCard.jsx";
import StudentForm from "./components/StudentForm.jsx";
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

  const [etudiantAModifier, setEtudiantAModifier] = useState(null);

  // Ajouter un étudiant (données reçues depuis StudentForm)
  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = {
      ...nouvelEtudiant,
      id: Date.now(),
      image: nouvelEtudiant.image || student1,
    };

    setEtudiants([...etudiants, etudiantAvecId]);
  }

  // 3. Supprimer un étudiant
  function supprimerEtudiant(id) {
    setEtudiants(etudiants.filter((etudiant) => etudiant.id !== id));

    // Si l'étudiant supprimé était en cours de modification, on quitte ce mode
    if (etudiantAModifier && etudiantAModifier.id === id) {
      setEtudiantAModifier(null);
    }
  }

  // Sélectionner l'étudiant à modifier : le formulaire passe en mode modification
  function modifierEtudiant(etudiant) {
    setEtudiantAModifier(etudiant);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Enregistrer les modifications envoyées par StudentForm
  function enregistrerModification(etudiantModifie) {
    setEtudiants((anciens) =>
      anciens.map((etudiant) =>
        etudiant.id === etudiantModifie.id
          ? { ...etudiantModifie, image: etudiantModifie.image || etudiant.image }
          : etudiant
      )
    );
    setEtudiantAModifier(null);
  }

  function annulerModification() {
    setEtudiantAModifier(null);
  }

  // 5. Filtrer les étudiants selon leur filière
  const etudiantsFiltres = etudiants.filter((etudiant) =>
    etudiant.filiere.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div className="app">
      <Header />
      <Navbar />

      <StudentForm
        key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
        onAjouterEtudiant={ajouterEtudiant}
        onModifierEtudiant={enregistrerModification}
        onAnnuler={annulerModification}
        etudiantAModifier={etudiantAModifier}
      />

      <section className="toolbar">
        <input
          type="text"
          className="search"
          placeholder="Filtrer par filière (ex : Génie Logiciel)..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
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
            etudiant={etudiant}
            onModifier={modifierEtudiant}
            onSupprimer={supprimerEtudiant}
          />
        ))}
      </main>

      <Footer />
    </div>
  );
}

export default App;
