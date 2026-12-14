import { l } from './types';
export const profile = {
  name: 'Kotonirina',
  role: l('Senior Full Stack Software Engineer', 'Ingénieur logiciel senior full stack'),
  email: 'contact@kotonirina.dev',
  phone: '+33 7 60 99 35 05',
  github: 'https://github.com/kotonirina',
  linkedin: 'https://www.linkedin.com/in/kotonirina/',
  site: 'https://kotonirina.dev',
  location: l('Paris area, France', 'Île-de-France, France'),
  contract: l('Freelance / Contract consulting', 'Freelance / Portage salarial'),
  workMode: l('On site, hybrid or remote', 'Sur site, hybride ou à distance'),
  languages: l('French · English', 'Français · English'),
  headline: l('From business need to working software.', 'Du besoin métier à un logiciel opérationnel.'),
  intro: l(
    'Senior software engineer with over 10 years of experience. I start from a concrete problem, clarify it with the people who live with it, then deliver a solution that is stable and actually used in production.',
    'Ingénieur logiciel senior avec plus de 10 ans d’expérience. Je pars d’un problème concret, je le clarifie avec les équipes concernées, puis je livre une solution stable, réellement utilisée en production.',
  ),
} as const;
