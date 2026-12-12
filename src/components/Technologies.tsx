import { sectionLabel, education, learning, skills, ui, type Locale, type Skill } from '../content';
import { Icon, type IconName } from './Icon';
import { Section } from './Section';
import { TechnologyIcon } from './TechnologyIcon';

const groupIcons: Readonly<Record<string, IconName>> = {
  build: 'build',
  discover: 'discover',
  data: 'data',
  network: 'network',
  deliver: 'deliver',
  verify: 'verify',
  workflow: 'workflow',
  tools: 'tools',
};

function SkillList({ items, icon, lang }: { items: readonly Skill[]; icon: IconName; lang: Locale }) {
  const core = items.filter((skill) => skill.core);
  const others = items.filter((skill) => !skill.core);
  return (
    <>
      <ul className="toolkit-list">
        {core.map((skill) => (
          <li key={skill.name}>
            <TechnologyIcon skill={skill} fallback={icon} />
            <span>{skill.name}</span>
          </li>
        ))}
      </ul>
      {others.length > 0 && (
        <p className="also-used">
          <span>{ui.alsoUsed[lang]}:</span> {others.map((skill) => skill.name).join(' · ')}
        </p>
      )}
    </>
  );
}

export function Technologies({ lang }: { lang: Locale }) {
  return (
    <Section
      id="technologies"
      index="04"
      label={sectionLabel.technologies[lang]}
      title={ui.stack[lang]}
      intro={ui.stackIntro[lang]}
    >
      <div className="skills-grid">
        {skills.map((group) => {
          const icon = groupIcons[group.icon] ?? 'tools';
          return (
            <article className="skill-group" key={group.id}>
              <div className="toolkit-heading">
                <Icon name={icon} />
                <h3>{group.title[lang]}</h3>
              </div>
              <SkillList items={group.skills} icon={icon} lang={lang} />
            </article>
          );
        })}
      </div>
      <article className="learning">
        <div className="eyebrow toolkit-heading">
          <Icon name="spark" />
          {ui.learningLabel[lang]}
        </div>
        <h3>{ui.learning[lang]}</h3>
        <p>{ui.learningBody[lang]}</p>
        <ul className="learning-topics">
          {learning.map((skill) => (
            <li key={skill.name}>{skill.name}</li>
          ))}
        </ul>
      </article>
      <div className="education">
        <h3 className="toolkit-heading">
          <Icon name="graduation" />
          {ui.education[lang]}
        </h3>
        {education.map((item) => (
          <div key={item.id}>
            <strong>{item.title[lang]}</strong>
            <p>{item.detail[lang]}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
