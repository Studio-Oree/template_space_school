# Guidelines de Développement — KEI

**Version** : 1.0  
**Date** : 2026-03-12

---

## 10 Règles d'Or

### 1. Zero JavaScript Client par défaut

Astro génère du HTML statique. Aucun JS n'est envoyé au client sauf si un composant utilise explicitement une directive `client:*`. Chaque kilooctet de JS côté client doit être justifié.

```astro
<!-- ✅ Composant statique (0 JS) -->
<Card title="Formation" />

<!-- ⚠️ Composant interactif (JS envoyé) — à justifier -->
<MobileMenu client:load />
```

### 2. Nommage PascalCase pour les composants

Tous les composants Astro suivent la convention PascalCase. Les fichiers de pages restent en kebab-case.

```
src/components/
  Button.astro       ✅
  FormationCard.astro ✅
  Badge.astro        ✅
  button.astro       ❌
  formation-card.astro ❌

src/pages/
  index.astro        ✅
  formations.astro   ✅
```

### 3. Tailwind Utility-First, pas de CSS custom

Utiliser exclusivement les classes Tailwind. Aucun fichier CSS custom sauf pour les animations complexes et les imports de fonts. Le `tailwind.config.mjs` est la source de vérité pour le design system.

```astro
<!-- ✅ Tailwind utilities -->
<h1 class="font-heading text-5xl font-bold text-white">Titre</h1>

<!-- ❌ CSS custom -->
<h1 class="custom-title">Titre</h1>
```

### 4. Données typées depuis le JSON source

Les données de formations sont stockées dans `/src/data/formations.json`. Toujours importer et typer les données.

```astro
---
import formations from '../data/formations.json';
// TypeScript interface implicite via le JSON
---
```

### 5. Composants atomiques et réutilisables

Suivre le pattern Atomic Design : les composants UI de base (Button, Badge, Card) sont des atomes. Ils acceptent des props typées et sont composables.

```astro
---
interface Props {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
}

const { variant = 'primary', size = 'md', href } = Astro.props;
---
```

### 6. Layout unique avec slots

Un seul layout `Layout.astro` gère le `<html>`, `<head>`, header et footer. Les pages injectent leur contenu via le slot par défaut.

```astro
<!-- src/pages/formations.astro -->
---
import Layout from '../layouts/Layout.astro';
---
<Layout title="Formations — KEI">
  <main>...</main>
</Layout>
```

### 7. SEO et méta-données par page

Chaque page passe un `title` et optionnellement `description` au Layout. Le Layout génère les balises `<meta>` et Open Graph.

```astro
<Layout 
  title="Master Finance Orbitale — KEI" 
  description="Formez-vous aux marchés extraterrestres."
>
```

### 8. Accessibilité WCAG 2.1 AA minimum

- Contraste texte/fond : ratio minimum 4.5:1 (texte normal), 3:1 (gros texte)
- Tous les éléments interactifs ont un `focus-visible` anneau
- Les images décoratives ont `alt=""`; les images informatives un `alt` descriptif
- Navigation au clavier complète (Tab, Enter, Escape)
- Attributs ARIA uniquement quand le HTML sémantique ne suffit pas

### 9. Performance budget strict

| Métrique | Budget |
|----------|--------|
| HTML + CSS total | < 50 KB gzip |
| JS client | < 10 KB (idéalement 0) |
| Fonts | 2 fonts max, `font-display: swap` |
| Images | WebP/AVIF, lazy loading, `width`/`height` explicites |
| Lighthouse Performance | > 95 |

### 10. Git flow simple

- Branche principale : `main` (production)
- Commits conventionnels : `feat:`, `fix:`, `docs:`, `style:`, `refactor:`
- Un commit par fonctionnalité logique
- Message de commit en anglais, description en français si nécessaire

```bash
git commit -m "feat: add formations catalog page with JSON data"
git commit -m "fix: mobile navigation overlay z-index"
git commit -m "docs: add SWOT analysis and lean canvas"
```
