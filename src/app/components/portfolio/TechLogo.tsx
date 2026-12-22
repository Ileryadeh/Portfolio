type TechLogoProps = {
  name: string;
  size?: number;
};

export function TechLogo({ name, size = 44 }: TechLogoProps) {
  const s = size;

  switch (name) {
    case 'TypeScript':
      return (
        <svg width={s} height={s} viewBox="0 0 44 44">
          <rect width="44" height="44" rx="6" fill="#3178C6" />
          <text x="6" y="32" fontFamily="'Arial Black',sans-serif" fontSize="17" fontWeight="900" fill="#fff">TS</text>
        </svg>
      );
    case 'Python':
      return (
        <svg width={s} height={s} viewBox="0 0 44 44" fill="none">
          <path d="M22 4 C14 4 10 7 10 13 L10 18 L22 18 L22 20 L8 20 C4 20 2 24 2 30 C2 36 5 40 10 40 L14 40 L14 35 C14 32 17 30 22 30 L32 30 C36 30 38 28 38 24 L38 16 C38 10 35 4 22 4 Z" fill="#3776AB" />
          <path d="M22 40 C30 40 34 37 34 31 L34 26 L22 26 L22 24 L36 24 C40 24 42 20 42 14 C42 8 39 4 34 4 L30 4 L30 9 C30 12 27 14 22 14 L12 14 C8 14 6 16 6 20 L6 28 C6 34 9 40 22 40 Z" fill="#FFD343" />
          <circle cx="17" cy="11" r="2" fill="#fff" opacity="0.85" />
          <circle cx="27" cy="33" r="2" fill="#fff" opacity="0.85" />
        </svg>
      );
    case 'React':
      return (
        <svg width={s} height={s} viewBox="0 0 44 44" fill="none">
          <circle cx="22" cy="22" r="21" fill="#20232a" />
          <ellipse cx="22" cy="22" rx="19" ry="8" stroke="#61DAFB" strokeWidth="1.8" fill="none" />
          <ellipse cx="22" cy="22" rx="19" ry="8" stroke="#61DAFB" strokeWidth="1.8" fill="none" transform="rotate(60 22 22)" />
          <ellipse cx="22" cy="22" rx="19" ry="8" stroke="#61DAFB" strokeWidth="1.8" fill="none" transform="rotate(120 22 22)" />
          <circle cx="22" cy="22" r="3.5" fill="#61DAFB" />
        </svg>
      );
    case 'React Native':
      return (
        <svg width={s} height={s} viewBox="0 0 44 44" fill="none">
          <circle cx="22" cy="22" r="21" fill="#1a1a2e" />
          <ellipse cx="22" cy="22" rx="19" ry="8" stroke="#61DAFB" strokeWidth="1.8" fill="none" />
          <ellipse cx="22" cy="22" rx="19" ry="8" stroke="#61DAFB" strokeWidth="1.8" fill="none" transform="rotate(60 22 22)" />
          <ellipse cx="22" cy="22" rx="19" ry="8" stroke="#61DAFB" strokeWidth="1.8" fill="none" transform="rotate(120 22 22)" />
          <circle cx="22" cy="22" r="3.5" fill="#61DAFB" />
          <text x="12" y="42" fontFamily="'Arial',sans-serif" fontSize="6" fill="#61DAFB" fontWeight="bold">NATIVE</text>
        </svg>
      );
    case 'GitHub':
      return (
        <svg width={s} height={s} viewBox="0 0 44 44" fill="none">
          <circle cx="22" cy="22" r="21" fill="#24292e" />
          <path d="M22 8 C14.3 8 8 14.3 8 22 C8 28.2 12 33.4 17.6 35.2 C18.3 35.4 18.6 34.9 18.6 34.5 L18.6 32 C14.7 32.9 13.9 30.3 13.9 30.3 C13.3 28.7 12.4 28.3 12.4 28.3 C11.2 27.5 12.5 27.5 12.5 27.5 C13.8 27.6 14.5 28.9 14.5 28.9 C15.7 31 17.7 30.4 18.6 30 C18.7 29.2 19 28.6 19.4 28.3 C16.2 27.9 12.8 26.7 12.8 21.2 C12.8 19.7 13.3 18.5 14.2 17.5 C14 17.1 13.6 15.8 14.4 14 C14.4 14 15.5 13.6 18.5 15.3 C19.7 15 21 14.8 22.2 14.8 C23.4 14.8 24.7 15 25.9 15.3 C28.9 13.6 30 14 30 14 C30.8 15.8 30.4 17.1 30.2 17.5 C31.1 18.5 31.6 19.7 31.6 21.2 C31.6 26.7 28.2 27.9 25 28.3 C25.5 28.7 26 29.5 26 30.8 L26 34.5 C26 34.9 26.3 35.4 27 35.2 C32.6 33.4 36.6 28.2 36.6 22 C36.6 14.3 30.3 8 22 8 Z" fill="#f0f6fc" />
        </svg>
      );
    case 'Jira':
      return (
        <svg width={s} height={s} viewBox="0 0 44 44" fill="none">
          <circle cx="22" cy="22" r="21" fill="#0052CC" />
          <path d="M22 9 L35 22 L22 35 L9 22 Z" fill="#fff" />
          <path d="M22 17 L27 22 L22 27 L17 22 Z" fill="#0052CC" />
        </svg>
      );
    case 'Google Workspace':
      return (
        <svg width={s} height={s} viewBox="0 0 44 44" fill="none">
          <circle cx="22" cy="22" r="21" fill="#fff" />
          <g strokeWidth="4.5" fill="none">
            <path d="M32 22 A10 10 0 0 1 29.07 29.07" stroke="#4285F4" />
            <path d="M29.07 29.07 A10 10 0 0 1 13.34 27" stroke="#34A853" />
            <path d="M13.34 27 A10 10 0 0 1 13.34 17" stroke="#FBBC05" />
            <path d="M13.34 17 A10 10 0 0 1 29.66 15.57" stroke="#EA4335" />
            <path d="M22 22 H32" stroke="#4285F4" />
          </g>
        </svg>
      );
    case 'Figma':
      return (
        <svg width={s} height={s} viewBox="0 0 44 44" fill="none">
          <circle cx="22" cy="22" r="21" fill="#fff" />
          <path d="M22 11.5 H18.5 A3.5 3.5 0 0 0 18.5 18.5 H22 Z" fill="#F24E1E" />
          <path d="M22 11.5 H25.5 A3.5 3.5 0 0 1 25.5 18.5 H22 Z" fill="#FF7262" />
          <path d="M22 18.5 H18.5 A3.5 3.5 0 0 0 18.5 25.5 H22 Z" fill="#A259FF" />
          <circle cx="25.5" cy="22" r="3.5" fill="#1ABCFE" />
          <path d="M18.5 25.5 H22 V29 A3.5 3.5 0 1 1 18.5 25.5 Z" fill="#0ACF83" />
        </svg>
      );
    case 'Claude':
      return (
        <svg width={s} height={s} viewBox="0 0 44 44" fill="none">
          <circle cx="22" cy="22" r="21" fill="#D97757" />
          {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((a, i) => (
            <line key={a} x1="22" y1="19" x2="22" y2={i % 2 === 0 ? 9 : 12} stroke="#fff" strokeWidth="2.6" strokeLinecap="round" transform={`rotate(${a} 22 22)`} />
          ))}
        </svg>
      );
    case 'Llama':
      return (
        <svg width={s} height={s} viewBox="0 0 44 44" fill="none">
          <circle cx="22" cy="22" r="21" fill="#0668E1" />
          <ellipse cx="17.5" cy="10.5" rx="1.8" ry="4" fill="#fff" transform="rotate(-12 17.5 10.5)" />
          <ellipse cx="23.5" cy="10.5" rx="1.8" ry="4" fill="#fff" transform="rotate(12 23.5 10.5)" />
          <rect x="15" y="12" width="13" height="10" rx="5" fill="#fff" />
          <ellipse cx="27" cy="19" rx="4" ry="3.3" fill="#fff" />
          <rect x="15" y="19" width="8" height="16" rx="3" fill="#fff" />
          <circle cx="21" cy="16" r="1.2" fill="#0668E1" />
        </svg>
      );
    case 'PostgreSQL':
      return (
        <svg width={s} height={s} viewBox="0 0 44 44" fill="none">
          <circle cx="22" cy="22" r="21" fill="#336791" />
          <ellipse cx="16" cy="19" rx="6" ry="8" fill="#fff" stroke="#336791" strokeWidth="1.5" />
          <circle cx="24" cy="19" r="8" fill="#fff" />
          <path d="M28 24 Q30 32 26 35" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <circle cx="26" cy="17" r="1.2" fill="#336791" />
        </svg>
      );
    case 'Requirements':
      return (
        <svg width={s} height={s} viewBox="0 0 44 44" fill="none">
          <circle cx="22" cy="22" r="21" fill="#4a6741" />
          <rect x="14" y="11" width="16" height="22" rx="2" fill="#f7f3ec" />
          <rect x="18" y="9" width="8" height="4" rx="1.5" fill="#a8d88a" />
          {[18, 23, 28].map((y) => (
            <line key={y} x1="18" y1={y} x2="27" y2={y} stroke="#4a6741" strokeWidth="1.6" strokeLinecap="round" />
          ))}
        </svg>
      );
    case 'Cost Monitoring':
      return (
        <svg width={s} height={s} viewBox="0 0 44 44" fill="none">
          <circle cx="22" cy="22" r="21" fill="#d4a830" />
          <path d="M11 30 L18 23 L23 27 L33 15" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M28 15 H33 V20" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'QA Coordination':
      return (
        <svg width={s} height={s} viewBox="0 0 44 44" fill="none">
          <circle cx="22" cy="22" r="21" fill="#5a88c8" />
          <circle cx="22" cy="22" r="10" stroke="#fff" strokeWidth="2.2" />
          <path d="M17 22 L21 26 L28 18" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'Reporting':
      return (
        <svg width={s} height={s} viewBox="0 0 44 44" fill="none">
          <circle cx="22" cy="22" r="21" fill="#c4725a" />
          <rect x="13" y="24" width="4.5" height="9" rx="1" fill="#fff" />
          <rect x="20" y="18" width="4.5" height="15" rx="1" fill="#fff" />
          <rect x="27" y="12" width="4.5" height="21" rx="1" fill="#fff" />
        </svg>
      );
    case 'RAG':
      return (
        <svg width={s} height={s} viewBox="0 0 44 44" fill="none">
          <circle cx="22" cy="22" r="21" fill="#7a4ea8" />
          <rect x="11" y="10" width="15" height="19" rx="2" fill="#f7f3ec" />
          {[15, 19, 23].map((y) => (
            <line key={y} x1="14" y1={y} x2="23" y2={y} stroke="#7a4ea8" strokeWidth="1.4" strokeLinecap="round" />
          ))}
          <circle cx="27" cy="27" r="5" fill="#7a4ea8" stroke="#fff" strokeWidth="2.4" />
          <path d="M30.5 30.5 L34 34" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg width={s} height={s} viewBox="0 0 44 44">
          <circle cx="22" cy="22" r="21" fill="#d4c9af" />
        </svg>
      );
  }
}
