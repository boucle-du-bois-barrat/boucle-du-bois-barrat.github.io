# La BBB — Boucle du Bois Barrat 2027

Site de l’association Course à pied Montesquieu-Lauragais, pour le dimanche 6 juin 2027.

Adresse prévue : https://boucle-du-bois-barrat.github.io/

## Modifier le site

- `site/index.html` : texte, horaires, navigation et informations pratiques.
- `site/app.js` : sélecteur d’épreuve, programme, inscription et agenda.
- `site/styles.css` : présentation et adaptation aux écrans mobiles.
- `site/gallery-data.js` : catalogue des photos et attribution à un photographe.
- `site/gallery.js` : filtres, visionneuse, téléchargement et crédits des photos.
- `site/photos-2026/` : photos originales ; sous-dossier `thumbs/` pour les miniatures.
- `site/assets/` : affiche, emblème, favicon et polices locales.

Les horaires des épreuves figurent dans le HTML et dans le tableau `races` de `app.js`.
Lors d’une modification de date ou d’horaire, mettre également à jour l’export calendrier
dans `app.js` et les métadonnées JSON-LD dans le `<head>` du HTML.

Les parcours détaillés, les tarifs et le lien d’inscription 2027 restent à confirmer.
Ne pas réutiliser un lien d’inscription d’une ancienne édition pour 2027.

## Photos

396 photos : Magali Cattarelli (352), Les Fortiches du Lauragais (24), Lionel Ibos (20).
Conserver les crédits et les signatures des photographes. Ne pas réintroduire de fichiers
retirés de la galerie à partir d’un ancien historique.

## Vérifier et publier

Le site fonctionne sans dépendance de construction et sans ancien serveur distant.
Vérification locale : `python3 scripts/check_site.py`.
Prévisualisation locale : `python3 -m http.server 8000 --directory site`.

Le workflow `.github/workflows/pages.yml` vérifie les pull requests sans les publier.
Après validation et fusion dans `main`, il publie le dossier `site/` avec GitHub Pages.
La configuration Pages du dépôt doit utiliser GitHub Actions comme source.

Les anciennes adresses d’ancre `#medias`, `#horaires`, `#infos` et `#inscriptions`
sont redirigées vers les nouvelles rubriques.

Les demandes de modification peuvent continuer à passer par ChatGPT tant que la connexion
GitHub garde l’accès en écriture à ce dépôt. Aucun mot de passe n’est stocké dans le projet.
