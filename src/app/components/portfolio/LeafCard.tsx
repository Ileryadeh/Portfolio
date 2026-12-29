import type { ReactNode } from 'react';
import { MONO } from '../../../constants';

type LeafCardProps = {
  eyebrow: string;
  children: ReactNode;
};

export function LeafCard({ eyebrow, children }: LeafCardProps) {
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
          <span className="text-xs tracking-widest uppercase" style={{ fontFamily: MONO, color: '#8aaa7c' }}>{eyebrow}</span>
        </div>
        {children}
      </div>
    </article>
  );
}

type LeafFieldProps = {
  label: string;
  children: ReactNode;
  className?: string;
};

export function LeafField({ label, children, className = '' }: LeafFieldProps) {
  return (
    <div className={`rounded-xl px-4 py-3.5 ${className}`} style={{ background: '#efe9d8', borderLeft: '3px solid #4a6741' }}>
      <p className="text-xs tracking-widest uppercase mb-1.5" style={{ fontFamily: MONO, color: '#8aaa7c' }}>{label}</p>
      {children}
    </div>
  );
}
