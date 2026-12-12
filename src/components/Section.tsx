import type { ReactNode } from 'react';
import { Icon, type IconName } from './Icon';

const sectionIcons: Record<string, IconName> = {
  expertise: 'layers',
  value: 'target',
  experience: 'briefcase',
  technologies: 'tools',
};

interface SectionProps {
  id: string;
  index: string;
  label: string;
  title: string;
  intro?: string;
  children: ReactNode;
}

export function Section({ id, index, label, title, intro, children }: SectionProps) {
  return (
    <section id={id} className="section shell" aria-labelledby={`${id}-heading`}>
      <div className="section-heading">
        <div className="eyebrow section-label">
          <span>{index}</span>
          <Icon name={sectionIcons[id] ?? 'layers'} />
          {label}
        </div>
        <h2 id={`${id}-heading`}>{title}</h2>
        {intro && <p>{intro}</p>}
      </div>
      {children}
    </section>
  );
}
