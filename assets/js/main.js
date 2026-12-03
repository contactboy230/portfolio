const translations = {
  en: {
    navAbout:"About",navServices:"Services",navWork:"Work",navContact:"Contact",navLetsTalk:"Let's talk",
    availability:"AVAILABLE FOR SELECT FREELANCE PROJECTS",heroTitle:"I build useful digital products <em>that work.</em>",
    heroIntro:"Full-stack web developer focused on business applications, e-commerce platforms and custom integrations.",
    viewWork:"Explore my work",contactMe:"Contact me",basedIn:"Based in Madagascar · Working remotely",portraitCaption:"Mickael Andry · Web Developer",
    aboutLabel:"ABOUT",aboutNote:"A practical, product-minded developer",aboutTitle:"Turning business needs into <em>reliable web solutions.</em>",
    aboutText:"I am a web developer experienced in building and improving web applications, custom CMS features and e-commerce solutions. I work across backend and frontend development, with a focus on maintainable code and practical outcomes.",
    aboutText2:"My background includes React and Symfony application development, WordPress plugin and feature development, and PrestaShop customization. I enjoy understanding the real problem before choosing the right technical solution.",
    statBackend:"Backend development",statFrontend:"Frontend interfaces",statCms:"Custom platforms",statIntegration:"Integrations",
    servicesLabel:"SERVICES",servicesNote:"How I can help",servicesTitle:"From first feature to <em>long-term support.</em>",
    service1Title:"Backend development",service1Text:"Symfony, PHP, business logic, REST APIs, database design and application maintenance.",
    service2Title:"Frontend development",service2Text:"React interfaces, reusable components, responsive layouts and API integration.",
    service3Title:"WordPress & PrestaShop",service3Text:"Custom plugins and modules, feature development, troubleshooting and improvements.",
    service4Title:"Integrations & modernization",service4Text:"Third-party APIs, workflow integrations and modernization of existing applications.",
    workLabel:"SELECTED EXPERIENCE",workNote:"Selected work themes",workTitle:"A few areas where I <em>make an impact.</em>",
    project1Type:"BUSINESS APPLICATION · EXPERIENCE",project1Title:"Business management platform",project1Text:"Contributed to the modernization of a legacy business tool, moving from WinDev to a React and Symfony stack. Add only the modules and responsibilities you personally delivered.",
    project2Type:"CMS DEVELOPMENT · EXPERIENCE",project2Title:"Custom WordPress features",project2Text:"Plugin development and tailored functionality for a WordPress project. Replace this summary with a public-safe description of your exact contribution.",
    project3Type:"E-COMMERCE · PERSONALIZED MODULES",project3Title:"E-commerce & cloud integration",project3Text:"PrestaShop customization and a Google Drive export-module concept. Clarify whether this was delivered to a client or developed as a personal project.",
    projectDisclaimer:"Project descriptions are intentionally editable placeholders. Confirm dates, client permissions, exact responsibilities and outcomes before publishing.",
    skillsLabel:"TOOLKIT",skillsNote:"Technologies I work with",contactLabel:"CONTACT",contactTitle:"Have a project in mind? <em>Let's make it work.</em>",
    contactText:"Tell me what you are building, improving or fixing. I would be happy to discuss the next steps.",backTop:"Back to top ↑"
  },
  fr: {
    navAbout:"À propos",navServices:"Services",navWork:"Projets",navContact:"Contact",navLetsTalk:"Me contacter",
    availability:"DISPONIBLE POUR DE NOUVELLES MISSIONS",heroTitle:"Je crée des solutions numériques <em>qui fonctionnent.</em>",
    heroIntro:"Développeur web full-stack spécialisé dans les applications métier, le e-commerce et les intégrations sur mesure.",
    viewWork:"Voir mes projets",contactMe:"Me contacter",basedIn:"Basé à Madagascar · Travail à distance",portraitCaption:"Mickael Andry · Développeur web",
    aboutLabel:"À PROPOS",aboutNote:"Un développeur pragmatique, orienté produit",aboutTitle:"Transformer les besoins métier en <em>solutions web fiables.</em>",
    aboutText:"Je suis développeur web et j'interviens dans la création et l'amélioration d'applications web, de fonctionnalités CMS sur mesure et de solutions e-commerce. Je travaille aussi bien sur le backend que sur le frontend, avec une attention particulière à la maintenabilité et aux résultats concrets.",
    aboutText2:"Mon parcours comprend le développement d'applications avec React et Symfony, la création de plugins et fonctionnalités WordPress ainsi que la personnalisation de PrestaShop. Je cherche à comprendre le besoin avant de choisir la solution technique.",
    statBackend:"Développement backend",statFrontend:"Interfaces frontend",statCms:"Plateformes sur mesure",statIntegration:"Intégrations",
    servicesLabel:"SERVICES",servicesNote:"Comment je peux aider",servicesTitle:"De la première fonctionnalité au <em>suivi à long terme.</em>",
    service1Title:"Développement backend",service1Text:"Symfony, PHP, logique métier, API REST, conception de bases de données et maintenance applicative.",
    service2Title:"Développement frontend",service2Text:"Interfaces React, composants réutilisables, mises en page adaptatives et intégration d'API.",
    service3Title:"WordPress & PrestaShop",service3Text:"Plugins et modules personnalisés, développement de fonctionnalités, dépannage et améliorations.",
    service4Title:"Intégrations & modernisation",service4Text:"API tierces, intégrations de flux de travail et modernisation d'applications existantes.",
    workLabel:"EXPÉRIENCES SÉLECTIONNÉES",workNote:"Domaines de réalisation",workTitle:"Quelques domaines où je <em>crée de la valeur.</em>",
    project1Type:"APPLICATION MÉTIER · EXPÉRIENCE",project1Title:"Plateforme de gestion métier",project1Text:"Participation à la modernisation d'un outil métier existant, avec une migration de WinDev vers une architecture React et Symfony. Décris uniquement les modules et responsabilités que tu as personnellement réalisés.",
    project2Type:"DÉVELOPPEMENT CMS · EXPÉRIENCE",project2Title:"Fonctionnalités WordPress sur mesure",project2Text:"Développement de plugins et de fonctionnalités spécifiques pour un projet WordPress. Remplace ce texte par une description partageable de ta contribution exacte.",
    project3Type:"E-COMMERCE · MODULES PERSONNALISÉS",project3Title:"E-commerce & intégration cloud",project3Text:"Personnalisation PrestaShop et concept de module d'export vers Google Drive. Précise s'il s'agissait d'une livraison client ou d'un projet personnel.",
    projectDisclaimer:"Les descriptions de projets sont des textes provisoires modifiables. Vérifie les dates, autorisations client, responsabilités exactes et résultats avant publication.",
    skillsLabel:"COMPÉTENCES",skillsNote:"Technologies utilisées",contactLabel:"CONTACT",contactTitle:"Un projet en tête ? <em>Construisons-le ensemble.</em>",
    contactText:"Présente-moi ce que tu souhaites créer, améliorer ou corriger. Je serai ravi d'échanger sur les prochaines étapes.",backTop:"Retour en haut ↑"
  }
};
let currentLanguage = "en";
const languageToggle = document.getElementById("languageToggle");
languageToggle.addEventListener("click", () => {
  currentLanguage = currentLanguage === "en" ? "fr" : "en";
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[currentLanguage][key]) element.innerHTML = translations[currentLanguage][key];
  });
  languageToggle.textContent = currentLanguage === "en" ? "FR" : "EN";
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
