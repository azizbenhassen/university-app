import { useContext, useState } from "react";
import { StudentContext } from "../context/StudentContext";
import StudentCard from "../components/StudentCard.jsx";
import StudentForm from "../components/StudentForm.jsx";
import "./Pages.css";

function Etudiants() {
  // Les données viennent directement du contexte (plus de props depuis App)
  const { etudiants, ajouterEtudiant, modifierEtudiant } =
    useContext(StudentContext);

  const [recherche, setRecherche] = useState("");
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);

  // Sélectionner l'étudiant à modifier : le formulaire passe en mode modification
  function selectionnerEtudiant(etudiant) {
    setEtudiantAModifier(etudiant);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function enregistrerModification(etudiantModifie) {
    modifierEtudiant(etudiantModifie);
    setEtudiantAModifier(null);
  }

  // Si l'étudiant en cours de modification a été supprimé, on quitte ce mode
  const etudiantSelectionne =
    etudiantAModifier &&
    etudiants.some((etudiant) => etudiant.id === etudiantAModifier.id)
      ? etudiantAModifier
      : null;

  // Filtrer les étudiants selon leur filière
  const etudiantsFiltres = etudiants.filter((etudiant) =>
    etudiant.filiere.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <>
      <StudentForm
        key={etudiantSelectionne ? etudiantSelectionne.id : "nouveau"}
        onAjouterEtudiant={ajouterEtudiant}
        onModifierEtudiant={enregistrerModification}
        onAnnuler={() => setEtudiantAModifier(null)}
        etudiantAModifier={etudiantSelectionne}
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

      <div className="container">
        {etudiantsFiltres.length === 0 && (
          <p className="vide">Aucun étudiant ne correspond à cette filière.</p>
        )}

        {etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            etudiant={etudiant}
            onModifier={selectionnerEtudiant}
          />
        ))}
      </div>
    </>
  );
}

export default Etudiants;
