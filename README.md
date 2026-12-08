# university-app

Projet React + Vite réalisé dans le cadre des TP de Framework Web côté client (GLSI 2, 2026–2027).

## TP1 – Introduction à React JS
- Fiche étudiant affichée avec JSX
- Photo de l'étudiant, CSS personnalisé
- Bouton « Contacter » qui ouvre un e-mail vers l'étudiant

## TP2 – JSX, Composants et Props
- Composants séparés dans `src/components` : `Header`, `Navbar`, `StudentCard`, `Footer`
- Données transmises à `StudentCard` avec les props
- Tableau de plusieurs étudiants affiché avec `map()` et une `key` unique (l'email)
- Valeur par défaut pour la ville (« Non renseignée »)
- Un fichier CSS par composant

## TP3 – État, événements et affichage conditionnel
- Liste des étudiants gérée avec `useState`
- Bouton « Ajouter un étudiant » (spread syntax `[...etudiants, nouvelEtudiant]`)
- Bouton « Afficher / Masquer les coordonnées » propre à chaque fiche (état booléen, `&&`, ternaire)
- Bouton « Supprimer » (`filter()` + prop `onSupprimer`)
- Bouton « Modifier » le prénom (`prompt()` + `map()` + prop `onModifier`)
- Champ de recherche pour filtrer les étudiants selon leur filière

## TP4 – Formulaires et validation des données
- Composant `StudentForm` pour **ajouter** et **modifier** un étudiant (même formulaire)
- Composants contrôlés avec `useState`, `value` et `onChange` (input, select, file)
- Sélection d'une photo avec `URL.createObjectURL()` et aperçu
- Mode modification : formulaire pré-rempli (`?.` et `|| ""`), `key` pour réinitialiser le formulaire
- Validation : champs obligatoires, format de l'email, téléphone, messages d'erreur affichés sous chaque champ

## TP5 – Navigation avec React Router et partage des données
- Organisation du projet en dossiers `components`, `data`, `pages` et `context`
- Données initiales déplacées dans `src/data/student.js`
- Pages : `Home`, `Etudiants`, `DetailEtudiant`, `Contact`, `NotFound`
- Navigation avec React Router (`BrowserRouter`, `Routes`, `Route`) et liens `NavLink` dans la Navbar
- Page de détails d'un étudiant selon son identifiant (`/etudiants/:id`, `useParams()`)
- Partage de la liste des étudiants avec Context API (`StudentContext`, `StudentProvider`, `useContext()`)

## TP6 – API REST et communication avec un Backend
- Backend simulé avec JSON Server : [university-app-backend](https://github.com/sirineelayeb/university-app-backend)
- Service `src/services/studentService.js` regroupant les opérations CRUD avec `fetch()` :
  `getStudents()` (GET), `addStudent()` (POST), `updateStudent()` (PUT), `deleteStudent()` (DELETE)
- `StudentProvider` charge les étudiants au démarrage avec `useEffect` et appelle le service pour chaque opération
- Gestion du chargement (`loading`) et des erreurs (`error`) avec bouton « Réessayer »
- Persistance des données : les modifications sont enregistrées dans `db.json` et conservées après actualisation
- Les photos choisies dans le formulaire sont enregistrées en data URL (max 1 Mo)

## Lancer le projet

1. Démarrer le backend (dans un autre terminal) :

```bash
git clone https://github.com/sirineelayeb/university-app-backend
cd university-app-backend
npm install
npm start
```

2. Démarrer le frontend :

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:5173
