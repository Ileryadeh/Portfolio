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

      {[[18, 35], [82, 12], [52, 88], [90, 72], [10, 68], [70, 20]].map(([x, y], i) => (
        <svg
          key={i}
          className="absolute pointer-events-none"
          style={{ left: `${x}%`, top: `${y}%`, opacity: 0.07, transform: `rotate(${i * 37}deg)` }}
          width="28"
          height="28"
          viewBox="0 0 28 28"
        >
          <path d="M14 2 Q22 10 18 22 Q10 18 14 2Z" fill="#4a6741" />
        </svg>
      ))}

      <div className="text-center max-w-3xl mx-auto px-8 relative z-10">
        <div className="flex items-center gap-5 justify-center mb-14">
          <div className="h-px w-16 bg-primary opacity-30" />
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M11 2 Q15 7 13 12 Q11 17 8 15 Q5 13 8 8 Q10 4 11 2Z" fill="#4a6741" opacity="0.6" />
            <path d="M11 6 Q16 8 16 13 Q16 18 11 18" fill="#6b9a5e" opacity="0.5" />
          </svg>
          <div className="h-px w-16 bg-primary opacity-30" />
        </div>

        <h1 className="text-4xl md:text-[3.5rem] text-foreground mb-6" style={{ fontFamily: DISPLAY, lineHeight: 1.2 }}>
          Project Manager with a software development background.
        </h1>

        <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto mb-10" style={{ fontFamily: BODY }}>
          I keep your developers on track, your costs visible, and your project moving.
        </p>

        <button
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="inline-flex items-center gap-2 transition-all duration-300 hover:opacity-90 active:scale-95"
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

        <blockquote className="mt-14">
          <p className="text-lg md:text-xl text-muted-foreground mb-2" style={{ fontFamily: DISPLAY, fontStyle: 'italic', lineHeight: 1.4 }}>
            "If it's beyond your calculations, let the wind decide."
          </p>
          <footer className="text-xs tracking-widest uppercase text-muted-foreground" style={{ fontFamily: MONO }}>
            — On uncertainty &amp; growth
          </footer>
        </blockquote>

        <div className="mt-16 flex flex-col items-center gap-2 text-muted-foreground opacity-50">
          <span className="text-xs tracking-wider uppercase" style={{ fontFamily: "'DM Mono', monospace" }}>Scroll</span>
          <div className="w-px h-10" style={{ background: 'linear-gradient(to bottom, #6b6245, transparent)' }} />
        </div>
      </div>
    </section>
  );
}
