import { BotanicalCorner } from './BotanicalCorner';
import { BODY, DISPLAY, MONO } from '../../../constants';

export function QuoteSection() {
  return (
    <section id="quote" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <BotanicalCorner className="absolute top-0 left-0" />
      <div className="absolute top-0 right-0" style={{ transform: 'scaleX(-1)' }}>
        <BotanicalCorner />
      </div>
      <div className="absolute bottom-0 left-0" style={{ transform: 'scaleY(-1)' }}>
        <BotanicalCorner />
      </div>
      <div className="absolute bottom-0 right-0" style={{ transform: 'scale(-1,-1)' }}>
        <BotanicalCorner />
      </div>

      {/* Faint leaves stay at the far edges (large screens only) so they never sit behind the text */}
      {[[5, 22], [93, 14], [4, 78], [94, 70], [7, 50], [91, 42]].map(([x, y], i) => (
        <svg
          key={i}
          className="absolute pointer-events-none hidden lg:block"
          style={{ left: `${x}%`, top: `${y}%`, opacity: 0.07, transform: `rotate(${i * 37}deg)` }}
          width="28"
          height="28"
          viewBox="0 0 28 28"
        >
          <path d="M14 2 Q22 10 18 22 Q10 18 14 2Z" fill="#4a6741" />
        </svg>
      ))}

      <div className="text-center max-w-5xl mx-auto px-6 md:px-8 py-16 relative z-10">
        <div className="flex items-center gap-5 justify-center mb-10 md:mb-12">
          <div className="h-px w-16 bg-primary opacity-30" />
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M11 2 Q15 7 13 12 Q11 17 8 15 Q5 13 8 8 Q10 4 11 2Z" fill="#4a6741" opacity="0.6" />
            <path d="M11 6 Q16 8 16 13 Q16 18 11 18" fill="#6b9a5e" opacity="0.5" />
          </svg>
          <div className="h-px w-16 bg-primary opacity-30" />
        </div>

        <div className="relative">
          {/* Soft clearing in the page colour: floating butterflies pass behind it instead of over the words */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-[48px]"
            style={{ background: '#f7f3ec', boxShadow: '0 0 40px 32px #f7f3ec' }}
          />

          <div className="relative flex flex-col items-center">
            {/* Two lines on desktop, breaking after "with a"; wraps naturally on smaller screens */}
            <h1 className="text-4xl md:text-[3.25rem] text-foreground" style={{ fontFamily: DISPLAY, lineHeight: 1.2 }}>
              <span className="lg:block lg:whitespace-nowrap">Project Manager with a</span>{' '}
              <span className="lg:block lg:whitespace-nowrap">software development background.</span>
            </h1>

            <p
              className="mt-6 text-base md:text-lg text-muted-foreground max-w-[625px]"
              style={{ fontFamily: BODY, lineHeight: 1.6, textWrap: 'balance' }}
            >
              I keep your developers on track, your costs visible, and your project moving, backed by hands-on experience in UI/UX design, programming and AI.
            </p>

            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="mt-8 inline-flex items-center gap-2 transition-all duration-300 hover:opacity-90 active:scale-95"
              style={{
                padding: '12px 28px',
                background: '#c4725a',
                border: 'none',
                borderRadius: '9999px',
                fontFamily: BODY,
                fontSize: '15px',
                fontWeight: 600,
                color: '#f7f3ec',
                letterSpacing: '0.01em',
              }}
            >
              Message me about your project
            </button>

            <blockquote className="mt-12">
              <p className="text-sm md:text-base text-muted-foreground mb-1.5" style={{ fontFamily: DISPLAY, fontStyle: 'italic', lineHeight: 1.4 }}>
                "If it's beyond your calculations, let the wind decide."
              </p>
              <footer className="tracking-widest uppercase text-muted-foreground" style={{ fontFamily: MONO, fontSize: 10 }}>
                — On uncertainty &amp; growth
              </footer>
            </blockquote>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-2 text-muted-foreground opacity-50">
          <span className="text-xs tracking-wider uppercase" style={{ fontFamily: MONO }}>Scroll</span>
          <div className="w-px h-10" style={{ background: 'linear-gradient(to bottom, #6b6245, transparent)' }} />
        </div>
      </div>
    </section>
  );
}
