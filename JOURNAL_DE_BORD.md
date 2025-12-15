# 📘 Rapport de Projet : Application "TechStore" (Vue.js 3)

**Auteur :** [Ton Prénom] [Ton Nom]
**Cours :** Atelier Framework Front-End (Vue.js)
**Date :** Décembre 2025

---

## 📑 Table des Matières
1. [Introduction & Objectifs](#1-introduction--objectifs)
2. [Installation & Lancement](#2-installation--lancement)
3. [Choix Techniques (Fiche Technique)](#3-choix-techniques)
4. [Fonctionnalités Implémentées](#4-fonctionnalités-implémentées)
5. [Journal de Bord (Difficultés & Solutions)](#5-journal-de-bord)
6. [🎓 Script de Présentation (Q&A pour l'Oral)](#6-script-de-présentation-qa)

---

## 1. Introduction & Objectifs
L'objectif de ce projet était de développer une application web de **catalogue produit interactif** en utilisant le framework **Vue.js 3**. 
Le projet devait respecter un cahier des charges précis incluant l'affichage dynamique de données, la gestion d'un panier, des filtres, et une interface soignée, tout en restant dans un cadre pédagogique (niveau Bachelor).

---

## 2. Installation & Lancement

Pour tester le projet sur votre machine :

1.  **Prérequis** : Avoir Node.js installé.
2.  **Installation des dépendances** :
    ```bash
    npm install
    ```
3.  **Lancement du serveur de développement** :
    ```bash
    npm run dev
    ```
4.  **Accès** : Ouvrir `http://localhost:5173` dans le navigateur.

---

## 3. Choix Techniques

### ⚡ Framework : Vue.js 3 (Composition API)
J'ai choisi d'utiliser la **Composition API** (`<script setup>`) plutôt que l'Options API.
*   **Pourquoi ?** C'est la méthode moderne recommandée par Vue. Elle permet de mieux organiser le code par fonctionnalité (logique groupée) et facilite la réutilisation du code. C'est aussi plus proche du JavaScript standard.

### 🎨 CSS : Tailwind CSS
Au lieu d'écrire du CSS classique dans chaque fichier `.vue`, j'ai utilisé **Tailwind CSS**.
*   **Pourquoi ?** Pour la rapidité de développement. Les classes utilitaires (ex: `flex`, `p-4`, `text-center`) permettent de styliser directement dans le HTML sans faire d'allers-retours entre les fichiers. Cela garantit aussi une cohérence visuelle (espacements, couleurs standards).

### 🛠️ Build Tool : Vite
*   **Pourquoi ?** Vite est extrêmement rapide comparé à Webpack. Le démarrage du serveur est instantané grâce à l'utilisation des modules ES natifs du navigateur.

### 📦 Gestion des Icônes : FontAwesome
*   **Pourquoi ?** Une bibliothèque standard et complète pour avoir des icônes vectorielles (SVG) de qualité (panier, cœur, poubelle, etc.) facilement intégrables.

---

## 4. Fonctionnalités Implémentées

1.  **Catalogue Dynamique** : Affichage des produits via une boucle `v-for` à partir d'un fichier de données JSON/TypeScript.
2.  **Filtres & Recherche** :
    *   Filtrage par catégorie.
    *   Barre de recherche textuelle (nom du produit).
    *   Utilisation de `computed properties` pour une mise à jour instantanée sans rechargement.
3.  **Panier d'Achat** :
    *   Ajout/Suppression de produits.
    *   Calcul automatique du total.
    *   Persistance des données via `localStorage` (le panier reste après rafraîchissement).
4.  **Favoris (Wishlist)** :
    *   Mise en favoris des produits.
    *   Affichage dédié des favoris.
5.  **Détail Produit** : Affichage d'une modale avec les informations complètes du produit.
6.  **Thème Sombre/Clair** : Toggle pour changer l'apparence globale de l'application.
7.  **Formulaire d'Ajout** : Possibilité d'ajouter un nouveau produit dynamiquement (temporaire pour la session).

---

## 5. Journal de Bord

### 📅 Semaine 1 : Découverte et Structure
*   **Défi** : Comprendre la structure de fichiers de Vite/Vue.
*   **Solution** : J'ai nettoyé le projet initial pour ne garder que l'essentiel (`App.vue`, `main.ts`) et j'ai créé mes premiers composants dans `src/components`.

### 📅 Semaine 2 : La Réactivité
*   **Défi** : Faire communiquer le bouton "Ajouter au panier" (dans `ProductCard`) avec le panier (dans `Index`).
*   **Solution** : J'ai appris le pattern **Props/Emits**. Le parent passe les données (`props`) et l'enfant envoie des signaux (`emit`) quand une action se produit.

### 📅 Semaine 3 : Logique Avancée
*   **Défi** : Gérer les filtres combinés (Catégorie + Recherche).
*   **Solution** : Au début, j'avais deux fonctions séparées qui se marchaient dessus. J'ai tout regroupé dans une seule **Computed Property** `filteredProducts` qui prend en compte les deux critères en même temps. C'est beaucoup plus propre.

---

## 6. 🎓 Script de Présentation (Q&A)

*Utilise cette section pour répondre aux questions du jury lors de l'oral.*

### 🟢 Sur Vue.js
**Q : Pourquoi Vue.js et pas React ?**
**R :** Vue sépare mieux la structure (HTML) de la logique (JS), ce qui je trouve plus lisible pour débuter. De plus, son système de réactivité (les `ref` et `computed`) est très intuitif : on change une variable, et l'interface se met à jour toute seule.

**Q : C'est quoi le `v-model` que tu as utilisé ?**
**R :** C'est une directive qui crée une liaison bidirectionnelle (two-way binding). Par exemple, sur ma barre de recherche : si je tape du texte, la variable `searchQuery` se met à jour. Si je vide la variable par le code, le champ input se vide aussi.

### 🟢 Sur le Code
**Q : Comment gères-tu le Panier ?**
**R :** C'est un tableau d'objets réactif (`ref([])`). Quand j'ajoute un produit, je vérifie d'abord s'il existe déjà avec `.find()`. Si oui, j'incrémente la quantité. Sinon, je le pousse dans le tableau.

**Q : Et pour la persistance des données ?**
**R :** J'utilise le `localStorage` du navigateur. À chaque modification du panier (ajout/suppression), je sauvegarde le tableau en JSON (`JSON.stringify`). Au chargement de la page (`onMounted`), je le récupère et je le remets dans ma variable.

### 🟢 Sur le Design
**Q : Ton interface est responsive ?**
**R :** Oui, grâce à Tailwind. J'utilise les préfixes comme `md:` ou `lg:`. Par exemple, ma grille de produits est `grid-cols-1` (1 colonne sur mobile), `sm:grid-cols-2` (2 sur tablette) et `lg:grid-cols-3` (3 sur PC).

### 🟢 Conclusion
Ce projet m'a permis de passer de la théorie à la pratique. J'ai compris l'importance de **découper son code en petits composants** réutilisables plutôt que de tout faire dans une seule page géante. Si je devais continuer, j'ajouterais un vrai Back-End pour sauvegarder les produits définitivement.
