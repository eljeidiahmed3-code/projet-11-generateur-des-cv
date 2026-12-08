# Générateur de CV dynamique

Projet Front-End (HTML, CSS, JavaScript pur) – Développement Web, AU 2026/2027
École Supérieure de Commerce de Sfax – Sujet 11

**Auteur :** Wala Chemingui

## Description

Application web qui permet de saisir ses informations dans un formulaire et de voir son CV se mettre à jour **en temps réel**, puis de l'imprimer ou de l'enregistrer en PDF. Aucun framework ni bibliothèque : uniquement HTML, CSS et JavaScript.

## Liens

- Rendu final (GitHub Pages) : **https://VOTRE_PSEUDO.github.io/NOM_DU_DEPOT/**
- Dépôt GitHub : https://github.com/VOTRE_PSEUDO/NOM_DU_DEPOT

## Fonctionnalités principales

- Aperçu instantané du CV à chaque frappe (événement `input`).
- Ajout et suppression dynamiques d'expériences et de formations.
- Compétences, langues et loisirs sous forme d'étiquettes (touche Entrée pour ajouter, clic sur × pour retirer).
- Photo de profil, recadrée automatiquement en carré.
- 3 modèles de CV (Classique, Moderne, Latéral) et choix de la couleur.
- Validation de l'email et du téléphone, avec message d'erreur.
- Sauvegarde automatique dans le `localStorage` : les données sont retrouvées au rechargement.
- Boutons « Exemple » et « Vider ».
- Impression et export PDF au format A4 (`window.print()` et `@media print`).
- Interface responsive et animations CSS (apparition des blocs ajoutés, boutons, apparition du CV).

## Technologies

HTML5, CSS3 (Grid, Flexbox, variables CSS, animations, `@media print`), JavaScript pur.

## Structure

```
index.html   structure de la page et du formulaire
style.css    mise en page, modèles de CV, animations, impression
script.js    logique : événements, DOM, validation, localStorage
README.md
```

## Nouveautés explorées

- **Délégation d'événements** : un seul écouteur sur le formulaire gère tous les champs, les étiquettes et leurs boutons de suppression.
- **`localStorage`** avec `JSON.stringify` / `JSON.parse` pour garder le CV entre deux visites.
- **`FileReader` et `<canvas>`** pour lire la photo, la recadrer en carré 240 px et la convertir en image JPEG.
- **Expressions régulières** pour valider l'email et le téléphone.
- **Feuille de style d'impression** (`@media print`, `@page`, `print-color-adjust`) pour exporter le CV en PDF.
- **Web Animations API** (`element.animate()`) pour animer l'apparition du CV.
- **Échappement du texte** (fonction `esc`) pour éviter d'injecter du HTML saisi par l'utilisateur.

## Difficultés rencontrées

1. Garder l'aperçu synchronisé avec un formulaire qui contient des blocs ajoutés dynamiquement.
2. Afficher une page A4 (794 px) dans un aperçu plus étroit, notamment sur téléphone.
3. À l'impression, le formulaire apparaissait et les couleurs de fond disparaissaient.
4. Les animations se rejouaient à chaque lettre tapée, car l'aperçu est reconstruit à chaque frappe.
5. Le texte saisi pouvait contenir du HTML et casser l'aperçu.

## Solutions apportées

1. Deux fonctions inverses, `collect()` (formulaire vers données) et `fill()` (données vers formulaire), et une fonction `update()` qui enchaîne validation, rendu et sauvegarde.
2. La fonction `fit()` réduit l'aperçu avec `zoom` selon la largeur disponible, et le remet à 1 avant l'impression (`beforeprint`).
3. `@media print` masque le formulaire et la barre du haut, et `print-color-adjust: exact` conserve les couleurs.
4. L'animation est appliquée sur l'élément `#cv` (qui n'est jamais recréé) et seulement au chargement ou au changement de modèle, pas à chaque frappe.
5. La fonction `esc()` remplace `& < > " '` avant d'insérer le texte dans le HTML.

Sources consultées : MDN Web Docs, documentation GitHub Pages, essais successifs dans le navigateur.

## Utilisation

1. Ouvrir le lien GitHub Pages (ou `index.html` dans un navigateur).
2. Remplir le formulaire, ou cliquer sur « Exemple ».
3. Choisir le modèle et la couleur.
4. Cliquer sur « Imprimer / PDF », puis choisir « Enregistrer au format PDF ».
