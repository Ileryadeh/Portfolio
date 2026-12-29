import { nCompass, BODY, DISPLAY, MONO } from '../../../constants';
import { LeafCard, LeafField } from './LeafCard';

export function NCompassSection() {
  return (
    <section id="experience" className="py-28">
      <div className="max-w-4xl mx-auto px-6 md:px-8">
        <div className="text-center mb-12">
          <p className="text-xs tracking-widest uppercase text-accent mb-3" style={{ fontFamily: MONO }}>Where I Grow</p>
          <h2 className="text-4xl md:text-5xl text-foreground" style={{ fontFamily: DISPLAY }}>Experience</h2>
        </div>

        <LeafCard eyebrow="Internship">
          <h3 className="text-2xl md:text-3xl text-foreground mb-3" style={{ fontFamily: DISPLAY, lineHeight: 1.25 }}>
            <span className="whitespace-nowrap">{nCompass.name}</span>
            <span className="block sm:inline mt-1 sm:mt-0 text-muted-foreground" style={{ fontFamily: MONO, fontSize: '0.5em', letterSpacing: '0.04em', whiteSpace: 'nowrap' }}>
              <span className="hidden sm:inline"> | </span>{nCompass.dates}
            </span>
          </h3>

          <div className="flex flex-wrap gap-2 mb-4">
            {nCompass.roles.map((role) => (
              <span
                key={role}
                className="text-xs px-3 py-1 rounded-full"
                style={{ fontFamily: BODY, fontWeight: 600, background: '#4a6741', color: '#f7f3ec' }}
              >
                {role}
              </span>
            ))}
          </div>

          <p className="text-muted-foreground leading-relaxed mb-6" style={{ fontFamily: BODY }}>
            {nCompass.intro}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {nCompass.items.map(({ label, text }) => (
              <LeafField key={label} label={label}>
                <p className="text-sm leading-relaxed" style={{ fontFamily: BODY, color: '#6b6245' }}>{text}</p>
              </LeafField>
            ))}
          </div>
        </LeafCard>
      </div>
    </section>
  );
}
