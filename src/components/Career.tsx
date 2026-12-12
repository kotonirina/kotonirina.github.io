import { sectionLabel, experiences, ui, type Locale } from '../content';
import { Section } from './Section';
import { Icon } from './Icon';

export function Career({ lang }: { lang: Locale }) {
  const ordered = [...experiences].sort((a, b) => b.startYear - a.startYear);
  return (
    <Section
      id="experience"
      index="02"
      label={sectionLabel.experience[lang]}
      title={ui.career[lang]}
      intro={ui.careerIntro[lang]}
    >
      <div className="timeline">
        {ordered.map((experience) => {
          const current = experience.endYear === null;
          return (
            <article className="experience" key={experience.id}>
              <div className="experience-date">
                <span className={`time-dot${current ? ' current' : ''}`} aria-hidden="true" />
                <span>
                  <time dateTime={String(experience.startYear)}>{experience.startYear}</time> -{' '}
                  {current ? (
                    ui.present[lang]
                  ) : (
                    <time dateTime={String(experience.endYear)}>{experience.endYear}</time>
                  )}
                </span>
                {current && <span className="current-label">{ui.currentAssignment[lang]}</span>}
              </div>
              <div className="experience-body">
                <h3>{experience.role[lang]}</h3>
                <span className="company">{experience.company}</span>
                {experience.projects.map((project) => (
                  <div className="career-project" key={project.title.en}>
                    <h4 className="project-heading">
                      <Icon name="layers" width={17} height={17} />
                      {project.title[lang]}
                    </h4>
                    <p>{project.contribution[lang]}</p>
                    <p className="project-value">
                      <Icon name="check" width={15} height={15} /> {project.value[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </div>
      <div className="other-work">
        <strong>{ui.otherTitle[lang]}</strong>
        <p>{ui.otherBody[lang]}</p>
      </div>
    </Section>
  );
}
