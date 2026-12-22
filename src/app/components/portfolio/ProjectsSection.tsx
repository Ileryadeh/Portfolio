import { projects, caseStudies, MONO, DISPLAY, BODY } from '../../../constants';
import type { CaseStudy } from '../../../types';
import { Flower } from './Flower';

function CaseStudyCard({ study }: { study: CaseStudy }) {
  const fields = [
    { label: 'My role', text: study.role },
    { label: 'The challenge', text: study.challenge },
    { label: 'What I did', text: study.whatIDid },
    { label: 'The outcome', text: study.outcome },
  ];

  return (
    <article className="relative rounded-3xl overflow-hidden border border-border" style={{ background: '#f7f3ec' }}>
      <div className="absolute top-0 left-0 right-0 flex justify-around overflow-hidden pointer-events-none">
        {[...Array(14)].map((_, i) => (
          <svg key={i} width="22" height="18" viewBox="0 0 22 18" style={{ marginTop: '-9px', opacity: i % 3 === 0 ? 0.55 : 0.35 }}>
            <path d="M11 18 Q5 10 8 0 Q10 7 11 10 Q12 7 14 0 Q17 10 11 18Z" fill="#4a6741" />
          </svg>
        ))}
      </div>

      <div className="px-6 md:px-10 pt-12 pb-8">
        <div className="flex items-center gap-2.5 mb-2">
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#4a6741', flexShrink: 0 }} />
          <span className="text-xs tracking-widest uppercase" style={{ fontFamily: MONO, color: '#8aaa7c' }}>Case study</span>
        </div>
        <h3 className="text-2xl md:text-3xl text-foreground mb-6" style={{ fontFamily: DISPLAY, lineHeight: 1.25 }}>
          {study.title}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {fields.map(({ label, text }) => (
            <div key={label} className="rounded-xl px-4 py-3.5" style={{ background: '#efe9d8', borderLeft: '3px solid #4a6741' }}>
              <p className="text-xs tracking-widest uppercase mb-1.5" style={{ fontFamily: MONO, color: '#8aaa7c' }}>{label}</p>
              <p className="text-sm leading-relaxed" style={{ fontFamily: BODY, color: '#6b6245' }}>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </article>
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
