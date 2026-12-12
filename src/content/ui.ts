import { l } from './types';

/** Interface strings. Every visible label lives here, in both languages. */
export const ui = {
  navLabel: l('Main navigation', 'Navigation principale'),
  skip: l('Skip to content', 'Aller au contenu'),
  menu: l('Menu', 'Menu'),
  theme: l('Switch color theme', 'Changer de thème'),

  hello: l('Hi, I’m ', 'Bonjour, je suis '),
  contact: l('Discuss a project', 'Discutons de votre projet'),
  work: l('Explore my experience', 'Découvrir mon parcours'),
  industries: l('EXPERIENCE IN', 'EXPÉRIENCE DANS'),
  sectors: [
    l('Banking', 'Banque'),
    l('Telecom', 'Télécoms'),
    l('Digital services', 'Services numériques'),
    l('Data products', 'Produits data'),
    l('Startups', 'Startups'),
  ],

  lifecycle: l('How I work', 'Ma façon de travailler'),
  lifecycleLabel: l('Software lifecycle', 'Cycle de vie logiciel'),
  tagline: l('Software Engineering', 'Ingénierie logicielle'),
  lifecycleNote: l(
    'An iterative approach, driven by business needs.',
    'Une démarche itérative, guidée par les besoins métier.',
  ),
  legendEngineering: l('Engineering', 'Ingénierie'),
  legendDelivery: l('Quality & delivery', 'Qualité & livraison'),

  alsoUsed: l('Also used', 'Également utilisé'),

  services: l('Areas of expertise', 'Mes domaines d’expertise'),
  servicesIntro: l(
    'Where I can help, from the first sketch to long-term maintenance.',
    'Là où je peux intervenir, de la première esquisse à la maintenance.',
  ),

  valueTitle: l('What you can count on', 'Ce que vous pouvez attendre de moi'),

  career: l('Selected experience', 'Expériences sélectionnées'),
  careerIntro: l(
    'Selected projects and my role in delivering them.',
    'Une sélection de projets et de réalisations.',
  ),
  present: l('Present', 'Aujourd’hui'),
  currentAssignment: l('Current assignment', 'Mission actuelle'),
  otherTitle: l('Beyond these sectors', 'Au-delà de ces secteurs'),
  otherBody: l(
    'The approach carries over to any field that needs software built or improved.',
    'La démarche s’applique à tout domaine qui a besoin de logiciel, neuf ou à améliorer.',
  ),

  stack: l('Technical toolkit', 'Environnement technique'),
  stackIntro: l(
    'A selection of technologies and tools I have worked with.',
    'Une sélection des technologies et outils que j’ai utilisés.',
  ),
  learningLabel: l('CURRENTLY LEARNING', 'EN FORMATION'),
  learning: l('Exploring AI in software engineering', 'Explorer l’IA en ingénierie logicielle'),
  learningBody: l(
    'I use AI coding assistants for development, documentation and review, with human verification. I am currently studying LLM applications, RAG, agent workflows and MCP through hands-on exercises.',
    'J’utilise des assistants IA pour le développement, la documentation et la revue, avec vérification humaine. Je me forme actuellement aux applications LLM, au RAG, aux agents et à MCP par la pratique.',
  ),
  education: l('Education & certifications', 'Formation et certifications'),

  connect: l('Let’s talk about what you’re building.', 'Parlons de ce que vous construisez.'),
  contactBody: l(
    'Starting a project, evolving an application or strengthening your team?',
    'Un projet à lancer, une application à faire évoluer ou une équipe à renforcer ?',
  ),
  showPhone: l('Show phone number', 'Afficher le numéro de téléphone'),
  copy: l('Copy email', 'Copier l’email'),
  copied: l('Copied', 'Copié'),
  copyFailed: l('Copy unavailable. Select the address.', 'Copie indisponible. Sélectionnez l’adresse.'),

  footerSource: l('Source / GitHub', 'Code source / GitHub'),
  footerTop: l('Back to top', 'Retour en haut'),
  scrollDown: l('Next section', 'Section suivante'),
  scrollUp: l('Previous section', 'Section précédente'),
};
