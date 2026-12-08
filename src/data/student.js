// Depuis le TP6, les étudiants ne sont plus stockés ici :
// ils sont récupérés depuis l'API REST (JSON Server, voir src/services/studentService.js).
import DefaultImage from "../assets/student.svg";

// Image affichée lorsqu'un étudiant n'a pas de photo
export const imageParDefaut = DefaultImage;

// Filières proposées dans le formulaire (mêmes valeurs que dans le backend)
export const filieres = [
  { value: "GLSI", label: "GLSI - Génie Logiciel et Systèmes d'Information" },
  { value: "RT", label: "RT - Réseaux et Télécommunications" },
];
