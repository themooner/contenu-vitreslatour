# Site web — Innovation M Boisvert

Site vitrine d'entretien extérieur résidentiel et commercial (Brossard, Longueuil et environs),
bâti en **React + Vite + Tailwind CSS**, entièrement **pré-rendu en HTML statique** (SEO complet
sans serveur) et prêt pour **Netlify**.

## Démarrage

```bash
npm install
npm run dev        # développement (http://localhost:5173)
npm run build      # build de production + pré-rendu de toutes les pages + sitemap
npm run preview    # prévisualiser le build (http://localhost:4173)
```

## Déploiement Netlify

1. Connecter ce dépôt à Netlify (le fichier `netlify.toml` configure déjà la commande
   `npm run build` et le dossier de publication `dist/client`).
2. Le formulaire de soumission utilise **Netlify Forms** (formulaire `soumission`) :
   après le premier déploiement, activer les notifications par courriel dans
   *Site settings → Forms → Form notifications* vers `innovation.m.boisvert@gmail.com`.
3. Une fois le domaine final connu, remplacer `https://innovationmboisvert.ca` dans
   `src/data/site.js` (champ `url`), `scripts/prerender.mjs` et `public/robots.txt`.

## Pages

| Page | Route | Cible SEO |
|---|---|---|
| Accueil | `/` | entretien extérieur Brossard / Longueuil |
| Services (aperçu) | `/services/` | services d'entretien extérieur Rive-Sud |
| 8 fiches service | `/services/<slug>/` | ex. nettoyage gouttières Longueuil, lavage à pression Rive-Sud |
| Réalisations | `/realisations/` | avant/après travaux Rive-Sud |
| Contact / Soumission | `/contact/` | soumission gratuite entretien extérieur |

Chaque page est pré-rendue avec `title`/`meta description` uniques, URL canonique, balises
Open Graph et **JSON-LD Schema.org** (`LocalBusiness` partout + `Service` sur les fiches).
`sitemap.xml` et `robots.txt` sont générés/servis automatiquement.

## À personnaliser (important)

- **Photos réelles** : les visuels de la galerie sont des images temporaires générées en SVG.
  Déposer les vraies photos dans `public/photos/` puis mettre à jour `before`/`after` dans
  `src/data/projets.js` (ex. `before: '/photos/pave-brossard-avant.jpg'`).
  Compresser les photos (WebP, ≤ 200 ko) pour garder la performance.
- **Témoignages** : `src/data/temoignages.js` contient des exemples — les remplacer par de
  vrais avis clients (Google/Facebook), avec leur accord.
- **Lien Facebook** : vérifier l'URL exacte de la page dans `src/data/site.js`.
- **Coordonnées, villes, services** : tout est centralisé dans `src/data/`.
