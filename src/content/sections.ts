import { l } from './types';

export const sectionLabel = {
  top: l('Home', 'Accueil'),
  expertise: l('Expertise', 'Expertise'),
  experience: l('Experience', 'Parcours'),
  value: l('Approach', 'Approche'),
  technologies: l('Technologies', 'Technologies'),
  contact: l('Contact', 'Contact'),
};

export const sectionIds = Object.keys(sectionLabel) as (keyof typeof sectionLabel)[];
