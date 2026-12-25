# Up Morocco Tours

Site statique. `node build.mjs` recrée le dossier `dist/`, à envoyer tel quel dans `public_html` chez Hostinger (fichier caché `.htaccess` compris : il redirige les anciennes adresses).

- `data/tours.mjs` : circuits, activités, excursions, villes de départ
- `data/seo.mjs` : présentations, Highlights et textes SEO des circuits, activités et villes
- `data/legs.mjs` : textes des journées, partagés entre les circuits
- `data/blog.mjs` : articles du blog (copier un bloc pour en ajouter un)
- `data/zh/*.txt` : chinois traditionnel, chaque texte anglais suivi de « = » et de sa traduction. `node build.mjs` signale les textes à traduire
- `data/zh-hans/` : chinois simplifié (Chine continentale), produit depuis `data/zh` par `tools/zh-hans.mjs`, à relancer après chaque changement en chinois. WhatsApp y est remplacé par WeChat
- `tools/zh-font.mjs` : police chinoise des titres, à relancer si les titres chinois changent
- `build.mjs` : pages, questions fréquentes, coordonnées (en haut du fichier)
- `src/` : style, scripts, carte 3D

Version d'essai non indexée : `SITE_URL=https://… BASE=/dossier/ NOINDEX=1 node build.mjs`

En ligne en version d'essai, cachée de Google : https://midotti.github.io/upmoroccotours/ (se met à jour à chaque envoi sur la branche `main`).
