import { l, type Service } from './types';
export const services: Service[] = [
  {
    id: 'build',
    title: l('Full Stack Engineering', 'Ingénierie full stack'),
    description: l(
      'Applications, APIs and interfaces that follow how the business actually works.',
      'Applications, API et interfaces alignées sur le fonctionnement réel du métier.',
    ),
  },
  {
    id: 'discover',
    title: l('Solution Design & Integration', 'Conception et intégration'),
    description: l(
      'Pragmatic solution design, architecture trade-offs and links between existing systems.',
      'Des solutions pragmatiques, des arbitrages d’architecture et des liaisons entre systèmes existants.',
    ),
  },
  {
    id: 'deliver',
    title: l('DevOps & Software Delivery', 'DevOps et livraison logicielle'),
    description: l(
      'Automated builds and deployments, so a release becomes routine rather than an event.',
      'Builds et déploiements automatisés : une mise en production devient routinière.',
    ),
  },
  {
    id: 'verify',
    title: l('Quality & Modernization', 'Qualité et modernisation'),
    description: l(
      'Performance, security and maintainability for applications already in service.',
      'Performance, sécurité et maintenabilité d’applications déjà en service.',
    ),
  },
];
