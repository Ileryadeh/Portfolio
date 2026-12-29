import { projects, caseStudies, MONO, DISPLAY, BODY } from '../../../constants';
import type { CaseStudy } from '../../../types';
import { Flower } from './Flower';
import { LeafCard, LeafField } from './LeafCard';

function CaseStudyCard({ study }: { study: CaseStudy }) {
  const textStyle = { fontFamily: BODY, color: '#6b6245' };

  return (
    <LeafCard eyebrow="Case study">
      <h3 className="text-2xl md:text-3xl text-foreground mb-6" style={{ fontFamily: DISPLAY, lineHeight: 1.25 }}>
        {study.title}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <LeafField label="My role">
          <p className="text-sm leading-relaxed" style={textStyle}>{study.role}</p>
        </LeafField>
        <LeafField label="The challenge">
          <p className="text-sm leading-relaxed" style={textStyle}>{study.challenge}</p>
        </LeafField>
        <LeafField label="What I did" className="md:col-span-2">
          <ul className="text-sm leading-relaxed list-disc pl-4 space-y-1" style={textStyle}>
            {study.whatIDid.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </LeafField>
        <LeafField label="The outcome" className="md:col-span-2">
          <p className="text-sm leading-relaxed" style={textStyle}>{study.outcome}</p>
        </LeafField>
      </div>
    </LeafCard>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="py-28" style={{ background: '#efe9d8' }}>
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <p className="text-xs tracking-widest uppercase text-accent mb-3" style={{ fontFamily: MONO }}>The Garden</p>
          <h2 className="text-4xl md:text-5xl text-foreground" style={{ fontFamily: DISPLAY }}>Projects in Bloom</h2>
          <p className="text-muted-foreground mt-3 max-w-lg mx-auto text-sm leading-relaxed">
            A project I manage today, and the apps I've built that ground me in how software gets made.
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-16 flex flex-col gap-6">
          {caseStudies.map((study) => (
            <CaseStudyCard key={study.title} study={study} />
          ))}
        </div>

        <p className="text-center text-xs tracking-widest uppercase text-muted-foreground mb-8" style={{ fontFamily: MONO }}>
          Developer projects
        </p>

        <div className="flex flex-wrap justify-center gap-4 md:gap-8 xl:gap-6 pb-10 mx-auto max-w-[640px] xl:max-w-none">
          {projects.map((project) => (
            <Flower key={project.name} project={project} />
          ))}
        </div>

        <div className="relative h-10 mt-2">
          <div className="absolute inset-x-0 top-0 h-1.5 rounded-full" style={{ background: 'linear-gradient(90deg, transparent, rgba(92,61,30,0.25), transparent)' }} />
          <div className="absolute inset-x-0 top-0 flex justify-around pointer-events-none">
            {[...Array(12)].map((_, i) => (
              <svg key={i} width="22" height="16" viewBox="0 0 22 16" style={{ marginTop: '-8px', opacity: 0.55 }}>
                <path d="M11 16 Q5 8 7 0 Q9 6 11 9 Q13 6 15 0 Q17 8 11 16Z" fill="#4a6741" />
              </svg>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
