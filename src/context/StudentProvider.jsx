import { useEffect, useState } from "react";
import { StudentContext } from "./StudentContext";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "../services/studentService";

// fetch() lève une TypeError quand le serveur est injoignable (backend arrêté)
function messageErreur(err) {
  return err instanceof TypeError
    ? "Impossible de contacter le serveur"
    : err.message;
}

export function StudentProvider({ children }) {
  const [etudiants, setEtudiants] = useState([]); // liste récupérée depuis l'API
  const [loading, setLoading] = useState(true); // chargement en cours ?
  const [error, setError] = useState(null); // message d'erreur éventuel

  // Récupérer les étudiants au démarrage (montage du Provider)
  useEffect(() => {
    getStudents()
      .then((data) => setEtudiants(data))
      .catch((err) => setError(messageErreur(err)))
      .finally(() => setLoading(false));
  }, []);

  // Recharger la liste (bouton « Réessayer » en cas d'erreur)
  async function chargerEtudiants() {
    try {
      setLoading(true);
      setError(null);
      const data = await getStudents();
      setEtudiants(data);
    } catch (err) {
      setError(messageErreur(err));
    } finally {
      setLoading(false);
    }
  }

  // Ajouter un étudiant (POST)
  async function ajouterEtudiant(nouvelEtudiant) {
    try {
      setError(null);
      const data = await addStudent(nouvelEtudiant);
      setEtudiants((anciens) => [...anciens, data]);
      return true;
    } catch (err) {
      setError(messageErreur(err));
      return false;
    }
  }

  // Modifier un étudiant (PUT)
  async function modifierEtudiant(etudiantModifie) {
    try {
      setError(null);
      const data = await updateStudent(etudiantModifie.id, etudiantModifie);
      setEtudiants((anciens) =>
        anciens.map((etudiant) =>
          etudiant.id === data.id ? data : etudiant
        )
      );
      return true;
    } catch (err) {
      setError(messageErreur(err));
      return false;
    }
  }

  // Supprimer un étudiant (DELETE)
  async function supprimerEtudiant(id) {
    try {
      setError(null);
      await deleteStudent(id);
      setEtudiants((anciens) => anciens.filter((etudiant) => etudiant.id !== id));
      return true;
    } catch (err) {
      setError(messageErreur(err));
      return false;
    }
  }

  return (
    <StudentContext.Provider
      value={{
        etudiants,
        loading,
        error,
        chargerEtudiants,
        ajouterEtudiant,
        modifierEtudiant,
        supprimerEtudiant,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}
