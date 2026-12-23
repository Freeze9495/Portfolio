/*
 * Fiche projet. Seuls les champs renseignés s'affichent : ne rien mettre plutôt qu'un texte provisoire.
 *
 * Obligatoires : id, title, category, skills[] (filtres de /projets), year, description, summary[], stack[], cover, media[]
 * Facultatifs  : featured, hero, links[{ label, url }]
 *                game (adresse d'un jeu du même domaine : lecteur intégré, avec hero comme capture)
 *                context, role, team, duration, problem, process, outcome, learned : pas encore affichés,
 *                leur mise en page est à valider avec Raphael
 * Ordre des médias : 1er à côté de la description, 2e à côté des technologies, les autres en galerie.
 * Média        : { src, caption } ; src = nom du fichier dans media-src/, la légende sert aussi de texte alternatif.
 *                Après un ajout : python scripts/optimize_media.py
 */
export const projectsData = [
  {
    id: 'dev-simulator',
    title: 'Dev Simulator',
    category: 'Développement',
    skills: ['Jeu', 'Web'],
    year: 2024,
    featured: true,
    description: 'Jeu de clicker idle simulant la vie d\'un développeur web',
    summary: [
      'Un jeu de clicker idle où l\'on commence stagiaire pour finir développeur senior. On gagne des points de compétence en cliquant, on débloque de nouvelles technologies, et on gère son temps et son énergie pour progresser dans sa carrière virtuelle.'
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    game: '/dev-simulator/',
    cover: 'mockup_dev-simulator.webp',
    hero: { src: 'dev_simulator2.png', caption: 'Partie en cours : compteur de lignes de code, générateurs achetés et améliorations' },
    media: [
      { src: 'accueil_dev-simulator.png', caption: 'Début de partie, compteur à zéro' },
      { src: 'dev_simulator3.png', caption: 'Fenêtre des succès déverrouillés' }
    ]
  },
  {
    id: 'ghibli',
    title: 'Catalogue des films Ghibli',
    category: 'Développement',
    skills: ['Web'],
    year: 2024,
    featured: true,
    description: 'Catalogue des films du Studio Ghibli alimenté par une API',
    summary: [
      'Un catalogue interactif des films du Studio Ghibli : une API fournit les informations détaillées de chaque œuvre.'
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Web Components', 'Fetch API'],
    links: [{ label: 'Voir le site web', url: 'https://raphael-piechocki.fr/ghibli/' }],
    cover: 'mockupghibli.png',
    hero: { src: 'accueilghibli.png', caption: 'Page d\'accueil du catalogue' },
    media: [
      { src: 'detailghibli.png', caption: 'Fiche détaillée d\'un film' },
      { src: 'footerghibli.png', caption: 'Bas du catalogue' }
    ]
  },
  {
    id: 'cinefav',
    title: 'CineFav',
    category: 'Développement',
    skills: ['IA', 'Web'],
    year: 2026,
    description: 'Explorateur de films avec l\'IA Gemini, actuellement désactivée',
    summary: [
      'CineFav associe l\'IA Google Gemini à une base de données de films. L\'IA permet d\'obtenir des résumés détaillés et des avis, et de chercher un film selon son humeur ou ses préférences.',
      'La recherche IA est actuellement désactivée. Le catalogue, la recherche par titre et les favoris restent disponibles.'
    ],
    stack: ['React', 'Gemini API', 'Vite', 'TailwindCSS'],
    links: [{ label: 'Voir le site', url: 'https://raphael-piechocki.fr/Cinefav/' }],
    cover: 'cinefav_mockup.png',
    hero: { src: 'cinefavvideo.mp4', caption: 'Démonstration de CineFav : catalogue, fiche de film et recherche' },
    media: []
  },
  {
    id: 'zenith',
    title: 'Zenith',
    category: 'Développement',
    skills: ['Web'],
    year: 2026,
    featured: true,
    context: 'Concept',
    description: 'Site e-commerce immersif pour des plantes en lévitation',
    summary: [
      'Concept de site e-commerce pour « Zenith », une marque de pots de plantes en lévitation magnétique. Le design sombre aux accents vert néon crée une atmosphère futuriste et met en valeur le produit.'
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'GSAP'],
    links: [{ label: 'Voir le site Zenith', url: 'https://raphael-piechocki.fr/zenith/' }],
    cover: 'mockupzenith.png',
    hero: { src: 'mockupzenith.png', caption: 'Page d\'accueil de Zenith présentée sur un écran' },
    media: [
      { src: 'zenith_screen.png', caption: 'Page d\'accueil de Zenith : « Défiez la gravité »' },
      { src: 'zenith1.png', caption: 'Fiche produit avec caractéristiques et ajout au panier' },
      { src: 'zenith2.png', caption: 'Section technique du produit' },
      { src: 'zenith3.png', caption: 'Avis et questions fréquentes' }
    ]
  },
  {
    id: 'carte-climat',
    title: 'Carte Interactive du Changement Climatique',
    category: 'Développement',
    skills: ['Data-viz', 'Web'],
    year: 2026,
    featured: true,
    context: 'SAÉ 303, BUT MMI',
    description: 'Visualisation interactive des opinions sur le climat en France avec D3.js',
    summary: [
      'Projet universitaire SAÉ 303. Une application web qui explore les opinions des Français sur le changement climatique, à travers une carte de France dynamique et des graphiques D3.js.',
      'Elle exploite les données du baromètre des représentations sociales du changement climatique (data.gouv.fr) et montre les corrélations entre départements, tranches d\'âge, habitat et modes de transport : camemberts, histogrammes et graphiques radar interactifs.'
    ],
    stack: ['D3.js', 'JavaScript', 'SVG', 'HTML5', 'CSS3'],
    links: [{ label: 'Voir la carte interactive', url: 'https://raphael-piechocki.fr/SAE303/' }],
    cover: 'mockupcarte.png',
    // hero : /images/image1.jpg, fichier introuvable (voir QUESTIONS.md)
    media: [
      { src: 'carte.png', caption: 'Données détaillées du département sélectionné sur la carte' },
      { src: 'carte2.png', caption: 'Perception des causes par tranche d\'âge' },
      { src: 'figmacarte.png', caption: 'Maquette Figma du tableau de bord' },
      { src: 'csvcarte.png', caption: 'Données brutes exploitées par l\'application' }
    ]
  },
  {
    id: 'equilibio',
    title: 'Equilibio',
    category: 'UX/UI',
    skills: ['UX/UI'],
    year: 2024,
    context: 'Projet de BUT MMI',
    description: 'Application mobile de sensibilisation à une alimentation équilibrée',
    summary: [
      'Projet académique réalisé dans le cadre du BUT MMI. L\'objectif était de concevoir une application mobile de sensibilisation à l\'alimentation saine, en utilisant la gamification pour encourager de bonnes habitudes.'
    ],
    stack: ['Figma', 'UX Design', 'UI Design', 'Prototypage'],
    links: [{ label: 'Voir le prototype Figma', url: 'https://www.figma.com/proto/mvLgCxV32uXGGf8OZaRbAR/Untitled?node-id=1-1036&starting-point-node-id=1%3A1036&t=aAJQnjYLpX62WHUZ-1' }],
    cover: 'equilibio_mockup.webp',
    hero: { src: 'equilibio_mockup.webp', caption: 'Écrans d\'accueil et de progression de l\'application' },
    media: [
      { src: 'pub_equlibio.mp4', caption: 'Vidéo de promotion de l\'application' },
      { src: 'tel_equilibio.webp', caption: 'Version web présentant les outils de l\'application' },
      { src: 'Recettes.webp', caption: 'Recettes recommandées et favorites' },
      { src: 'exrecette.webp', caption: 'Détail d\'une recette' },
      { src: 'Progrès.webp', caption: 'Suivi des calories et de l\'empreinte carbone' }
    ]
  },
  {
    id: 'night',
    title: 'Night Of Terror',
    category: 'Communication',
    skills: ['Design graphique', 'Vidéo'],
    year: 2024,
    description: 'Projet de communication autour du jeu vidéo fictif Night of Terror',
    summary: [
      'Une campagne pour promouvoir un jeu vidéo fictif de type horreur, à l\'ambiance sombre et immersive : bande-annonce, affiche, jaquette, réseaux sociaux et site vitrine.'
    ],
    stack: ['HTML5', 'CSS3', 'InDesign', 'Photoshop'],
    links: [{ label: 'Voir le prototype Figma', url: 'https://www.figma.com/proto/PmQdmMujoDtLmFU3lIJWRz/Night-of-Terrror?node-id=0-9&t=4SCKV3aIP2Bnjm2v-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=0%3A9' }],
    cover: 'night.webp',
    hero: { src: 'pub_night.mp4', caption: 'Bande-annonce de Night of Terror' },
    media: [
      { src: 'logonight.png', caption: 'Logo : zone de protection et proportions' },
      { src: 'affichenight.png', caption: 'Affiche du jeu' },
      { src: 'sitenight.png', caption: 'Maquette du site vitrine, avec les noms de l\'équipe' },
      { src: 'jaqnight.png', caption: 'Jaquette PC, recto et verso' },
      { src: 'Interdits.png', caption: 'Usages interdits du logo' },
      { src: 'resnight.png', caption: 'Stratégie sur les réseaux sociaux' },
      { src: 'tiktok.png', caption: 'Compte TikTok du jeu' }
    ]
  },
  {
    id: 'romaine',
    title: 'Romaine',
    category: 'Développement',
    skills: ['Web'],
    year: 2024,
    description: 'Site web responsive sur la multiplication romaine',
    summary: [
      'Un site au design épuré et à la navigation intuitive. On peut y créer un compte, s\'y connecter, puis ajouter des articles et des commentaires. La partie serveur est en PHP et MySQL.'
    ],
    stack: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'Responsive Design'],
    // lien : l'ancienne adresse (SAE_203) est morte, nouvelle adresse à fournir
    cover: 'romaine.webp',
    hero: { src: 'romaine.webp', caption: 'Page des articles affichée sur un ordinateur portable' },
    media: [
      { src: 'romaine_article.png', caption: 'Liste des articles' },
      { src: 'romaine_quizz.png', caption: 'Quiz sur les chiffres romains' },
      { src: 'romainearticle.png', caption: 'Article et ses commentaires' },
      { src: 'romaineconnexion.png', caption: 'Page de connexion' }
    ]
  },
  {
    id: 'cotedarmor',
    title: 'Côte d\'Armor',
    category: 'UX/UI',
    skills: ['UX/UI'],
    year: 2023,
    featured: true,
    description: 'Refonte UX complète du site d\'une agence immobilière',
    summary: [
      'Refonte de l\'expérience utilisateur du site d\'une agence immobilière : audit UX, personas, wireframes, prototypage et tests utilisateurs.'
    ],
    stack: ['Figma', 'UX Research', 'Wireframing', 'Prototypage'],
    links: [{ label: 'Voir les maquettes UX', url: 'https://www.figma.com/proto/eWiotwP4bGrGnAOXk5hMhN/referencement?node-id=89-49&t=6r990QPGjzxDYNDP-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=90%3A1401' }],
    cover: 'cotearmor.webp',
    hero: { src: 'cotearmor.webp', caption: 'Page d\'accueil sur mobile' },
    media: [
      { src: 'mockupcotearmor2.png', caption: 'Annonces et avis clients' },
      { src: 'mockupcotearmororange.png', caption: 'Fiche de l\'agent et coordonnées' },
      { src: 'cotearmoravis.png', caption: 'Détail des annonces et des avis' },
      { src: 'cotearmorlocalisation.png', caption: 'Localisation d\'un bien et formulaire de contact' }
    ]
  },
  {
    id: 'motus',
    title: 'Motus',
    category: 'Développement',
    skills: ['Jeu', 'Web'],
    year: 2024,
    description: 'Jeu de mots inspiré de Motus, sur le thème de la nourriture',
    summary: [
      'Une version web du jeu télévisé Motus, sur le thème de la nourriture. Le joueur devine un mot en plusieurs tentatives, aidé par un code couleur qui signale les bonnes lettres.',
      'Le jeu est développé en PHP et MySQL selon une architecture MVC, avec gestion complète des sessions et des scores. Une page d\'administration permet de gérer les mots.'
    ],
    stack: ['PHP', 'MySQL', 'MVC', 'JavaScript', 'HTML5', 'CSS3'],
    cover: 'mockupmotus.png',
    hero: { src: 'motus.png', caption: 'Page d\'accueil de Motus avec les règles du jeu' },
    media: [
      { src: 'motusdemo.png', caption: 'Démo expliquant le code couleur des lettres' },
      { src: 'motusdevine.png', caption: 'Partie en cours : mot à deviner, tentatives et indices restants' },
      { src: 'motusmotbon.png', caption: 'Mot trouvé et score de la session' },
      { src: 'motusprofil.png', caption: 'Profil du joueur : statistiques et historique des parties' },
      { src: 'motusadmin.png', caption: 'Administration des mots' }
    ]
  },
  {
    id: 'police',
    title: 'Histoire de la typographie',
    category: 'UX/UI',
    skills: ['UX/UI'],
    year: 2024,
    description: 'Site sur l\'histoire de la typographie',
    summary: [
      'Un site sur l\'histoire de la typographie, conçu pour mobile : planche d\'influences, wireframes, maquettes et prototype Figma.'
    ],
    stack: ['Figma', 'Adobe Illustrator', 'Typographie'],
    links: [{ label: 'Voir le prototype Figma', url: 'https://www.figma.com/proto/clV1h4a1jijiozKABsfsLL/Site-Info-police?node-id=116-15&t=SXMX2a8HRvp1Nt8Q-1&scaling=scale-down&content-scaling=fixed&page-id=116%3A14' }],
    cover: 'sitepolice_mockup.webp',
    hero: { src: 'video_police.mp4', caption: 'Parcours du prototype sur mobile' },
    media: [
      { src: 'wireframepolice.png', caption: 'Wireframes des pages mobiles' },
      { src: 'maquettepolice.png', caption: 'Maquettes finales' },
      { src: 'plancheinflupolice.png', caption: 'Planche d\'influences' },
      { src: 'policeaccueil.png', caption: 'Page d\'accueil' },
      { src: 'imprimerie.png', caption: 'Page sur l\'imprimerie' }
    ]
  },
  {
    id: 'brochure',
    title: 'Sabor Español',
    category: 'Design graphique',
    skills: ['Design graphique'],
    year: 2024,
    description: 'Brochure de 4 pages pour un restaurant espagnol',
    summary: [
      'Création d\'une brochure de 4 pages pour un restaurant espagnol, mettant en avant ses spécialités culinaires avec une direction artistique chaleureuse.'
    ],
    stack: ['Adobe InDesign', 'Branding', 'Print Design'],
    // lien : brochure.pdf introuvable dans le dépôt et son historique
    cover: 'brochure.webp',
    hero: { src: 'brochure2.webp', caption: 'Brochure ouverte sur le menu et la spécialité' },
    media: [
      { src: 'indesignbrochure.png', caption: 'Mise en page des 4 pages dans InDesign' },
      { src: 'brochure.webp', caption: 'Couverture et quatrième de couverture' }
    ]
  },
  {
    id: 'kidpadle',
    title: 'Kid Paddle',
    category: 'Développement',
    skills: ['Web'],
    year: 2023,
    featured: true,
    description: 'Site ludique sur la bande dessinée Kid Paddle',
    summary: [
      'Un site au design cartoon inspiré de l\'univers de Kid Paddle, réalisé avec un CMS et animé par des GIF créés avec Photoshop.'
    ],
    stack: ['CMS', 'Photoshop', 'UX', 'UI'],
    links: [{ label: 'Voir le site web', url: 'https://bdkidpaddle-infos.jimdofree.com' }],
    cover: 'kidpadle.png',
    hero: { src: 'kidpadle.jpg', caption: 'Illustration de fond du site' },
    media: [
      { src: 'transmediakidpadle.png', caption: 'Page transmédia : jeux vidéo et série animée' },
      { src: 'auteurkidpadle.png', caption: 'Page sur l\'auteur' },
      { src: 'kidpadleaccueil.png', caption: 'Page d\'accueil' }
    ]
  },
  {
    id: 'lastdrop',
    title: 'The Last Drop',
    category: 'Développement',
    skills: ['Web', 'Design graphique', 'Vidéo'],
    year: 2024,
    description: 'Site de sensibilisation contre l\'alcoolisme',
    summary: [
      'Projet de sensibilisation aux dangers de l\'alcool : un site informatif avec témoignages, statistiques et ressources d\'aide, accompagné d\'une vidéo et d\'affiches. Le design est sobre et impactant pour toucher le public cible.'
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    cover: 'mockuplastdrop.png',
    hero: { src: 'pub_lastdrop.mp4', caption: 'Vidéo de témoignages de la campagne' },
    media: [
      { src: 'PlancheTendancelastdrop.png', caption: 'Planche de tendance : typographie, logo, couleurs et cible' },
      { src: 'pub_lastdrop2.mp4', caption: 'Parcours du site sur mobile' },
      { src: 'declilastdrop.png', caption: 'Construction et déclinaisons du logo' },
      { src: 'Affichelastdrop.png', caption: 'Affiche 1 de la campagne' },
      { src: 'Affichelastdrop2.png', caption: 'Affiche 2 de la campagne' },
      { src: 'Affichelastdrop3.png', caption: 'Affiche 3 de la campagne' }
    ]
  }
];
