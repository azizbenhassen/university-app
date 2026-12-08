import SlimImage from "../assets/student.svg";
import SarraImage from "../assets/student2.svg";
import MariemImage from "../assets/student3.svg";

export const initialEtudiants = [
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
    image: SlimImage,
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
    image: SarraImage,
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
    image: MariemImage,
  },
];

// Image utilisée si aucun fichier n'est choisi dans le formulaire
export const imageParDefaut = SlimImage;
