# Up Morocco Tours

Site statique. `node build.mjs` recrée le dossier `dist/`, à envoyer tel quel dans `public_html` chez Hostinger (fichier caché `.htaccess` compris : il redirige les anciennes adresses).

- `data/tours.mjs` : circuits, activités, excursions, villes de départ
- `data/seo.mjs` : présentations, Highlights et textes SEO des circuits, activités et villes
- `data/legs.mjs` : textes des journées, partagés entre les circuits
- `data/blog.mjs` : articles du blog (copier un bloc pour en ajouter un)
- `data/zh/*.txt` : chinois traditionnel, chaque texte anglais suivi de « = » et de sa traduction. `node build.mjs` signale les textes à traduire
- `data/zh-hans/` : chinois simplifié (Chine continentale), produit depuis `data/zh` par `tools/zh-hans.mjs`, à relancer après chaque changement en chinois. WhatsApp y est remplacé par WeChat
- `tools/zh-font.mjs` : police chinoise des titres, à relancer si les titres chinois changent
- `tools/images.mjs` : à lancer après l'ajout d'une photo (versions légères et téléphone)
- `build.mjs` : pages, questions fréquentes, coordonnées (en haut du fichier)
- `src/` : style, scripts, carte 3D

Version d'essai non indexée : `SITE_URL=https://… BASE=/dossier/ NOINDEX=1 node build.mjs`

En ligne en version d'essai, cachée de Google : https://midotti.github.io/upmoroccotours/ (se met à jour à chaque envoi sur la branche `main`).

## Le jour de la mise en ligne définitive (SEO)

1. Dans hPanel, faire une sauvegarde complète (fichiers et base de données) et la télécharger.
2. Dans le gestionnaire de fichiers, déplacer tout le contenu de `public_html` dans un dossier hors de `public_html` (par exemple `ancien-site`), fichiers cachés compris. Ne pas toucher aux e-mails ni aux DNS.
3. Envoyer `upmoroccotours-site.zip` dans `public_html` et l'extraire sur place. Vérifier que `.htaccess` et `index.html` sont directement dans `public_html`, puis supprimer le zip.
4. Vider le cache (CDN et LiteSpeed) dans hPanel, et vérifier que « Forcer HTTPS » est actif.
5. Tester l'accueil, un circuit, les deux versions chinoises et une ancienne adresse. En cas de problème, remettre l'ancien contenu dans `public_html`.
6. Google Search Console : ajouter `upmoroccotours.com`, puis envoyer `https://upmoroccotours.com/sitemap.xml`. Faire de même dans Bing Webmaster Tools.
7. Vérifier que `https://upmoroccotours.com/robots.txt` autorise l'indexation et que les pages ne contiennent pas « noindex ».
8. Créer ou compléter la fiche Google Business Profile, avec le lien du site, et demander des avis aux clients.
