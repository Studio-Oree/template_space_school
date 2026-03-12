# Stratégie DevOps & Déploiement — KEI

**Version** : 1.0  
**Date** : 2026-03-12

---

## 1. Architecture de déploiement

```
┌──────────────┐     ┌──────────────┐     ┌──────────────────────┐
│  GitHub Repo │────▶│ Netlify Build│────▶│  Netlify CDN (Edge)  │
│  main branch │     │  npm run     │     │  dist/ statique      │
│              │     │  build       │     │  HTTPS + Cache       │
└──────────────┘     └──────────────┘     └──────────────────────┘
       │                                           │
       │ Push / PR                                 │ Visiteurs
       ▼                                           ▼
┌──────────────┐                          ┌──────────────────────┐
│ GitHub       │                          │  kei.netlify.app     │
│ Actions CI   │                          │  (ou domaine custom) │
└──────────────┘                          └──────────────────────┘
```

---

## 2. Stratégie CI/CD

### Pipeline GitHub Actions

```yaml
name: CI/CD KEI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  quality:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run lint
      - run: npm run test:unit
      - run: npm run build
      # Les tests E2E et Lighthouse sont exécutés post-deploy sur Netlify

  deploy:
    needs: quality
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run build
      # Netlify gère le déploiement via son intégration GitHub native
```

### Flux de déploiement

| Événement | Action | Environnement |
|-----------|--------|---------------|
| Push sur `main` | Build + Deploy automatique | Production |
| Pull Request | Build + Deploy Preview | Preview (URL unique) |
| Tag `v*` | Build + Deploy + Release Notes | Production |

---

## 3. Configuration Netlify

### `netlify.toml`

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "20"

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Permissions-Policy = "camera=(), microphone=(), geolocation=()"

[[headers]]
  for = "/_astro/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/fonts/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/*.html"
  [headers.values]
    Cache-Control = "public, max-age=0, must-revalidate"
```

### Politique de cache

| Ressource | Cache-Control | Durée |
|-----------|---------------|-------|
| Assets Astro (`/_astro/*`) | `immutable` | 1 an (hash dans le nom) |
| Fonts | `immutable` | 1 an |
| HTML | `must-revalidate` | 0 (toujours frais) |
| Images | `max-age=86400` | 24h |

---

## 4. Observabilité

### Métriques à surveiller

| Métrique | Outil | Seuil d'alerte |
|----------|-------|----------------|
| Uptime | Netlify Status / UptimeRobot | < 99.9% |
| Build time | Netlify Dashboard | > 2 minutes |
| Build failures | GitHub Actions + Netlify | Toute failure |
| Lighthouse Performance | Lighthouse CI | < 90 |
| Core Web Vitals (LCP) | Netlify Analytics | > 2.5s |
| Core Web Vitals (CLS) | Netlify Analytics | > 0.1 |
| Trafic / visiteurs uniques | Netlify Analytics | Baseline à établir |
| Taux de rebond | Netlify Analytics | > 70% |

### Alertes

| Canal | Événement | Priorité |
|-------|-----------|----------|
| Email dev | Build failure | 🔴 Immédiat |
| Slack #kei-ops | Deploy réussi | 🟢 Info |
| Email dev | Lighthouse < 90 | 🟠 Sous 24h |
| PagerDuty (futur) | Downtime > 5 min | 🔴 Immédiat |

---

## 5. Environnements

| Environnement | URL | Branch | Usage |
|---------------|-----|--------|-------|
| Production | `kei.space` (futur) | `main` | Site public |
| Preview | `deploy-preview-*.netlify.app` | PR branches | Review & QA |
| Local | `localhost:4321` | Toute branche | Développement |

---

## 6. Sécurité

| Mesure | Implémentation |
|--------|----------------|
| HTTPS | Automatique via Netlify (Let's Encrypt) |
| Headers sécurité | Configurés dans `netlify.toml` |
| CSP | `default-src 'self'; style-src 'self' 'unsafe-inline' fonts.googleapis.com; font-src fonts.gstatic.com` |
| Dependabot | Activé sur le repo GitHub — mises à jour de sécurité auto |
| Branch protection | `main` protégée — require PR review (futur, quand équipe > 1) |

---

## 7. Procédure de rollback

1. **Rollback instantané** : Netlify conserve chaque deploy. Aller dans Deploys → sélectionner le deploy précédent → "Publish deploy"
2. **Rollback Git** : `git revert <commit>` → push sur `main` → deploy automatique
3. **Temps de rollback cible** : < 2 minutes
