# Post-it

Post-it est une application de gestion de tâches inspirée des post-it, développée avec Vue 3 et Vite. Elle permet de créer, consulter, modifier et supprimer des notes, avec une interface simple et moderne.

## Fonctionnalités

- Liste des tâches avec pagination
- Création d’une nouvelle note
- Consultation détaillée d’une tâche
- Modification d’une note existante
- Suppression d’une tâche
- Intégration avec une API distante pour la persistance des données
- Interface responsive en Tailwind CSS

## Stack technique

- Vue 3
- Vite
- Pinia
- Vue Router
- Tailwind CSS

## Pré-requis

- Node.js 20 ou plus
- npm

## Installation

```bash
npm install
```

## Lancer le projet en mode développement

```bash
npm run dev
```

## Construire le projet pour la production

```bash
npm run build
```

## Aperçu de l’architecture

```text
src/
├── components/
│   ├── AccueilPages.vue
│   ├── CreateCard.vue
│   ├── DisplayCard.vue
│   ├── FooterPost.vue
│   └── NavBar.vue
├── router/
│   └── index.js
├── stores/
│   └── taches.js
├── views/
│   ├── CreateCardView.vue
│   ├── DisplayAllCardView.vue
│   ├── HomeView.vue
│   ├── ShowCardView.vue
│   └── UpdateCardView.vue
├── App.vue
├── main.js
└── style.css
```

## API utilisée

L’application consomme une API publique hébergée sur :

```text
https://postit.zoul.dev/notes
```

Les opérations principales sont :

- GET /notes : récupération des notes
- POST /notes : création d’une note
- PUT /notes/:id : modification d’une note
- DELETE /notes/:id : suppression d’une note

## Points importants

- Le store Pinia centralise les appels API et la logique de données.
- La création et la mise à jour envoient des données nettoyées pour éviter les erreurs de format.
- Le projet a été ajusté pour éviter des incohérences de navigation et de structure.

## Auteur

Projet réalisé par DEXQUIS-Jr.
