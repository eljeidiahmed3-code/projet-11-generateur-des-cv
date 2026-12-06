# Générateur de CV dynamique

Projet Front-End — Développement Web (AU 2026-2027)
**Type :** Outil · **Notions :** DOM, événements

## Description
Application web qui permet de saisir ses informations dans un formulaire et de voir son CV se mettre à jour **en temps réel**, puis de l'imprimer ou de l'enregistrer en PDF.

## Fonctionnalités
- Aperçu instantané du CV (événement `input`)
- Ajout / suppression dynamique d'expériences et de formations
- Compétences, langues et loisirs sous forme d'étiquettes (touche Entrée, clic sur × pour retirer)
- Photo de profil (recadrée automatiquement)
- 3 modèles (Classique, Moderne, Latéral) et choix de la couleur
- Validation de l'email et du téléphone
- Sauvegarde automatique dans `localStorage`
- Impression / export PDF au format A4 (`window.print()`)

## Technologies
HTML5, CSS3 (Grid, Flexbox, variables CSS, `@media print`), JavaScript pur (aucune bibliothèque).

## Lancer le projet
Ouvrir `index.html` dans un navigateur. Aucune installation n'est nécessaire.

## Structure
```
index.html   structure de la page et du formulaire
style.css    mise en page, modèles de CV, styles d'impression
script.js    logique : événements, DOM, validation, localStorage
```

## Notions JavaScript utilisées
`querySelector`, `addEventListener` (délégation d'événements), `createElement`, `appendChild`, `remove`, `innerHTML`, `classList.toggle`, `FileReader`, `canvas`, `localStorage`, expressions régulières.

## Démo
Site GitHub Pages : _à compléter_

## Auteur
Wala Chemingui — ESC
