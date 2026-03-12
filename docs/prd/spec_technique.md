# Spécification Technique — KEI Site Vitrine

**Version** : 1.0  
**Date** : 2026-03-12

---

## 1. User Stories (Format Gherkin)

### US-01 : Consultation des formations

```gherkin
Feature: Consultation du catalogue de formations KEI

  Scenario: Layla consulte les formations disponibles
    Given Layla Marchetti est sur la page d'accueil de KEI
    When elle clique sur "Formations" dans la navigation principale
    Then elle voit la liste des 5 formations avec titre, durée, frais et campus
    And chaque formation affiche un badge de niveau (Bachelor, Master, MBA, Certificat, Doctorat)

  Scenario: Layla consulte le détail d'une formation
    Given Layla est sur la page des formations
    When elle clique sur "Master en Finance Orbitale"
    Then elle voit la description complète, les modules, la durée (2 ans) et les frais (48 000 AEC/an)
    And un bouton "Rejoindre la prochaine frontière économique" est visible
```

### US-02 : Soumission d'une candidature

```gherkin
Feature: Soumission de dossier de candidature

  Scenario: Chen soumet un dossier pour le Certificat Professionnel
    Given le Brigadier-Général Chen est sur la page du Certificat Professionnel
    When il clique sur "Rejoindre la prochaine frontière économique"
    Then il est redirigé vers le formulaire de candidature
    And le formulaire affiche les champs : prénom, nom, email, poste actuel, lettre de motivation
    When il remplit tous les champs et clique sur "Soumettre"
    Then il voit un message de confirmation "Votre candidature a bien été enregistrée"
    And le statut de sa candidature est "pending"

  Scenario: Chen soumet un formulaire incomplet
    Given Chen est sur le formulaire de candidature
    When il soumet le formulaire sans remplir le champ email
    Then il voit un message d'erreur "L'email est obligatoire"
    And le formulaire n'est pas envoyé
```

### US-03 : Navigation responsive

```gherkin
Feature: Navigation responsive multi-device

  Scenario: Rania navigue sur mobile
    Given Rania Osei accède au site KEI depuis un smartphone (viewport 375px)
    When la page d'accueil se charge
    Then le menu de navigation est replié dans un hamburger menu
    And le hero H1 est entièrement visible sans scroll horizontal
    When elle clique sur le hamburger menu
    Then le menu s'affiche en overlay plein écran avec tous les liens
```

### US-04 : Découverte du hero et CTA principal

```gherkin
Feature: Hero section et call-to-action principal

  Scenario: Layla découvre la proposition de valeur
    Given Layla arrive sur la page d'accueil pour la première fois
    Then elle voit le H1 "Préparez-vous à gouverner l'économie de demain. Elle ne sera pas sur Terre."
    And un CTA principal "Rejoindre la prochaine frontière économique" est visible above the fold
    When elle clique sur le CTA
    Then elle est redirigée vers la page des formations
```

### US-05 : Résilience du formulaire hors-ligne

```gherkin
Feature: Gestion de la soumission formulaire sans réseau

  Scenario: Chen perd la connexion pendant la soumission
    Given Chen a rempli le formulaire de candidature
    And sa connexion réseau est interrompue
    When il clique sur "Soumettre"
    Then il voit un message "Connexion perdue. Vos données sont sauvegardées localement."
    And les données du formulaire sont stockées dans le localStorage
    When la connexion est rétablie
    Then le formulaire propose de "Renvoyer la candidature"
```

---

## 2. Matrice MoSCoW

### Must Have (M) — Indispensable au MVP

| ID | Fonctionnalité | Justification |
|----|----------------|---------------|
| M1 | Page d'accueil avec hero, proposition de valeur et CTA | Point d'entrée principal — conversion |
| M2 | Page catalogue des 5 formations (titre, durée, frais, campus, description) | Core business — raison d'être du site |
| M3 | Formulaire de candidature avec validation client | Conversion directe — KPI taux 4% |
| M4 | Navigation responsive (desktop + mobile) | 60%+ du trafic attendu sur mobile |
| M5 | Design tokens "Espace" appliqués (thème noir cosmos, bleu ion, or stellaire) | Identité de marque cohérente |

### Should Have (S) — Important mais pas bloquant

| ID | Fonctionnalité | Justification |
|----|----------------|---------------|
| S1 | Animations d'entrée (fade-in, parallax stellaire) | Expérience immersive "espace" |
| S2 | Section partenaires sur la homepage | Preuve sociale — crédibilité |
| S3 | Page détail par formation (route dynamique) | Meilleur SEO et expérience utilisateur |
| S4 | Footer avec tagline et liens utiles | Navigation secondaire |

### Could Have (C) — Nice-to-have

| ID | Fonctionnalité | Justification |
|----|----------------|---------------|
| C1 | Blog / section actualités | Content marketing et SEO long-tail |
| C2 | Témoignages étudiants (fictifs) | Preuve sociale renforcée |
| C3 | Mode sombre / clair toggle | Accessibilité (le thème est déjà sombre) |
| C4 | Page "À propos" avec timeline de l'école | Storytelling institutionnel |

### Won't Have (W) — Hors scope MVP

| ID | Fonctionnalité | Justification |
|----|----------------|---------------|
| W1 | Espace étudiant authentifié | Nécessite un backend — phase 2 |
| W2 | Paiement en ligne des frais | Intégration paiement AEC — phase 2 |
| W3 | Chat en direct / chatbot IA | Complexité excessive pour un MVP |
| W4 | Système de suivi de candidature temps réel | Nécessite un backend — phase 2 |

---

## 3. Stack Technique

| Couche | Technologie | Justification |
|--------|-------------|---------------|
| Framework | **Astro** | Zero JS client par défaut, SSG performant, islands architecture |
| Styling | **TailwindCSS** | Utility-first, design tokens via config, purge automatique |
| Données | **JSON local** (`/src/data/formations.json`) | CMS-less, versionné avec le code, simple à maintenir |
| Formulaire | **HTML natif + validation JS** | Léger, accessible, fonctionne sans JS (progressive enhancement) |
| Déploiement | **Netlify** | Build automatique, CDN global, HTTPS gratuit, deploy preview |
| CI/CD | **GitHub Actions → Netlify** | Pipeline automatisé, zero config |

---

## 4. Arborescence du site

```
/                          → Page d'accueil (hero + CTA + partenaires)
/formations                → Catalogue des 5 formations
/candidature               → Formulaire de candidature (future)
```

---

## 5. Contraintes non-fonctionnelles

| Contrainte | Cible |
|------------|-------|
| Lighthouse Performance | > 95 |
| Lighthouse Accessibility | > 90 |
| First Contentful Paint | < 1.2s |
| Largest Contentful Paint | < 2.5s |
| Cumulative Layout Shift | < 0.1 |
| Bundle JS client | < 10 KB (Astro zero-JS default) |
| Compatibilité navigateurs | Chrome 90+, Firefox 90+, Safari 15+, Edge 90+ |
