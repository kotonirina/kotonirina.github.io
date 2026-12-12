import { l, type Localized } from './types';
import type { IconName } from '../components/Icon';

export interface ValueItem {
  icon: IconName;
  title: Localized;
  body: Localized;
}

export const value: readonly ValueItem[] = [
  {
    icon: 'verify',
    title: l('Quality and reliability', 'Qualité et fiabilité'),
    body: l(
      'I consider security, quality and reliability from the design stage.',
      'J’intègre les exigences de sécurité, de qualité et de fiabilité dès la conception.',
    ),
  },
  {
    icon: 'target',
    title: l('Technical judgment', 'Discernement technique'),
    body: l(
      'I favor technical decisions aligned with business needs, constraints and future evolution.',
      'Je privilégie les choix techniques adaptés aux besoins, aux contraintes et aux évolutions du projet.',
    ),
  },
  {
    icon: 'layers',
    title: l('Adaptability', 'Adaptabilité'),
    body: l(
      'I adapt to different technical, business and organizational environments.',
      'Je m’adapte aux différents environnements techniques, métiers et organisationnels.',
    ),
  },
  {
    icon: 'network',
    title: l('Ownership and teamwork', 'Autonomie et collaboration'),
    body: l(
      'Independent in execution, collaborative in decision-making and committed to project success.',
      'Autonome dans mes réalisations, collaboratif dans les décisions et engagé dans la réussite du projet.',
    ),
  },
];
