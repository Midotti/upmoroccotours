# Up Morocco Tours

Site statique. `node build.mjs` recrée le dossier `dist/`, à envoyer tel quel dans `public_html` chez Hostinger (fichier caché `.htaccess` compris : il redirige les anciennes adresses).

- `data/tours.mjs` : circuits, activités, excursions, villes de départ
- `data/legs.mjs` : textes des journées, partagés entre les circuits
- `data/blog.mjs` : articles du blog (copier un bloc pour en ajouter un)
- `build.mjs` : pages, questions fréquentes, coordonnées (en haut du fichier)
- `src/` : style, scripts, carte 3D

Version d'essai non indexée : `SITE_URL=https://… BASE=/dossier/ NOINDEX=1 node build.mjs`
