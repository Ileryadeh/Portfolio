import { highlights, BODY, DISPLAY, MONO } from '../../../constants';

const targetLabel: Record<string, string> = {
  experience: 'See N-Compass TV',
  projects: 'See projects',
};

export function HighlightsSection() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="highlights" className="py-20 md:py-24" style={{ background: '#efe9d8' }}>
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <div className="text-center mb-10">
          <p className="text-xs tracking-widest uppercase text-accent mb-3" style={{ fontFamily: MONO }}>At a Glance</p>
          <h2 className="text-3xl md:text-4xl text-foreground" style={{ fontFamily: DISPLAY }}>Highlights</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map(({ title, text, target }) => {
            const body = (
              <>
                <h3 className="text-lg text-foreground mb-2" style={{ fontFamily: DISPLAY, lineHeight: 1.3 }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ fontFamily: BODY, color: '#6b6245' }}>{text}</p>
                {target && (
                  <span className="mt-auto pt-3 text-xs tracking-wider uppercase text-primary" style={{ fontFamily: MONO }}>
                    {targetLabel[target]} →
                  </span>
                )}
              </>
            );
            const className = 'flex flex-col text-left h-full rounded-xl px-5 py-5 border border-border';
            const style = { background: '#f7f3ec', borderLeft: '3px solid #4a6741' };

            return target ? (
              <button
                key={title}
                onClick={() => scrollTo(target)}
                className={`${className} transition-all duration-200 hover:border-primary/40 hover:-translate-y-0.5`}
                style={style}
              >
                {body}
              </button>
            ) : (
              <div key={title} className={className} style={style}>
                {body}
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs tracking-wider text-muted-foreground mt-8" style={{ fontFamily: MONO }}>
          Bonus: I also edit videos.
        </p>
      </div>
    </section>
  );
}
