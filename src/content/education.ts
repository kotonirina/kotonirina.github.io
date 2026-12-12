import { l, type Localized } from './types';

export interface EducationItem {
  id: string;
  title: Localized;
  detail: Localized;
}

export const education: readonly EducationItem[] = [
  {
    id: 'master',
    title: l(
      'Master’s degree in Computer Science / Software Engineering',
      'Master en informatique / Ingénierie logicielle',
    ),
    detail: l(
      'Athénée Saint Joseph, Madagascar · 2011 - 2016',
      'Athénée Saint Joseph, Madagascar · 2011 - 2016',
    ),
  },
  { id: 'togaf', title: l('TOGAF 9 Foundation', 'TOGAF 9 Foundation'), detail: l('2022', '2022') },
  {
    id: 'govtech',
    title: l('World Bank GovTech Fundamentals', 'World Bank GovTech Fundamentals'),
    detail: l('Training', 'Formation'),
  },
];
