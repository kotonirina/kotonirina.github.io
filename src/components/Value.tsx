import { sectionLabel, ui, value, type Locale } from '../content';
import { Section } from './Section';
import { Icon } from './Icon';

export function Value({ lang }: { lang: Locale }) {
  return (
    <Section id="value" index="03" label={sectionLabel.value[lang]} title={ui.valueTitle[lang]}>
      <div className="value-grid">
        {value.map((item, index) => (
          <article className="value-item" key={item.icon}>
            <span className="value-symbol" aria-hidden="true">
              <Icon name={item.icon} />
              <span className="value-number">0{index + 1}</span>
            </span>
            <div>
              <h3>{item.title[lang]}</h3>
              <p>{item.body[lang]}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
