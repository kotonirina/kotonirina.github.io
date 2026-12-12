import catalog from './toolkit.json';
import type { Skill, SkillGroup } from './types';

export const skills: readonly SkillGroup[] = catalog.groups;
export const learning: readonly Skill[] = catalog.learning;
