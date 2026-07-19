# Portfolio - Spark Template

Un portfolio moderne et professionnel construit avec les dernières technologies web.

## 🎯 Objectif du Projet

Ce projet est un site portfolio personnel conçu pour présenter :
- **Profil professionnel** : Une page d'accueil attrayante avec présentation
- **Expériences** : Historique professionnel et parcours
- **Projets** : Galerie de projets réalisés
- **Services** : Compétences et services offerts
- **Contact** : Formulaire de contact pour les demandes

C'est une solution complète et moderne pour créer une présence professionnelle en ligne impressionnante.

## 🛠️ Technologies Utilisées

### Frontend Framework
- **React 18+** : Bibliothèque UI moderne
- **TypeScript** : Typage statique pour une meilleure maintenabilité
- **React Router v6** : Navigation entre les pages

### Build & Compilation
- **Vite** : Bundler ultra-rapide et outil de développement
- **Vite Tailwind Plugin** : Intégration optimisée de Tailwind CSS
- **SWC** : Compilateur JavaScript ultra-rapide

### Styling
- **Tailwind CSS 4** : Framework CSS utilitaire
- **Tailwind Container Queries** : Requêtes de conteneur CSS
- **@radix-ui/colors** : Système de couleurs cohérent

### Composants UI
- **Radix UI** : Composants accessibles et non stylisés
- **Shadcn/ui** : Composants Radix UI stylisés avec Tailwind
- **Phosphor Icons** : Bibliothèque d'icônes moderne
- **Heroicons** : Icônes SVG de haute qualité

### Formulaires & Data
- **React Hook Form** : Gestion légère des formulaires
- **TanStack React Query** : Gestion avancée du state et du cache
- **Zod** : Validation de schémas TypeScript

### Notifications & UX
- **Sonner** : Système de toasts élégant
- **Framer Motion** : Animations fluides (si utilisé dans les composants)

### Autres Outils
- **Octokit Core** : API GitHub intégrée
- **GitHub Spark** : Composants GitHub avancés
- **ESLint** : Linter pour maintenir la qualité du code

## 📁 Structure du Projet

```
portfolio/
├── src/
│   ├── components/        # Composants réutilisables
│   │   ├── ui/           # Composants UI primitifs (Shadcn/ui)
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Experience.tsx
│   │   ├── Hero.tsx
│   │   ├── Navigation.tsx
│   │   └── ...autres composants
│   ├── pages/            # Pages principales
│   │   ├── Home.tsx
│   │   ├── Experiences.tsx
│   │   ├── Projects.tsx
│   │   ├── ServicesPage.tsx
│   │   └── ContactPage.tsx
│   ├── hooks/            # Hooks React personnalisés
│   ├── lib/              # Utilitaires et helpers
│   ├── styles/           # Styles globaux
│   ├── App.tsx           # Composant racine
│   └── main.tsx          # Point d'entrée
├── public/               # Ressources statiques
├── index.html            # HTML principal
├── vite.config.ts        # Configuration Vite
├── tailwind.config.js    # Configuration Tailwind
├── tsconfig.json         # Configuration TypeScript
├── package.json          # Dépendances et scripts
└── README.md             # Ce fichier
```

## 📄 Configuration

### Tailwind CSS
Configuration dans [tailwind.config.js](tailwind.config.js) pour les couleurs, polices et extensions personnalisées.

### TypeScript
Configuré via [tsconfig.json](tsconfig.json) avec des aliases de chemin (`@` → `src/`)

### Vite
Configuré via [vite.config.ts](vite.config.ts) avec React et Tailwind CSS intégrés

## 🎨 Features

✅ Design moderne et responsive
✅ Navigation fluide avec React Router
✅ Formulaire de contact fonctionnel
✅ Système de composants réutilisables
✅ Mode sombre/clair supporté
✅ Performance optimisée (Vite + SWC)
✅ Accessibilité (Radix UI)
✅ SEO-friendly
✅ TypeScript pour la sécurité des types

## 📱 Pages Disponibles

- **/** : Accueil / Page principale
- **/experiences** : Expériences professionnelles
- **/projets** : Galerie de projets
- **/services** : Services et compétences
- **/contact** : Formulaire de contact

## 🔧 Développement

### Ajouter un nouveau composant
1. Créer le fichier dans `src/components/`
2. Utiliser les composants UI de `src/components/ui/`
3. Importer et utiliser dans vos pages

### Ajouter une nouvelle page
1. Créer le fichier dans `src/pages/`
2. Ajouter une route dans `App.tsx`
3. Ajouter le lien dans la navigation

## 📦 Dépendances Principales

- react@^18
- typescript@^5
- tailwindcss@^4
- vite@^5
- @radix-ui/* (composants accessibles)
- react-router-dom@^6
- react-hook-form@^7
- @tanstack/react-query@^5


## 📝 Licence

Voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 👤 Auteur

Portfolio personnel créé avec Spark Template

