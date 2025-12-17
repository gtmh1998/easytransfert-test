#  Test Technique Frontend - EasyTransfert

Bienvenue sur le dépôt de mon test technique pour le poste de Développeur Frontend (React / Vue).
Ce projet a été réalisé avec **React** et **Tailwind CSS**, en mettant l'accent sur la qualité du code, la réactivité de l'interface et l'expérience utilisateur.

---

##  Stack Technique

*   **Framework :** React (Vite)
*   **Style :** Tailwind CSS (pour une UI moderne et responsive)
*   **Icônes :** Lucide React
*   **Gestion API :** Fetch (Native)

---

##  Installation et Lancement

Pour tester le projet localement sur votre machine :

1.  **Cloner le projet** (ou télécharger le ZIP)
2.  **Installer les dépendances :**
    ```bash
    npm install
    ```
3.  **Lancer le serveur de développement :**
    ```bash
    npm run dev
    ```
4.  Ouvrir le lien indiqué dans le terminal (généralement `http://localhost:5173`).

---

##  Fonctionnalités Réalisées

### 🔹 Test 1 : Intégration UI (Responsive)
*   Création d'une interface fidèle au besoin d'un historique de transactions.
*   **Desktop :** Affichage en cartes détaillées et alignées.
*   **Mobile :** Adaptation complète de l'interface (passage en mode "Cartes verticales") pour une lisibilité optimale sur petits écrans.
*   Utilisation de badges de couleurs pour les statuts (Validé, En attente, Échoué).

### 🔹 Test 2 : Consommation d'API
*   Simulation d'une API REST via un fichier local `transactions.json` (situé dans `/public`).
*   Utilisation de `fetch` et `useEffect` pour l'appel asynchrone.
*   **Gestion des états :**
    *   🟢 État de succès (Affichage des données).
    *   🟡 État de chargement (Spinner animé pendant l'attente).
    *   🔴 État d'erreur (Message d'erreur si l'API échoue).
*   Ajout d'un système de **filtrage dynamique** par statut.

---

##  Test 3 : Réflexion UX

**Sujet :** *Proposer trois améliorations UX pertinentes pour une application de transfert d'argent destinée à des utilisateurs peu technophiles.*

Voici mes 3 propositions pour simplifier l'usage pour ce public cible :

### 1️⃣ Le Mode "Guidage Vocal & Synthèse" 
*   **Problème :** La saisie de texte et la lecture de petits caractères peuvent être anxiogènes ou difficiles (illettrisme, problèmes de vue).
*   **Solution :** Intégrer un bouton micro pour dicter les informations (montant, destinataire). L'application reformule ensuite à haute voix pour valider : *"Vous voulez envoyer 10.000 FCFA à Maman. C'est bien ça ?"*. Cela rassure l'utilisateur par une confirmation auditive.

### 2️⃣ La "Carte d'Identité" Visuelle de la Transaction 
*   **Problème :** La peur principale est l'erreur de destinataire (envoyer l'argent à la mauvaise personne).
*   **Solution :** Au moment du récapitulatif, supprimer le texte technique. Afficher une "Carte" visuelle géante avec :
    *   La **Photo** du destinataire en grand.
    *   Le **Logo** de l'opérateur (Orange, Wave, MTN).
    *   Un code couleur simple (Vert = Prêt à envoyer).
    *   *Objectif :* Validation visuelle immédiate sans avoir besoin de lire.

### 3️⃣ Interface "Mode Simplifié" (Focus Action) 
*   **Problème :** Les interfaces bancaires classiques ont trop de menus (Graphiques, RIB, Paramètres) qui perdent le néophyte.
*   **Solution :** Proposer un switch "Mode Simple" dès l'accueil. Une fois activé, l'écran ne montre que **2 gros boutons** :
    *   🟢 ENVOYER
    *   🔵 RECEVOIR
    *   Tout le reste est masqué. C'est l'approche du distributeur automatique de billets (DAB) : une seule action à la fois pour éviter la charge mentale.

---

*Projet réalisé le 17 Décembre 2025.*
