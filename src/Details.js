// All portfolio content lives in this file.
// Texts written as { en, fr } are translated by the language switch.

// Logo image
import logogradient from "./assets/logo.svg";
// Profile Image
import profile from "./assets/profile.jpg";
// Project Images
import erpImage from "./assets/projects/erp.svg";
import ocrImage from "./assets/projects/ocr.svg";
import chatbotImage from "./assets/projects/chatbot.svg";
import archivesImage from "./assets/projects/archives.svg";
import mathAcademyImage from "./assets/projects/math-academy.png";

// Devicon CDN for tech stack icons
const icon = (name, variant = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-${variant}.svg`;

// Logos
export const logos = {
  logogradient: logogradient,
};

// Personal details
export const personalDetails = {
  name: "Mohamed OUMERTOU",
  tagline: {
    en: "Full Stack Software Engineer · Java / Spring Boot, Angular & React",
    fr: "Ingénieur Full Stack · Java / Spring Boot, Angular & React",
  },
  // Roles typed one after another in the home hero
  roles: {
    en: ["Full Stack Software Engineer", "Java & Spring Boot", "Angular & TypeScript", "React & TypeScript", "Applied AI & local LLMs"],
    fr: ["Ingénieur Full Stack", "Java & Spring Boot", "Angular & TypeScript", "React & TypeScript", "IA appliquée & LLM locaux"],
  },
  // Core technologies listed in the home hero
  coreStack: ["Java", "Spring Boot", "Angular", "React", "TypeScript", "Python", "SQL", "Docker"],
  yearsOfExperience: 4,
  img: profile,
  // CV per language, in the public folder (set cv to null to hide the "Download CV" button)
  cv: {
    en: `${process.env.PUBLIC_URL}/CV-OUMERTOU-MOHAMED-EN.pdf`,
    fr: `${process.env.PUBLIC_URL}/CV-OUMERTOU-MOHAMED-FR.pdf`,
  },
  // Shows the "Available for new opportunities" badge in the home hero
  openToWork: true,
  about: {
    en: [
      `Full Stack Developer with more than 4 years of experience building web applications and business
software, mainly for the insurance sector. On the backend I work with Java / Spring Boot and Python / Django to build REST APIs on top of
relational databases (PostgreSQL, Oracle PL/SQL, MySQL). On the frontend I build interfaces with React.js
and TypeScript.`,
      `I also take care of what happens around the code: containerization with Docker and Nginx, object
storage with MinIO, CI/CD and code quality (SonarQube), automated testing (Playwright, Cucumber), and
the deployment, maintenance and technical support of applications.`,
      `I have worked on document management and OCR projects, and I'm interested in applied AI: AI agents, local LLMs (Ollama) and automation with n8n.`,
    ],
    fr: [
      `Développeur Full Stack avec plus de 4 ans d'expérience dans la réalisation d'applications web et de
logiciels métier, principalement pour le secteur de l'assurance. Côté backend, je développe des API REST en Java / Spring Boot et Python / Django sur des
bases de données relationnelles (PostgreSQL, Oracle PL/SQL, MySQL). Côté frontend, je conçois des
interfaces avec React.js et TypeScript.`,
      `Je prends aussi en charge tout ce qui entoure le code : conteneurisation avec Docker et Nginx,
stockage objet avec MinIO, CI/CD et qualité du code (SonarQube), tests automatisés (Playwright, Cucumber),
ainsi que le déploiement, la maintenance et le support technique des applications.`,
      `J'ai travaillé sur des projets de gestion documentaire et d'OCR, et je m'intéresse à l'IA appliquée : agents IA, LLM locaux (Ollama) et automatisation avec n8n.`,
    ],
  },
};

// Social links
export const socialMediaUrl = {
  linkdein: "https://www.linkedin.com/in/oumertou-mohamed/",
  github: "https://github.com/MohamedOUMERTOU",
};

// Work experience (most recent first), consistent with the CV
export const workDetails = [
  {
    Position: { en: "Software Design & Development Engineer", fr: "Ingénieur Développement & Conception" },
    Company: "ORSYS",
    Location: "Rabat",
    Type: { en: "Full Time", fr: "Temps plein" },
    Duration: { en: "2023 - Present", fr: "2023 - Aujourd'hui" },
    Description: {
      en: [
        "Built responsive web interfaces with React.js, TypeScript and Angular, using reusable components (Ant Design, Radix UI, Tailwind CSS).",
        "Developed Angular features: components, services, routing, reactive forms and API calls.",
        "Managed global state with Context API, implemented internationalization (i18n) for 2 languages, and integrated REST APIs with centralized error handling and loading states.",
        "Developed backend services and REST APIs with Java / Spring Boot for an insurance management ERP, and with Python / Django for business applications: modular architecture, Spring Data JPA / Hibernate, validation, exception handling and standardized HTTP responses.",
        "Designed and administered Oracle, PostgreSQL and MySQL databases; wrote PL/SQL procedures, functions, triggers and packages; managed schemas, users, roles and access rights; wrote creation and migration scripts integrated into Spring Boot applications.",
        "Automated tests with Cucumber and Playwright; code quality analysis with SonarQube.",
        "Built a local OCR pipeline with AI vision models (Ollama — Qwen2.5-VL, Llama 3.2 Vision).",
      ],
      fr: [
        "Conception d'interfaces web responsives avec React.js, TypeScript et Angular, à base de composants réutilisables (Ant Design, Radix UI, Tailwind CSS).",
        "Développement de fonctionnalités Angular : composants, services, routing, formulaires réactifs et appels API.",
        "Gestion de l'état global avec Context API, internationalisation (i18n) pour 2 langues et intégration d'API REST avec gestion centralisée des erreurs et des états de chargement.",
        "Développement de services backend et d'API REST en Java / Spring Boot pour un ERP de gestion des assurances, et en Python / Django pour des applications métier : architecture modulaire, Spring Data JPA / Hibernate, validation, gestion des exceptions et réponses HTTP standardisées.",
        "Conception et administration de bases Oracle, PostgreSQL et MySQL ; procédures, fonctions, triggers et packages PL/SQL ; gestion des schémas, utilisateurs, rôles et droits d'accès ; scripts de création et de migration intégrés aux applications Spring Boot.",
        "Tests automatisés avec Cucumber et Playwright ; analyse de qualité du code avec SonarQube.",
        "Pipeline OCR local avec des modèles vision IA (Ollama — Qwen2.5-VL, Llama 3.2 Vision).",
      ],
    },
  },
  {
    Position: { en: "Software Development Engineer", fr: "Ingénieur Développement" },
    Company: "Monark IT",
    Location: "Marrakech",
    Type: { en: "Full Time", fr: "Temps plein" },
    Duration: "2022 - 2023",
    Description: {
      en: [
        "Developed a Python/Django application integrating intelligent chatbots with Rasa (NLU/NLP) for intent detection and entity extraction.",
        "Designed dynamic conversational flows with advanced dialogue management and custom actions.",
        "Implemented and integrated NLU/NLP components to improve the understanding of user requests.",
      ],
      fr: [
        "Développement d'une application Python/Django intégrant des chatbots intelligents avec Rasa (NLU/NLP) pour la détection des intentions et l'extraction d'entités.",
        "Conception de flux conversationnels dynamiques avec gestion avancée des dialogues et intégration d'actions personnalisées.",
        "Implémentation et intégration de composants NLU/NLP pour améliorer la compréhension des demandes utilisateurs.",
      ],
    },
  },
];

// Education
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

// Skills, grouped by area
export const techStackDetails = [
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
    category: "Backend",
    items: [
      { name: "Java", img: icon("java") },
      { name: "Spring Boot", img: icon("spring") },
      { name: "Python", img: icon("python") },
      { name: "Django", img: icon("django", "plain") },
      { name: "FastAPI", img: icon("fastapi") },
      { name: "Node.js", img: icon("nodejs") },
      { name: "Keycloak", img: null }, // no devicon: shown as a lettered tile
    ],
  },
  {
    category: { en: "Databases", fr: "Bases de données" },
    items: [
      { name: "Oracle", img: icon("oracle") },
      { name: "PostgreSQL", img: icon("postgresql") },
      { name: "MySQL", img: icon("mysql") },
      { name: "Flyway", img: icon("flyway") },
    ],
  },
  {
    category: { en: "DevOps & Deployment", fr: "DevOps & Déploiement" },
    items: [
      { name: "Docker", img: icon("docker") },
      { name: "Nginx", img: icon("nginx") },
      { name: "GitHub Actions", img: icon("githubactions") },
      { name: "MinIO", img: null }, // no devicon
    ],
  },
  {
    category: { en: "Tools & Technologies", fr: "Outils & Technologies" },
    items: [
      { name: "Git", img: icon("git") },
      { name: "GitHub", img: icon("github") },
      { name: "GitLab", img: icon("gitlab") },
      { name: "Jira", img: icon("jira") },
      { name: "SonarQube", img: icon("sonarqube") },
      { name: "Playwright", img: icon("playwright") },
      { name: "Cucumber", img: icon("cucumber", "plain") },
      { name: "Testcontainers", img: null }, // no devicon
      { name: "Ollama", img: icon("ollama") },
      { name: "n8n", img: icon("n8n") },
    ],
  },
];

// Projects
// Optional fields: context, features, contribution, previewLink, githubLink.
// Images are labelled "Illustration" on the cards, unless `screenshot: true` marks a real screenshot.
const personalProject = { en: "Personal project", fr: "Projet personnel" };

export const projectDetails = [
  {
    title: { en: "GED Archives", fr: "GED Archives" },
    context: personalProject,
    image: archivesImage,
    description: {
      en: "Paper and digital archive management for multiple companies.",
      fr: "Gestion des archives papier et numériques pour plusieurs sociétés.",
    },
    features: {
      en: [
        "Classification plan and retention schedules",
        "Disposal workflow with four-eyes approval, and legal holds",
        "OCR search in French, Arabic and English (Tesseract)",
        "Hash-chained audit log",
        "Nightly backups",
      ],
      fr: [
        "Plan de classement et calendriers de conservation",
        "Circuit d'élimination avec double validation (quatre yeux) et gels juridiques",
        "Recherche OCR en français, arabe et anglais (Tesseract)",
        "Journal d'audit chaîné par hachage",
        "Sauvegardes nocturnes",
      ],
    },
    contribution: {
      en: "Designed and built the whole application: Spring Boot backend, React frontend and Docker setup.",
      fr: "Conception et développement de toute l'application : backend Spring Boot, frontend React et mise en place Docker.",
    },
    techstack: "Java 25, Spring Boot, PostgreSQL, Flyway, React 19, TypeScript, MinIO, Docker, JWT",
    githubLink: "https://github.com/MohamedOUMERTOU/ARCHIVEMANAGING",
  },
  {
    title: { en: "Math Academy", fr: "Math Academy" },
    context: personalProject,
    image: mathAcademyImage,
    screenshot: true,
    description: {
      en: "Learning platform for a private math school following the Moroccan curriculum.",
      fr: "Plateforme d'apprentissage pour une école privée de mathématiques, conforme au programme marocain.",
    },
    features: {
      en: [
        "Programmes and lessons with KaTeX formulas",
        "Auto-graded quizzes, exercises and mock exams",
        "Teacher approval workflow",
        "Admin, Teacher and Student roles",
        "French, English and Arabic (RTL) interface",
      ],
      fr: [
        "Programmes et leçons avec formules KaTeX",
        "Quiz, exercices et examens blancs corrigés automatiquement",
        "Circuit de validation par les enseignants",
        "Rôles Administrateur, Enseignant et Élève",
        "Interface en français, anglais et arabe (RTL)",
      ],
    },
    contribution: {
      en: "Designed and built the whole platform: Spring Boot backend, React frontend, Keycloak security and Playwright tests.",
      fr: "Conception et développement de toute la plateforme : backend Spring Boot, frontend React, sécurité Keycloak et tests Playwright.",
    },
    techstack: "Java 21, Spring Boot 3.5, Spring Security, PostgreSQL, Keycloak, React 19, TypeScript, Docker, Playwright",
    githubLink: "https://github.com/MohamedOUMERTOU/math-academy",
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
        "Modular backend architecture with Spring Data JPA / Hibernate",
        "Validation, exception handling and standardized HTTP responses",
        "Oracle database with PL/SQL",
      ],
      fr: [
        "Architecture backend modulaire avec Spring Data JPA / Hibernate",
        "Validation, gestion des exceptions et réponses HTTP standardisées",
        "Base de données Oracle avec PL/SQL",
      ],
    },
    contribution: {
      en: "Developed backend services and REST APIs with Java / Spring Boot.",
      fr: "Développement de services backend et d'API REST en Java / Spring Boot.",
    },
    techstack: "Java, Spring Boot, Spring Data JPA, Hibernate, Oracle, PL/SQL",
  },
  {
    title: { en: "Local AI OCR Pipeline", fr: "Pipeline OCR IA local" },
    context: "ORSYS",
    image: ocrImage,
    description: {
      en: "Local document extraction pipeline built on AI vision models.",
      fr: "Pipeline local d'extraction de documents basé sur des modèles de vision IA.",
    },
    features: {
      en: [
        "Automatically extracts structured JSON data from insurance documents",
        "Vision models served locally with Ollama: no data sent to the cloud",
      ],
      fr: [
        "Extraction automatique de données structurées (JSON) depuis des documents d'assurance",
        "Modèles vision servis en local avec Ollama : aucune donnée envoyée dans le cloud",
      ],
    },
    contribution: {
      en: "Designed and built the OCR pipeline.",
      fr: "Conception et réalisation du pipeline OCR.",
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

// Contact details
export const contactDetails = {
  email: "med.oumertou@gmail.com",
  phone: "+212 6 38 54 85 81",
  // Optional: create a free form at https://formspree.io and paste its endpoint here
  // (e.g. "https://formspree.io/f/xxxxxxx") to receive messages directly.
  // When empty, the form opens the visitor's email client instead.
  formEndpoint: "",
};
