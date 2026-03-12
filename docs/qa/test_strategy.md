# Stratégie de Tests — KEI Site Vitrine

**Version** : 1.0  
**Date** : 2026-03-12

---

## 1. Pyramide de tests

```
          ╱ E2E (Playwright) ╲         ← 5 scénarios critiques
         ╱  Integration (Astro) ╲       ← 10 tests de pages/composants
        ╱   Unit (Vitest)        ╲      ← 15 tests de fonctions utilitaires
       ╱    Static (ESLint/TS)    ╲     ← Analyse continue
      ╱──────────────────────────────╲
```

---

## 2. Tests End-to-End (Playwright)

### Scénarios critiques

| # | Scénario | Pages | Priorité |
|---|----------|-------|----------|
| E2E-01 | Navigation complète : accueil → formations → détail | index, formations | 🔴 P0 |
| E2E-02 | Soumission formulaire candidature (happy path) | candidature | 🔴 P0 |
| E2E-03 | Validation formulaire (champs manquants) | candidature | 🔴 P0 |
| E2E-04 | Navigation mobile (hamburger menu) | toutes | 🟠 P1 |
| E2E-05 | CTA hero → page formations | index | 🟠 P1 |

### Configuration Playwright

```typescript
// playwright.config.ts
export default defineConfig({
  testDir: './tests/e2e',
  use: {
    baseURL: 'http://localhost:4321',
    viewport: { width: 1280, height: 720 },
  },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1280, height: 720 } } },
    { name: 'mobile', use: { viewport: { width: 375, height: 812 } } },
  ],
});
```

---

## 3. Edge Cases

### Formulaire de candidature

| # | Edge Case | Comportement attendu | Test |
|---|-----------|---------------------|------|
| EC-01 | Soumission sans réseau | Message "Connexion perdue", données sauvées en localStorage | E2E |
| EC-02 | Email invalide (format) | Message d'erreur inline, formulaire non soumis | E2E |
| EC-03 | Lettre de motivation > 2000 caractères | Compteur rouge, bouton submit désactivé | E2E |
| EC-04 | Lettre de motivation < 50 caractères | Message "Minimum 50 caractères requis" | E2E |
| EC-05 | Double soumission (double-clic) | Bouton désactivé après premier clic, une seule requête | E2E |
| EC-06 | Caractères spéciaux dans le nom (é, ñ, ü) | Acceptés et affichés correctement (UTF-8) | Unit |
| EC-07 | Injection HTML/XSS dans les champs | Input sanitisé, pas d'exécution de script | Unit |
| EC-08 | Champ email avec espaces en début/fin | Trim automatique avant validation | Unit |

### Navigation et affichage

| # | Edge Case | Comportement attendu | Test |
|---|-----------|---------------------|------|
| EC-09 | Viewport très étroit (320px) | Pas de scroll horizontal, contenu lisible | E2E |
| EC-10 | Titre de formation très long | Troncature avec ellipsis ou wrap correct | Visual |
| EC-11 | JavaScript désactivé | Site fonctionnel (formulaire dégradé, navigation OK) | Manuel |
| EC-12 | Slow 3G connection | Contenu visible en < 3s, fonts swap correctement | Lighthouse |
| EC-13 | Page formations avec 0 formation (JSON vide) | Message "Aucune formation disponible" | Integration |
| EC-14 | URL de formation inexistante (/formations/xyz) | Page 404 personnalisée | E2E |

### Accessibilité

| # | Edge Case | Comportement attendu | Test |
|---|-----------|---------------------|------|
| EC-15 | Navigation clavier uniquement | Tous les liens/boutons atteignables via Tab | E2E |
| EC-16 | Screen reader (VoiceOver/NVDA) | Structure heading correcte, labels de formulaire | Manuel |
| EC-17 | Mode contraste élevé Windows | Texte reste lisible, bordures visibles | Manuel |
| EC-18 | Zoom navigateur 200% | Layout ne casse pas, contenu reste accessible | Visual |

---

## 4. Tests d'intégration (Astro)

| # | Test | Description |
|---|------|-------------|
| INT-01 | Page index render | La page d'accueil contient le H1 hero et le CTA |
| INT-02 | Page formations render | La page liste les 5 formations du JSON |
| INT-03 | Formation card data | Chaque carte affiche titre, durée, frais et badge niveau |
| INT-04 | Layout meta tags | Le Layout génère les balises title et meta description |
| INT-05 | Navigation links | Le header contient les liens vers toutes les pages |
| INT-06 | Footer content | Le footer affiche la tagline KEI |
| INT-07 | Formations JSON validity | Le JSON source passe la validation de schéma |
| INT-08 | 404 page | Les routes inconnues affichent la page 404 |
| INT-09 | Responsive images | Les images ont width/height et lazy loading |
| INT-10 | Fonts loading | Space Grotesk et Inter sont chargées avec font-display: swap |

---

## 5. Tests unitaires (Vitest)

| # | Fonction | Test |
|---|----------|------|
| UNIT-01 | `formatAEC(amount)` | Formate correctement les montants AEC avec séparateurs |
| UNIT-02 | `formatDuration(months)` | Convertit mois en "X ans" ou "X mois" |
| UNIT-03 | `validateEmail(email)` | Valide les formats email courants et edge cases |
| UNIT-04 | `sanitizeInput(text)` | Échappe les caractères HTML dangereux |
| UNIT-05 | `slugify(title)` | Génère des slugs URL-friendly depuis les titres FR |
| UNIT-06 | `truncate(text, max)` | Tronque avec ellipsis sans couper un mot |
| UNIT-07 | `getLevelLabel(level)` | Retourne le label FR pour chaque enum de niveau |
| UNIT-08 | `getCampusLabel(campus)` | Retourne le label FR pour chaque enum de campus |

---

## 6. Outils et CI

| Outil | Usage | Étape CI |
|-------|-------|----------|
| **Vitest** | Tests unitaires et intégration | `npm run test:unit` |
| **Playwright** | Tests E2E multi-navigateur | `npm run test:e2e` |
| **ESLint** | Linting JavaScript/TypeScript | `npm run lint` |
| **Lighthouse CI** | Audit performance/accessibilité | Post-deploy |
| **axe-core** | Audit accessibilité automatique | Intégré aux tests E2E |

### Pipeline CI

```yaml
test:
  - npm run lint
  - npm run test:unit
  - npm run build  # Vérifie la compilation
  - npm run test:e2e  # Sur le build statique
```

---

## 7. Critères d'acceptance

| Critère | Seuil |
|---------|-------|
| Couverture tests unitaires | > 80% |
| Tests E2E passants | 100% (5/5 scénarios) |
| Lighthouse Performance | > 95 |
| Lighthouse Accessibility | > 90 |
| 0 erreur ESLint | Obligatoire |
| 0 erreur de build Astro | Obligatoire |
