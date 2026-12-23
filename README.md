# Portfolio de Raphaël Piechocki

Code source de mon portfolio : **[raphael-piechocki.fr](https://raphael-piechocki.fr)**

Étudiant en 3e année de BUT MMI, en alternance chez KLONA.

![Aperçu du portfolio](public/og.jpg)

## Stack

- **React 19** et **React Router 7** pour l'interface et les pages
- **Vite 6** pour le développement et le build
- **CSS natif** avec variables, sans framework
- **OGL** (WebGL) pour le relief de l'accueil, chargé à part et désactivé si les animations sont réduites
- **EmailJS** pour le formulaire de contact
- **GitHub Actions** pour le déploiement SFTP sur IONOS à chaque push sur `main`

## Structure

| Dossier | Contenu |
|---|---|
| `src/data/` | fiches projets, parcours et liste des outils |
| `src/pages/` | une page par route |
| `src/components/` | composants partagés |
| `src/config/site.js` | adresses et liens de contact |
| `src/styles/` | variables et styles |
| `media-src/` | images et vidéos d'origine (non déployées) |
| `public/media/` | versions optimisées, générées par le script |

Pour ajouter un projet, compléter `src/data/projects.js` : les champs sont décrits en tête de fichier. Déposer ses images dans `media-src/images/` et ses vidéos dans `media-src/videos/`, puis lancer `python scripts/optimize_media.py` (Pillow et ffmpeg requis).

## Installation

```bash
git clone https://github.com/Freeze9495/Portfolio.git
cd Portfolio
npm install
npm run dev
```

`npm run lint` vérifie le code, `npm run build` génère dans `dist/` une page HTML par route (`scripts/prerender.mjs`) et échoue si un média manque.
