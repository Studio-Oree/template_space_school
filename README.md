# Kepler Economics Institute (KEI) — Template Space School

> "Préparez-vous à gouverner l'économie de demain. Elle ne sera pas sur Terre."

Site vitrine pour le **Kepler Economics Institute**, la première Grande École dédiée à l'économie des marchés extraterrestres. Fondée en 2031, avec un campus physique à Toulouse et un campus orbital sur la station L2 Gateway.

## Stack technique

- **[Astro](https://astro.build/)** — Framework SSG, zero JavaScript client par défaut
- **[TailwindCSS](https://tailwindcss.com/)** — Utility-first CSS
- **[Netlify](https://www.netlify.com/)** — Déploiement statique, CDN global

## Démarrage rapide

```bash
# Installation des dépendances
npm install

# Serveur de développement
npm run dev

# Build de production
npm run build

# Prévisualisation du build
npm run preview
```

## Structure du projet

```
├── docs/                    # Documentation complète du projet
│   ├── strategy/            # Analyse SWOT et Pre-mortem
│   ├── business/            # Lean Canvas et KPIs
│   ├── prd/                 # User Stories Gherkin et matrice MoSCoW
│   ├── architecture/        # Schéma DBML et spécification API REST
│   ├── design/              # Design Tokens W3C (thème "Espace")
│   ├── dev/                 # Guidelines de développement
│   ├── qa/                  # Stratégie de tests
│   └── devops/              # CI/CD et observabilité
├── src/
│   ├── components/          # Composants UI atomiques
│   │   ├── Badge.astro
│   │   ├── Button.astro
│   │   ├── Card.astro
│   │   ├── FormationCard.astro
│   │   └── SectionHeading.astro
│   ├── data/
│   │   └── formations.json  # Données CMS local des 5 formations
│   ├── layouts/
│   │   └── Layout.astro     # Layout global (header, footer, meta)
│   └── pages/
│       ├── index.astro      # Page d'accueil
│       └── formations.astro # Catalogue des formations + formulaire
├── astro.config.mjs
├── tailwind.config.mjs
├── netlify.toml             # Configuration déploiement Netlify
└── package.json
```

## Design Tokens

| Token | Valeur | Usage |
|-------|--------|-------|
| Cosmos (fond) | `#0A0E1A` | Background principal |
| Ion (accent) | `#00D4FF` | CTA, liens, accents interactifs |
| Stellar (or) | `#FFD166` | Badges, highlights, tarifs |
| Space Grotesk | — | Titres |
| Inter | — | Corps de texte |

## Formations

1. **Master en Finance Orbitale** — 2 ans — 48 000 AEC/an
2. **Bachelor Commerce Interplanétaire** — 3 ans — 32 000 AEC/an
3. **Executive MBA Gouvernance Spatiale** — 18 mois — 64 000 AEC/an
4. **Certificat Professionnel Analyse de Marchés Astéroïdaux** — 6 mois — 12 000 AEC
5. **Doctorat en Macroéconomie Interstellaire** — 4 ans — Contrat CIFRE

## Déploiement sur Netlify

1. Importer ce dépôt dans Netlify
2. La configuration est automatique via `netlify.toml`
3. Build command : `npm run build`
4. Publish directory : `dist`

## Licence

MIT — Studio Orée
