# Spécification API REST — KEI

**Version** : 1.0  
**Base URL** : `https://api.kei.space/v1` (futur — Phase 2)  
**Format** : JSON  
**Authentification** : Bearer Token (JWT)

---

> **Note MVP** : En Phase 1 (site statique Astro), les données sont servies depuis des fichiers JSON locaux (`/src/data/`). Cette spécification API est prévue pour la Phase 2 avec backend.

---

## Endpoints

### Formations

#### `GET /formations`

Liste toutes les formations actives.

**Response 200** :
```json
{
  "data": [
    {
      "id": "uuid",
      "slug": "master-finance-orbitale",
      "title": "Master en Finance Orbitale",
      "level": "master",
      "duration_months": 24,
      "annual_fee_aec": 48000,
      "currency": "AEC",
      "campus": "hybrid",
      "description": "...",
      "modules": ["Marchés des matières premières extraterrestres", "..."],
      "cohort_start_date": "2032-09-01",
      "max_students": 40
    }
  ],
  "meta": {
    "total": 5,
    "page": 1,
    "per_page": 10
  }
}
```

**Query Parameters** :
| Param | Type | Description |
|-------|------|-------------|
| `level` | string | Filtrer par niveau (bachelor, master, mba, certificat, doctorat) |
| `campus` | string | Filtrer par campus (toulouse, l2_gateway, hybrid) |
| `page` | int | Numéro de page (défaut : 1) |
| `per_page` | int | Résultats par page (défaut : 10, max : 50) |

#### `GET /formations/:slug`

Détail d'une formation par son slug.

**Response 200** : Objet formation complet (même structure que ci-dessus).  
**Response 404** : `{ "error": "Formation not found" }`

---

### Candidatures

#### `POST /applications`

Soumettre une nouvelle candidature.

**Request Body** :
```json
{
  "formation_id": "uuid",
  "firstname": "Chen",
  "lastname": "Wei",
  "email": "chen.wei@esa.int",
  "current_position": "Brigadier-Général, ESA",
  "motivation_letter": "Après 20 ans dans le secteur spatial..."
}
```

**Validation** :
| Champ | Règle |
|-------|-------|
| `formation_id` | UUID valide, formation existante et active |
| `firstname` | Requis, 2-100 caractères |
| `lastname` | Requis, 2-100 caractères |
| `email` | Requis, format email valide |
| `current_position` | Optionnel, max 255 caractères |
| `motivation_letter` | Requis, 50-2000 caractères |

**Response 201** :
```json
{
  "data": {
    "id": "uuid",
    "status": "pending",
    "submitted_at": "2032-03-15T10:30:00Z",
    "message": "Votre candidature a bien été enregistrée."
  }
}
```

**Response 422** :
```json
{
  "error": "Validation failed",
  "details": [
    { "field": "email", "message": "L'email est obligatoire" }
  ]
}
```

---

### Actualités

#### `GET /news`

Liste les actualités publiées.

**Query Parameters** :
| Param | Type | Description |
|-------|------|-------------|
| `category` | string | Filtrer par catégorie (research, event, partnership) |
| `featured` | boolean | Uniquement les articles en vedette |
| `page` | int | Numéro de page |

**Response 200** : Même structure paginée que `/formations`.

#### `GET /news/:slug`

Détail d'une actualité par son slug.

---

## Codes d'erreur

| Code | Signification |
|------|---------------|
| 200 | Succès |
| 201 | Créé avec succès |
| 400 | Requête malformée |
| 401 | Non authentifié |
| 403 | Accès interdit |
| 404 | Ressource non trouvée |
| 422 | Erreur de validation |
| 429 | Rate limit atteint |
| 500 | Erreur serveur |

## Rate Limiting

- **Public** : 100 requêtes/minute par IP
- **Authentifié** : 1000 requêtes/minute par token
- Headers : `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`
