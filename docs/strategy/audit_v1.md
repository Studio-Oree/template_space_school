# Audit Stratégique — Kepler Economics Institute (KEI)

**Version** : 1.0  
**Date** : 2026-03-12  
**Auteur** : Lead Full-Stack Architect (Agent Autonome)

---

## 1. Analyse SWOT

### Forces (Strengths)

| # | Force | Impact |
|---|-------|--------|
| S1 | **Positionnement unique** : première Grande École dédiée à l'économie des marchés extraterrestres — aucun concurrent direct | Monopole éducatif sur un segment en croissance exponentielle |
| S2 | **Double campus physique + orbital** (Toulouse + L2 Gateway) — crédibilité institutionnelle et expérience immersive | Facteur de différenciation radical vs. MBA classiques |
| S3 | **Réseau de partenariats** à l'ouverture (Airbus Defence, ArianeGroup, SpaceBridge Capital, Helium-3 Ventures…) | Pipeline d'emploi intégré pour les diplômés |
| S4 | **Ancrage ASI** (Autorité Spatiale Internationale) — légitimité juridique transfrontalière | Diplômes reconnus dans toutes les juridictions spatiales |
| S5 | **Portefeuille de formations diversifié** : Bachelor → Doctorat, incluant certificat de reconversion | Couverture de tous les segments de marché (juniors, cadres, chercheurs) |

### Faiblesses (Weaknesses)

| # | Faiblesse | Risque |
|---|-----------|--------|
| W1 | **Coûts de scolarité élevés** (12 000 à 64 000 AEC/an) — accessibilité limitée | Réduction du bassin de candidats, critique sociale |
| W2 | **Dépendance à l'infrastructure L2 Gateway** — coûts opérationnels élevés et risques logistiques | Rupture de service en cas d'incident orbital |
| W3 | **Manque de notoriété initiale** — école fondée en 2031, pas d'historique alumni | Difficulté d'acquisition des premiers candidats |
| W4 | **Niche étroite** — marché adressable limité aux profils intéressés par l'économie spatiale | Croissance plafonnée à court terme |

### Opportunités (Opportunities)

| # | Opportunité | Potentiel |
|---|-------------|-----------|
| O1 | **Explosion du secteur NewSpace** — marché estimé à 1,8T$ d'ici 2035 | Demande croissante de cadres spécialisés |
| O2 | **Programmes de reconversion** — cadres miniers et financiers terrestres migrant vers le spatial | Certificat professionnel comme produit d'appel |
| O3 | **Recherche doctorale** via contrats CIFRE avec ESA, JAXA, Artemis Consortium | Financement académique et visibilité scientifique |
| O4 | **Formation continue à distance** — extension du campus orbital via réalité étendue | Scalabilité sans infrastructure physique |

### Menaces (Threats)

| # | Menace | Sévérité |
|---|--------|----------|
| T1 | **Régulation ASI instable** — changements dans les accréditations spatiales | Haute — peut invalider des diplômes |
| T2 | **Concurrence future** — universités traditionnelles (MIT, ISAE-SUPAERO) lançant des programmes similaires | Moyenne — érosion de l'avantage first-mover |
| T3 | **Risques géopolitiques** — tensions entre nations spatiales impactant le commerce interplanétaire | Haute — affecte la pertinence des formations |
| T4 | **Volatilité de la devise AEC** — impact sur la trésorerie et les frais réels | Moyenne — nécessite une stratégie de couverture |

---

## 2. Analyse Pre-mortem

> *"Nous sommes en 2028. KEI a fermé ses portes. Que s'est-il passé ?"*

### Scénario A — Échec d'acquisition
**Cause racine** : Le site vitrine ne convertit pas. Le taux landing → dossier soumis reste sous 1% au lieu des 4% ciblés.  
**Facteurs** : UX confuse, absence de preuve sociale, copywriting trop abstrait, formulaire d'inscription trop long.  
**Mitigation** : A/B testing du hero, témoignages vidéo de partenaires, formulaire en 2 étapes progressives, analytics Netlify.

### Scénario B — Crise de crédibilité
**Cause racine** : L'expérience L2 Gateway est perçue comme du marketing creux — aucun étudiant n'y a jamais mis les pieds.  
**Facteurs** : Retards de construction de la station, manque de transparence.  
**Mitigation** : Webcam live L2 Gateway, blog de suivi construction, programme pilote avec 10 étudiants dès la première année.

### Scénario C — Effondrement financier
**Cause racine** : Les frais de scolarité ne couvrent pas les coûts opérationnels du campus orbital.  
**Facteurs** : Sous-estimation des coûts de transport, inflation AEC.  
**Mitigation** : Modèle hybride (80% Toulouse / 20% L2), revenue additionnel via formation continue B2B, levée de fonds auprès de SpaceBridge Capital.

### Scénario D — Réglementation bloquante
**Cause racine** : L'ASI refuse l'accréditation du MBA Gouvernance Spatiale pour des raisons de souveraineté nationale.  
**Facteurs** : Lobbying de nations spatiales concurrentes.  
**Mitigation** : Double accréditation ASI + AMBA terrestre, diversification juridictionnelle.

---

## 3. Matrice de Risques

| Risque | Probabilité | Impact | Score | Action |
|--------|-------------|--------|-------|--------|
| Faible conversion site | Élevée | Élevé | 🔴 9 | Analytics + A/B testing continu |
| Retard L2 Gateway | Moyenne | Élevé | 🟠 6 | Communication transparente + plan B Toulouse |
| Concurrence universitaire | Moyenne | Moyen | 🟡 4 | Brevets pédagogiques + marque forte |
| Volatilité AEC | Élevée | Moyen | 🟠 6 | Hedging multi-devises |
| Blocage réglementaire ASI | Faible | Élevé | 🟡 3 | Double accréditation préventive |
