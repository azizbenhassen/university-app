import { useState } from "react";
import { StudentContext } from "./StudentContext";
import { initialEtudiants, imageParDefaut } from "../data/student";

export function StudentProvider({ children }) {
  const [etudiants, setEtudiants] = useState(initialEtudiants);

  // Ajouter un étudiant (données reçues depuis StudentForm)
  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = {
      ...nouvelEtudiant,
      id: Date.now(),
      image: nouvelEtudiant.image || imageParDefaut,
    };
    setEtudiants((anciens) => [...anciens, etudiantAvecId]);
  }

  // Supprimer un étudiant
  function supprimerEtudiant(id) {
    setEtudiants((anciens) => anciens.filter((etudiant) => etudiant.id !== id));
  }

  // Enregistrer les modifications d'un étudiant
  function modifierEtudiant(etudiantModifie) {
    setEtudiants((anciens) =>
      anciens.map((etudiant) =>
        etudiant.id === etudiantModifie.id
          ? { ...etudiantModifie, image: etudiantModifie.image || etudiant.image }
          : etudiant
      )
    );
  }

  return (
    <StudentContext.Provider
      value={{
        etudiants,
        setEtudiants,
        ajouterEtudiant,
        supprimerEtudiant,
        modifierEtudiant,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}
