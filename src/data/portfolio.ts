export const profile = {
  brand: "FreddyDev",
  firstName: "Deo-Gratias Freddy Schedrak",
  lastName: "AKOUTA",
  fullName: "AKOUTA Deo-Gratias Schedrack Freddy",
  photo: "/profile.jpg",
  title: "Développeur d'applications Web, Mobile & Blockchain",
  email: "akoutadeo@gmail.com",
  phone: "+229 97 66 82 92",
  location: "Cotonou, Bénin",
  cvPath: "/cv-akouta-deo-gratias.pdf",
  social: {
    facebook: "https://facebook.com/Akoutadeo",
    linkedin: "https://www.linkedin.com/in/deo-akouta-a44a1823b/",
    github: "https://github.com/freddy2122",
  },
  about: `Développeur passionné basé à Cotonou, je conçois des applications web et mobiles robustes 
    en PHP, Python, JavaScript et je développe des solutions blockchain innovantes. 
    Formateur en développement web/mobile à EIG Bénin, je partage mon expertise tout en restant 
    à la pointe des nouvelles technologies.`,
};

export const skills = {
  frontend: [
    "HTML5 / CSS3 / Bootstrap",
    "JavaScript / TypeScript",
    "React.js / Next.js",
    "Angular.js",
  ],
  backend: ["PHP / MySQL / Prisma", "Laravel", "WordPress", "REST API"],
  python: [
    "Python",
    "Django",
    "FastAPI",
    "Flask",
    "Pandas / NumPy",
    "SQLAlchemy",
  ],
  mobile: ["Flutter", "React Native"],
  blockchain: [
    "Solidity",
    "Vyper",
    "Rust (Solana)",
    "Smart Contracts",
    "Web3.js / Ethers.js",
    "Hardhat / Truffle",
    "DApps",
  ],
};

export type Project = {
  title: string;
  url: string;
  image: string;
  description: string;
  tags: string[];
  contributions: string[];
  imageType?: "logo" | "cover";
};

export const projects: Project[] = [
  {
    title: "Nextmux",
    url: "https://nextmux.net/",
    image: "/projects/nextmux.png",
    imageType: "logo",
    description:
      "Cabinet d'ingénierie numérique au Bénin et à l'international : plateformes, infrastructures, données, IA et cybersécurité. Écosystème de produits (Maboutique.bj, invest.bj, educax.app, siliconvalley.africa…) et accompagnement des organisations vers la transformation digitale.",
    tags: ["Next.js", "Laravel", "Infrastructure", "Cybersécurité"],
    contributions: [
      "Développement back-end des plateformes web avec Laravel et PHP",
      "Conception et intégration d'APIs REST pour les services métiers",
      "Gestion et optimisation des bases de données MySQL",
      "Maintenance corrective et évolutive des applications en production",
    ],
  },
  {
    title: "Réussir à tout prix",
    url: "https://reussiratoutprix.com/",
    image: "/projects/reussiratoutprix.jpg",
    imageType: "cover",
    description:
      "Plateforme dédiée à l'entrepreneuriat, au business et à la bourse au Bénin. Formations en entrepreneuriat, immobilier et investissement BRVM, coaching, conférences, livres et podcasts de Monyévèdo Firmin TOVODOUNON.",
    tags: ["WordPress", "PHP", "Entrepreneuriat", "E-learning"],
    contributions: [
      "Développement et maintenance du site WordPress",
      "Intégration des pages formations, livres et contenus média",
      "Mise en place du formulaire newsletter et des sections dynamiques",
      "Optimisation de la structure et de la lisibilité des pages",
    ],
  },
  {
    title: "Makena",
    url: "https://makena.pro/",
    image: "/projects/makena-favicon.png",
    imageType: "logo",
    description:
      "Application de mise en relation entre clients et professionnels de l'automobile au Bénin. Recherche de garagistes, mécaniciens et vulcanisateurs à proximité, avec applications mobile client et professionnel.",
    tags: ["React", "Mobile", "Mapbox", "Automobile"],
    contributions: [
      "Développement des interfaces web en React",
      "Intégration de la carte interactive Mapbox pour la recherche locale",
      "Mise en place des flux de contact entre clients et professionnels",
      "Adaptation responsive pour mobile et tablette",
    ],
  },
  {
    title: "ACRALYA",
    url: "https://acralya.com/",
    image: "/projects/acralya.svg",
    imageType: "logo",
    description:
      "Plateforme santé pour le Bénin et l'Afrique : recherche de professionnels de santé, prise de rendez-vous en ligne, téléconsultation, gestion d'agendas pour praticiens et établissements médicaux.",
    tags: ["Next.js", "Santé", "Téléconsultation", "SaaS"],
    contributions: [
      "Développement des interfaces patient et professionnel de santé",
      "Intégration du système de prise de rendez-vous en ligne",
      "Mise en place des pages de recherche et fiches praticiens",
      "Connexion aux modules de téléconsultation et gestion d'agenda",
    ],
  },
  {
    title: "NKC Consulting Group",
    url: "https://nkccg.com/",
    image: "/projects/nkccg.png",
    imageType: "logo",
    description:
      "Site vitrine du cabinet NKC CONSULTING GROUP : études, conseils, audit technique, gestion, transformation digitale et formations pour administrations publiques, entreprises, ONG et organisations internationales.",
    tags: ["PHP", "Bootstrap", "Conseil", "Formation"],
    contributions: [
      "Développement du site vitrine institutionnel",
      "Création des pages secteurs d'activités, prestations et formations",
      "Intégration du formulaire newsletter et des contenus partenaires",
      "Mise en page responsive avec Bootstrap",
    ],
  },
  {
    title: "EIG Ambassadeur",
    url: "https://ambassadeur.partnext.org/",
    image: "/projects/eig-ambassadeur.svg",
    imageType: "logo",
    description:
      "Plateforme du programme ambassadeur EIG : parrainage de formations, codes de référencement, suivi des inscriptions validées et versement des commissions par paliers (Bronze, Argent, Or, Platine).",
    tags: ["Next.js", "React", "Parrainage", "E-learning"],
    contributions: [
      "Développement de la plateforme ambassadeur avec Next.js",
      "Système de codes de parrainage et suivi des inscriptions",
      "Interface d'inscription et espace ambassadeur",
      "Gestion des paliers de commission (Bronze, Argent, Or, Platine)",
    ],
  },
  {
    title: "Pesa",
    url: "https://pesa-site.vercel.app/",
    image: "/projects/pesa.png",
    imageType: "logo",
    description:
      "Site vitrine de l'application Pesa : gestion intelligente des dépenses et éducation financière par l'IA. Suivi des revenus et dépenses, coaching premium, rappels, budgets et téléchargement APK Android.",
    tags: ["Mobile", "Fintech", "IA", "Landing page"],
    contributions: [
      "Développement du site vitrine de l'application mobile Pesa",
      "Création des sections fonctionnalités, avantages et FAQ",
      "Mise en place de la page de téléchargement APK Android",
      "Design responsive et présentation des offres gratuite et Premium",
    ],
  },
];

export const PROJECTS_PER_PAGE = 6;

export const experiences = [
  {
    company: "EIG Bénin",
    role: "Formateur en développement web/mobile",
    location: "Aibatin - Cotonou",
    period: "2023 — Aujourd'hui",
    description:
      "Formation et accompagnement d'étudiants en développement d'applications web et mobiles.",
    current: true,
  },
  {
    company: "DIGITAL FUTURE LAB",
    role: "Développeur web/mobile",
    location: "Agla - Cotonou",
    period: "Août 2024 — Décembre 2024",
    description:
      "Conception et développement d'applications web et mobiles pour des clients variés.",
  },
  {
    company: "Nextmux",
    role: "Développeur d'application web back-end",
    location: "Sicèkodji - Cotonou",
    period: "Mars 2022 — Juillet 2024",
    description:
      "Développement back-end d'applications web, intégration API et gestion de bases de données.",
  },
  {
    company: "Expert It Lab",
    role: "Consultant informatique",
    location: "Sicèkodji - Cotonou",
    period: "Octobre 2021 — Janvier 2022",
    description:
      "Stage académique en développement web au sein d'une entreprise numérique.",
  },
];

export const education = [
  {
    school: "EIG Bénin",
    degree: "Formation en développement d'application Web et Mobile",
    location: "Aibatin - Cotonou",
    period: "Janvier 2020 — Septembre 2021",
  },
  {
    school: "UAC (Université d'Abomey-Calavi)",
    degree: "Licence 3 en Physique-Chimie",
    location: "Abomey-Calavi",
    period: "2017 — 2019",
  },
  {
    school: "CEG Vêdokô",
    degree: "Baccalauréat",
    location: "Cotonou",
    period: "2016 — 2017",
  },
  {
    school: "CS Les Leaders",
    degree: "Brevet d'Études du Premier Cycle (BEPC)",
    location: "Cotonou",
    period: "2009 — 2010",
  },
  {
    school: "CS Les Leaders",
    degree: "Certificat d'Études Primaires (CEP)",
    location: "Cotonou",
    period: "2005 — 2006",
  },
];

export const languages = [
  { name: "Français", level: "Courant" },
  { name: "Anglais", level: "Intermédiaire" },
  { name: "Fon", level: "Natif" },
];

export const navLinks = [
  { href: "#accueil", label: "Accueil" },
  { href: "#apropos", label: "À propos" },
  { href: "#competences", label: "Compétences" },
  { href: "#experience", label: "Expérience" },
  { href: "#formation", label: "Formation" },
  { href: "#projets", label: "Projets" },
  { href: "#cv", label: "CV" },
  { href: "#contact", label: "Contact" },
];
