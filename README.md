# Développement d'applications mobiles pour iOS

Site du cours : 13 modules, laboratoires, évaluations et gabarits. HTML, CSS et JavaScript simples, sans rien à compiler.

## Publier sur GitHub Pages

1. Créez un dépôt public sur GitHub, par exemple `cours-ios`.
2. Dans le dépôt, choisissez **Add file → Upload files**.
3. Glissez-y tout le contenu de ce dossier (pas le dossier lui-même) : `index.html` doit se trouver à la racine.
4. Cliquez sur **Commit changes**.
5. Ouvrez **Settings → Pages**. Sous **Build and deployment**, choisissez **Deploy from a branch**, puis `main` et `/ (root)`, et cliquez sur **Save**.
6. Après quelques minutes, le site est en ligne à l'adresse `https://VOTRE-NOM.github.io/cours-ios/`.

## Modifier le contenu

| Fichier | Contenu |
|---|---|
| `index.html` | Accueil |
| `modules/01.html` à `modules/13.html` | Modules et laboratoires |
| `laboratoires.html` | Liste des laboratoires |
| `evaluations.html` | Évaluations formatives et sommatives |
| `gabarits.html` | Code de départ |
| `assets/style.css` | Couleurs et mise en page |
| `assets/site.js` | Recherche, thème, bouton Copier, progression |
| `assets/recherche.js` | Texte utilisé par la recherche |

Une modification envoyée sur la branche `main` met le site à jour automatiquement. La recherche lit `assets/recherche.js` : si vous changez beaucoup de texte dans un module, mettez aussi ce fichier à jour.
