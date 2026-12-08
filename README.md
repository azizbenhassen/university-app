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

## Lancer le projet

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:5173
