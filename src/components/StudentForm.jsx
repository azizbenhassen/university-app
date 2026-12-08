import { useState } from "react";
import "./StudentForm.css";

const FILIERES = [
  "Génie Logiciel et Systèmes d'Information",
  "Réseaux et Télécommunications",
  "Informatique de Gestion",
  "Business Intelligence",
];

function StudentForm({
  onAjouterEtudiant,
  onModifierEtudiant,
  onAnnuler,
  etudiantAModifier,
}) {
  // Composants contrôlés : chaque champ est relié à un state
  // (pré-rempli si un étudiant est sélectionné pour la modification)
  const [nom, setNom] = useState(etudiantAModifier?.nom || "");
  const [prenom, setPrenom] = useState(etudiantAModifier?.prenom || "");
  const [email, setEmail] = useState(etudiantAModifier?.email || "");
  const [telephone, setTelephone] = useState(etudiantAModifier?.telephone || "");
  const [filiere, setFiliere] = useState(etudiantAModifier?.filiere || "");
  const [anneeEtude, setAnneeEtude] = useState(etudiantAModifier?.anneeEtude || "");
  const [groupe, setGroupe] = useState(etudiantAModifier?.groupe || "");
  const [ville, setVille] = useState(etudiantAModifier?.ville || "");
  const [image, setImage] = useState(etudiantAModifier?.image || "");

  const [erreurs, setErreurs] = useState({});

  function handleImageChange(e) {
    const fichier = e.target.files[0];
    if (fichier) {
      setImage(URL.createObjectURL(fichier));
    }
  }

  function validerFormulaire() {
    const nouvellesErreurs = {};

    if (!nom.trim()) {
      nouvellesErreurs.nom = "Le nom est obligatoire";
    }

    if (!prenom.trim()) {
      nouvellesErreurs.prenom = "Le prénom est obligatoire";
    }

    if (!email.trim()) {
      nouvellesErreurs.email = "L'email est obligatoire";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nouvellesErreurs.email = "Le format de l'email n'est pas valide";
    }

    if (!telephone.trim()) {
      nouvellesErreurs.telephone = "Le téléphone est obligatoire";
    } else if (!/^\+?[0-9\s]{8,15}$/.test(telephone.trim())) {
      nouvellesErreurs.telephone = "Le téléphone doit contenir au moins 8 chiffres";
    }

    if (!filiere) {
      nouvellesErreurs.filiere = "Veuillez choisir une filière";
    }

    setErreurs(nouvellesErreurs);
    // true : aucune erreur / false : au moins une erreur
    return Object.keys(nouvellesErreurs).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!validerFormulaire()) {
      return;
    }

    const etudiant = {
      nom: nom.trim(),
      prenom: prenom.trim(),
      email: email.trim(),
      telephone: telephone.trim(),
      filiere,
      anneeEtude: anneeEtude.trim(),
      groupe: groupe.trim(),
      ville: ville.trim(),
      image,
    };

    if (etudiantAModifier) {
      onModifierEtudiant({ ...etudiant, id: etudiantAModifier.id });
    } else {
      onAjouterEtudiant(etudiant);

      // Vider le formulaire après l'ajout
      setNom("");
      setPrenom("");
      setEmail("");
      setTelephone("");
      setFiliere("");
      setAnneeEtude("");
      setGroupe("");
      setVille("");
      setImage("");
      e.target.reset();
    }
  }

  return (
    // noValidate : on garde les attributs HTML (required, type="email"...)
    // mais ce sont nos propres messages d'erreur React qui s'affichent
    <form className="student-form" onSubmit={handleSubmit} noValidate>
      <h2>{etudiantAModifier ? "Modifier un étudiant" : "Ajouter un étudiant"}</h2>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="nom">Nom *</label>
          <input
            type="text"
            id="nom"
            name="nom"
            placeholder="Ex : Boubaker"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            className={erreurs.nom ? "input-erreur" : ""}
            required
          />
          {erreurs.nom && <p className="erreur">{erreurs.nom}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="prenom">Prénom *</label>
          <input
            type="text"
            id="prenom"
            name="prenom"
            placeholder="Ex : Slim"
            value={prenom}
            onChange={(e) => setPrenom(e.target.value)}
            className={erreurs.prenom ? "input-erreur" : ""}
            required
          />
          {erreurs.prenom && <p className="erreur">{erreurs.prenom}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Ex : slim@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={erreurs.email ? "input-erreur" : ""}
            required
          />
          {erreurs.email && <p className="erreur">{erreurs.email}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="telephone">Téléphone *</label>
          <input
            type="tel"
            id="telephone"
            name="telephone"
            placeholder="Ex : +216 99 999 999"
            value={telephone}
            onChange={(e) => setTelephone(e.target.value)}
            className={erreurs.telephone ? "input-erreur" : ""}
            required
          />
          {erreurs.telephone && <p className="erreur">{erreurs.telephone}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="filiere">Filière *</label>
          <select
            id="filiere"
            name="filiere"
            value={filiere}
            onChange={(e) => setFiliere(e.target.value)}
            className={erreurs.filiere ? "input-erreur" : ""}
            required
          >
            <option value="">-- Choisir une filière --</option>
            {FILIERES.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
          {erreurs.filiere && <p className="erreur">{erreurs.filiere}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="anneeEtude">Année d'étude</label>
          <input
            type="text"
            id="anneeEtude"
            name="anneeEtude"
            placeholder="Ex : 2ème année"
            value={anneeEtude}
            onChange={(e) => setAnneeEtude(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="groupe">Groupe</label>
          <input
            type="text"
            id="groupe"
            name="groupe"
            placeholder="Ex : GLSI 2"
            value={groupe}
            onChange={(e) => setGroupe(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="ville">Ville</label>
          <input
            type="text"
            id="ville"
            name="ville"
            placeholder="Ex : Mahdia"
            value={ville}
            onChange={(e) => setVille(e.target.value)}
          />
        </div>

        <div className="form-group form-group-full">
          <label htmlFor="image">Photo</label>
          <div className="image-row">
            <input
              type="file"
              id="image"
              name="image"
              accept="image/*"
              onChange={handleImageChange}
            />
            {image && <img className="apercu" src={image} alt="Aperçu" />}
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-submit">
          {etudiantAModifier ? "Enregistrer les modifications" : "Ajouter"}
        </button>
        {etudiantAModifier && (
          <button type="button" className="btn-cancel" onClick={onAnnuler}>
            Annuler
          </button>
        )}
      </div>
    </form>
  );
}

export default StudentForm;
