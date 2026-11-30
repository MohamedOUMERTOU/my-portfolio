// All portfolio content lives in this file.
// Texts written as { en, fr } are translated by the language switch.
// Lines marked "REVIEW:" need information only the owner can confirm.

// Logo image
import logogradient from "./assets/logo.svg";
// Profile Image
import profile from "./assets/profile.jpg";
// Project Images
import erpImage from "./assets/projects/erp.svg";
import ocrImage from "./assets/projects/ocr.svg";
import chatbotImage from "./assets/projects/chatbot.svg";
import gedImage from "./assets/projects/ged.svg";

// Devicon CDN for tech stack icons
const icon = (name, variant = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-${variant}.svg`;

// Logos
export const logos = {
  logogradient: logogradient,
};

// Personal details
export const personalDetails = {
  name: "OUMERTOU Mohamed",
  tagline: {
    en: "Full Stack Developer · Java / Spring Boot & React",
    fr: "Développeur Full Stack · Java / Spring Boot & React",
  },
  // Roles typed one after another in the home hero
  roles: {
    en: ["Full Stack Developer", "Java & Spring Boot", "React & TypeScript", "Applied AI & local LLMs"],
    fr: ["Développeur Full Stack", "Java & Spring Boot", "React & TypeScript", "IA appliquée & LLM locaux"],
  },
  yearsOfExperience: 4,
  img: profile,
  // REVIEW: the CV file is not in the repository. Add it as public/CV-OUMERTOU-MOHAMED.pdf, then set
  // cv: `${process.env.PUBLIC_URL}/CV-OUMERTOU-MOHAMED.pdf` to show the "Download CV" button again.
  cv: null,
  // REVIEW: shown as a badge in the home hero — remove it if you are not currently looking.
  openToWork: true,
  about: {
    en: [
      `Full Stack Developer with more than 4 years of experience building web applications and business
software. On the backend I work with Java / Spring Boot and Python / Django to build REST APIs on top of
relational databases (PostgreSQL, Oracle PL/SQL, MySQL). On the frontend I build interfaces with React.js
and TypeScript.`,
      `I also take care of what happens around the code: containerization with Docker and Nginx, object
storage with MinIO, CI/CD and code quality (SonarQube), automated testing (Playwright, Cucumber), and
the deployment and maintenance of applications.`,
      `I'm interested in applied AI: AI agents, local LLMs (Ollama) and automation with n8n.`,
    ],
    fr: [
      `Développeur Full Stack avec plus de 4 ans d'expérience dans la réalisation d'applications web et de
logiciels métier. Côté backend, je développe des API REST en Java / Spring Boot et Python / Django sur des
bases de données relationnelles (PostgreSQL, Oracle PL/SQL, MySQL). Côté frontend, je conçois des
interfaces avec React.js et TypeScript.`,
      `Je prends aussi en charge tout ce qui entoure le code : conteneurisation avec Docker et Nginx,
stockage objet avec MinIO, CI/CD et qualité du code (SonarQube), tests automatisés (Playwright, Cucumber),
ainsi que le déploiement et la maintenance des applications.`,
      `Je m'intéresse à l'IA appliquée : agents IA, LLM locaux (Ollama) et automatisation avec n8n.`,
    ],
  },
};

// Enter your Social Media URLs here
export const socialMediaUrl = {
  linkdein: "https://www.linkedin.com/in/oumertou-mohamed/",
  github: "https://github.com/MohamedOUMERTOU",
};

// Enter your Work Experience here
export const workDetails = [
  {
    Position: { en: "Development & AI Engineer", fr: "Ingénieur Développement & IA" },
    Company: "ORSYS",
    Location: "Rabat",
    Type: { en: "Full Time", fr: "Temps plein" },
    Duration: { en: "2023 - Present", fr: "2023 - Aujourd'hui" },
    Description: {
      en: [
        "Built modern, responsive web interfaces with React.js, TypeScript and Angular, using reusable components (Ant Design, Radix UI, Tailwind CSS).",
        "Managed global state with Context API and implemented internationalization (i18n) for 2 languages.",
        "Developed backend services and REST APIs with Java / Spring Boot for an insurance management ERP, and with Python / Django for business applications.",
        "Designed and administered Oracle, PostgreSQL and MySQL databases; wrote PL/SQL stored procedures, functions, triggers and packages.",
        "Automated tests with Cucumber and Playwright; code quality analysis with SonarQube.",
        "Built a local OCR pipeline with AI vision models (Ollama — Qwen2.5-VL, Llama 3.2 Vision).",
      ],
      fr: [
        "Conception d'interfaces web modernes et responsives avec React.js, TypeScript et Angular, à base de composants réutilisables (Ant Design, Radix UI, Tailwind CSS).",
        "Gestion de l'état global avec Context API et mise en place de l'internationalisation (i18n) pour 2 langues.",
        "Développement de services backend et d'API REST avec Java / Spring Boot pour un ERP de gestion des assurances, et avec Python / Django pour des applications métier.",
        "Conception et administration de bases Oracle, PostgreSQL et MySQL ; procédures stockées, fonctions, triggers et packages PL/SQL.",
        "Tests automatisés avec Cucumber et Playwright ; analyse de qualité du code avec SonarQube.",
        "Pipeline OCR local avec des modèles vision IA (Ollama — Qwen2.5-VL, Llama 3.2 Vision).",
      ],
    },
  },
  {
    Position: { en: "Development Engineer", fr: "Ingénieur Développement" },
    Company: "Monark IT",
    Location: "Marrakech",
    Type: { en: "Full Time", fr: "Temps plein" },
    Duration: "2022 - 2023",
    Description: {
      en: [
        "Developed a Python/Django application integrating intelligent chatbots with Rasa (NLU/NLP) for intent detection and entity extraction.",
        "Designed dynamic conversational flows with advanced dialogue management and custom actions.",
      ],
      fr: [
        "Développement d'une application Python/Django intégrant des chatbots intelligents avec Rasa (NLU/NLP) pour la détection des intentions et l'extraction d'entités.",
        "Conception de flux conversationnels dynamiques avec gestion avancée des dialogues et intégration d'actions personnalisées.",
      ],
    },
  },
];

// Enter your Education Details here
export const eduDetails = [
  {
    Position: {
      en: "Master in Big Data Analytics & Smart Systems",
      fr: "Master Big Data Analytics & Smart Systems",
    },
    Company: "USMBA",
    Location: "Fès",
    Type: { en: "Master's Degree", fr: "Master" },
    Duration: "2022",
  },
  {
    Position: {
      en: "Bachelor in Mathematical Sciences, Computer Science & Applications",
      fr: "Licence Sciences Mathématiques, Informatique et Applications",
    },
    Company: { en: "Ibn Zohr University", fr: "Université Ibn Zohr" },
    Location: "Ouarzazate",
    Type: { en: "Bachelor's Degree", fr: "Licence" },
    Duration: "2019",
  },
];

// Tech Stack and Tools, grouped by category
export const techStackDetails = [
  {
    category: "Backend",
    items: [
      { name: "Java", img: icon("java") },
      { name: "Spring Boot", img: icon("spring") },
      { name: "Python", img: icon("python") },
      { name: "Django", img: icon("django", "plain") },
      { name: "FastAPI", img: icon("fastapi") },
      { name: "Node.js", img: icon("nodejs") },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React", img: icon("react") },
      { name: "TypeScript", img: icon("typescript") },
      { name: "Angular", img: icon("angular") },
      { name: "Tailwind CSS", img: icon("tailwindcss") },
      { name: "Ant Design", img: icon("antdesign") },
      { name: "Material UI", img: icon("materialui") },
    ],
  },
  {
    category: { en: "Databases", fr: "Bases de données" },
    items: [
      { name: "Oracle", img: icon("oracle") },
      { name: "PostgreSQL", img: icon("postgresql") },
      { name: "MySQL", img: icon("mysql") },
    ],
  },
  {
    category: { en: "Testing & Quality", fr: "Tests & Qualité" },
    items: [
      { name: "Playwright", img: icon("playwright") },
      { name: "Cucumber", img: icon("cucumber", "plain") },
      { name: "SonarQube", img: icon("sonarqube") },
    ],
  },
  {
    category: { en: "DevOps, CI/CD & Tools", fr: "DevOps, CI/CD & Outils" },
    items: [
      { name: "Docker", img: icon("docker") },
      { name: "Nginx", img: icon("nginx") },
      { name: "GitHub Actions", img: icon("githubactions") },
      { name: "Git", img: icon("git") },
      { name: "GitHub", img: icon("github") },
      { name: "GitLab", img: icon("gitlab") },
      { name: "Jira", img: icon("jira") },
    ],
  },
];

// Projects
// Optional fields: context, features, contribution, previewLink, githubLink.
// Images are illustrations (not screenshots) and are labelled as such on the cards.
export const projectDetails = [
  {
    title: {
      en: "Electronic Document Management (EDM)",
      fr: "Gestion Électronique des Documents (GED)",
    },
    // REVIEW: company or context of this project (not stated anywhere yet).
    context: null,
    image: gedImage,
    description: {
      en: "Web platform to digitize, store, organize and search business documents.",
      fr: "Plateforme web pour numériser, stocker, classer et rechercher les documents métier.",
    },
    features: {
      en: [
        "Folder tree and document versioning",
        "Metadata and full-text search",
        "Validation workflow",
        "User roles and access rights",
        "Files kept in object storage (MinIO)",
      ],
      fr: [
        "Arborescence de dossiers et versionnage des documents",
        "Métadonnées et recherche plein texte",
        "Circuit de validation",
        "Gestion des rôles et droits d'accès",
        "Stockage objet des fichiers (MinIO)",
      ],
    },
    // REVIEW: describe your own role on this project (e.g. which parts you built).
    contribution: null,
    techstack: "React, Spring Boot, PostgreSQL, MinIO, Docker, Nginx",
  },
  {
    title: { en: "Insurance Management ERP", fr: "ERP de gestion des assurances" },
    context: "ORSYS",
    image: erpImage,
    description: {
      en: "Backend services and REST APIs for an insurance management ERP.",
      fr: "Services backend et API REST pour un ERP de gestion des assurances.",
    },
    features: {
      en: [
        "Modular backend architecture",
        "Data access with Spring Data JPA / Hibernate",
        "Validation, exception handling and standardized HTTP responses",
        "Oracle database with PL/SQL",
      ],
      fr: [
        "Architecture backend modulaire",
        "Accès aux données via Spring Data JPA / Hibernate",
        "Validation, gestion des exceptions et réponses HTTP standardisées",
        "Base de données Oracle avec PL/SQL",
      ],
    },
    contribution: {
      en: "Developed backend services and REST APIs with Java / Spring Boot.",
      fr: "Développement de services backend et d'API REST en Java / Spring Boot.",
    },
    // REVIEW: confirm React and Angular were used on this project specifically.
    techstack: "Java, Spring Boot, Oracle, PL/SQL, React, Angular",
  },
  {
    title: { en: "Local AI OCR Pipeline", fr: "Pipeline OCR IA local" },
    context: "ORSYS",
    image: ocrImage,
    description: {
      en: "Document extraction pipeline that runs fully locally with AI vision models.",
      fr: "Pipeline d'extraction de documents exécuté entièrement en local avec des modèles vision IA.",
    },
    features: {
      en: [
        "Processing flow: file → base64 → prompt → API → JSON",
        "Vision models served locally with Ollama",
        "Structured JSON output",
      ],
      fr: [
        "Flux de traitement : fichier → base64 → prompt → API → JSON",
        "Modèles vision servis en local avec Ollama",
        "Sortie JSON structurée",
      ],
    },
    contribution: {
      en: "Built the OCR pipeline.",
      fr: "Réalisation du pipeline OCR.",
    },
    techstack: "Python, Ollama, Qwen2.5-VL, Llama 3.2 Vision",
  },
  {
    title: { en: "Intelligent Chatbot Platform", fr: "Plateforme de chatbots intelligents" },
    context: "Monark IT",
    image: chatbotImage,
    description: {
      en: "Django application integrating intelligent chatbots built with Rasa.",
      fr: "Application Django intégrant des chatbots intelligents réalisés avec Rasa.",
    },
    features: {
      en: [
        "Intent detection and entity extraction (NLU/NLP)",
        "Dynamic conversational flows with advanced dialogue management",
        "Custom actions",
      ],
      fr: [
        "Détection des intentions et extraction d'entités (NLU/NLP)",
        "Flux conversationnels dynamiques avec gestion avancée des dialogues",
        "Actions personnalisées",
      ],
    },
    contribution: {
      en: "Developed the Python / Django application and its Rasa chatbot integration.",
      fr: "Développement de l'application Python / Django et de l'intégration des chatbots Rasa.",
    },
    techstack: "Python, Django, Rasa, NLU/NLP",
  },
];
// REVIEW: none of these projects has a public GitHub repository or live demo yet. Add
// githubLink / previewLink to a project above when one exists, and the card will show it.

// Enter your Contact Details here
export const contactDetails = {
  email: "med.oumertou@gmail.com",
  phone: "+212 6 38 54 85 81",
  // Optional: create a free form at https://formspree.io and paste its endpoint here
  // (e.g. "https://formspree.io/f/xxxxxxx") to receive messages directly.
  // When empty, the form opens the visitor's email client instead.
  formEndpoint: "",
};
