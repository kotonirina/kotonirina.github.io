export type Locale = 'en' | 'fr';
export type Localized = Readonly<Record<Locale, string>>;
export const l = (en: string, fr: string): Localized => ({ en, fr });
export interface Service {
  id: string;
  title: Localized;
  description: Localized;
}
export interface Project {
  title: Localized;
  contribution: Localized;
  value: Localized;
}
export interface Experience {
  id: string;
  company: string;
  startYear: number;
  endYear: number | null;
  role: Localized;
  projects: readonly Project[];
}
export interface Skill {
  name: string;
  brand?: string;
  /** Core skills are shown with a logo; the others are listed as plain text. */
  core?: boolean;
}
export interface SkillGroup {
  id: string;
  icon: string;
  title: Localized;
  skills: readonly Skill[];
}
