import { useContext, useState } from "react";
import { StudentContext } from "../context/StudentContext";
import StudentCard from "../components/StudentCard.jsx";
import StudentForm from "../components/StudentForm.jsx";
import "./Pages.css";

function Etudiants() {
  // Les données et les opérations CRUD viennent du contexte
  const {
    etudiants,
    loading,
    error,
    chargerEtudiants,
    ajouterEtudiant,
    modifierEtudiant,
  } = useContext(StudentContext);

  const [recherche, setRecherche] = useState("");
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);

  // Ajouter : le formulaire transmet les données, le Provider appelle l'API
  async function handleAjouter(nouvelEtudiant) {
    return await ajouterEtudiant(nouvelEtudiant);
  }

  // Modifier : le Provider appelle l'API puis on ferme le mode modification
  async function handleModifier(etudiantModifie) {
    const ok = await modifierEtudiant(etudiantModifie);
    if (ok) {
      setEtudiantAModifier(null);
    }
    return ok;
  }

  function selectionnerEtudiant(etudiant) {
    setEtudiantAModifier(etudiant);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Gérer le chargement
  if (loading) {
    return <p className="message-etat">Chargement des étudiants...</p>;
  }

  // Gérer les erreurs (impossible de récupérer la liste)
  if (error && etudiants.length === 0) {
    return (
      <div className="message-etat message-erreur">
        <p>Erreur : {error}</p>
        <p className="aide">
          Vérifiez que le backend JSON Server est démarré sur http://localhost:3000
        </p>
        <button className="btn-reessayer" onClick={chargerEtudiants}>
          Réessayer
        </button>
      </div>
    );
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
      {/* Erreur lors d'un ajout / modification / suppression */}
      {error && <p className="bandeau-erreur">{error}</p>}

      <StudentForm
        key={etudiantSelectionne ? etudiantSelectionne.id : "nouveau"}
        onAjouterEtudiant={handleAjouter}
        onModifierEtudiant={handleModifier}
        onAnnuler={() => setEtudiantAModifier(null)}
        etudiantAModifier={etudiantSelectionne}
      />

      <section className="toolbar">
        <input
          type="text"
          className="search"
          placeholder="Filtrer par filière (ex : GLSI, RT)..."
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
