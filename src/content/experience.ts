import { l, type Experience } from './types';
export const experiences: readonly Experience[] = [
  {
    id: 'bnp',
    company: 'BNP Paribas',
    startYear: 2025,
    endYear: null,
    role: l(
      'Senior Full Stack Software Engineer / Consultant',
      'Ingénieur logiciel senior full stack / Consultant',
    ),
    projects: [
      {
        title: l('IT governance platform', 'Plateforme de gouvernance IT'),
        contribution: l(
          'I develop features for governance assessments, validation and reporting. I work with business and delivery teams on application performance, security and upgrades.',
          'Je développe les fonctionnalités de suivi des évaluations, de validation et de pilotage. Je collabore avec les équipes métier et techniques sur les performances, la sécurité et les montées de version.',
        ),
        value: l(
          'Simpler governance workflows and more reliable application releases.',
          'Simplifier le suivi de la gouvernance et fiabiliser les livraisons.',
        ),
      },
    ],
  },
  {
    id: 'automation',
    company: 'Carpe Vinum',
    startYear: 2023,
    endYear: 2024,
    role: l('Software Engineer / Data Automation', 'Ingénieur logiciel / Automatisation de données'),
    projects: [
      {
        title: l('Wine data extraction and processing', 'Extraction et traitement de données viticoles'),
        contribution: l(
          'I independently designed and developed the entire data extraction and processing workflow, from collection to transformation.',
          'J’ai conçu et développé en autonomie l’ensemble de la chaîne de collecte, d’extraction et de traitement des données.',
        ),
        value: l(
          'Automated data collection and reusable datasets, reducing manual work.',
          'Automatiser la collecte et fournir des données exploitables en limitant les opérations manuelles.',
        ),
      },
    ],
  },
  {
    id: 'mcb',
    company: 'Mauritius Commercial Bank (MCB)',
    startYear: 2021,
    endYear: 2022,
    role: l('Software Engineer / Consultant', 'Ingénieur logiciel / Consultant'),
    projects: [
      {
        title: l('Digital banking & customer onboarding', 'Banque digitale et entrée en relation client'),
        contribution: l(
          'I worked on the integration of banking services for customer onboarding and identity verification. I collaborated on workflow automation and integration testing.',
          'J’ai participé à l’intégration des services bancaires pour l’entrée en relation client et la vérification d’identité. J’ai collaboré à l’automatisation des processus et aux tests d’intégration.',
        ),
        value: l(
          'Smoother customer journeys and traceable processing.',
          'Fluidifier les parcours clients et renforcer la traçabilité des traitements.',
        ),
      },
    ],
  },
  {
    id: 'dgu',
    company: 'Digital Governance Unit / World Bank',
    startYear: 2016,
    endYear: 2020,
    role: l('Full Stack Software Engineer', 'Ingénieur logiciel full stack'),
    projects: [
      {
        title: l('Digital public services', 'Services publics numériques'),
        contribution: l(
          'I helped design and develop citizen-facing platforms and administrative applications. I worked on system integration, reusable components and application maintenance.',
          'J’ai participé à la conception et développé des services pour les plateformes citoyennes et les applications administratives. J’ai travaillé sur l’interopérabilité, les composants réutilisables et la maintenance.',
        ),
        value: l(
          'More accessible digital services and interoperable public systems.',
          'Faciliter l’accès aux services numériques et les échanges entre systèmes institutionnels.',
        ),
      },
    ],
  },
];
