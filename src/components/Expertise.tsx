import { sectionLabel, services, ui, type Locale } from '../content';
import { Section } from './Section';
import { Icon, type IconName } from './Icon';
export function Expertise({ lang }: { lang: Locale }) {
  return (
    <Section
      id="expertise"
      index="01"
      label={sectionLabel.expertise[lang]}
      title={ui.services[lang]}
      intro={ui.servicesIntro[lang]}
    >
      <div className="services-grid">
        {services.map((service) => (
          <article className="service" key={service.id}>
            <span className="service-icon">
              <Icon name={service.id as IconName} />
            </span>
            <h3>{service.title[lang]}</h3>
            <p>{service.description[lang]}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
