interface LogoProps {
  variant?: 'color' | 'dark';
  className?: string;
  title?: string;
}

const BLUE = '#0d79d1';
// Azul escuro da versão alternativa; confirmar o tom exato com a direção.
const DARK_BLUE = '#0b2f5c';

// Três faixas preenchidas e a seta vazada à direita.
const SOLID_PATHS = [
  'M37 215 L262 215 L374 26 L460 76 L322 320 L37 323 Z',
  'M93 335 L327 335 L472 84 L558 134 L430 358 L421 382 L430 398 L562 640 L473 690 L328 438 L93 438 Z',
  'M35 452 L322 452 L465 700 L376 750 L262 553 L35 553 Z',
];
const ARROW_PATH = 'M598 122 L756 116 L640 319 L742 319 L742 452 L640 452 L752 655 L598 655 L445 383 Z';

// 'color': faixas azuis e seta apenas com contorno azul.
// 'dark': faixas brancas com contorno azul escuro e seta preenchida de azul escuro, sem contorno.
export default function Logo({ variant = 'color', className, title }: LogoProps) {
  const dark = variant === 'dark';

  return (
    <svg
      viewBox="0 0 789 768"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {SOLID_PATHS.map((d) => (
        <path
          key={d}
          d={d}
          fill={dark ? '#fff' : BLUE}
          stroke={dark ? DARK_BLUE : 'none'}
          strokeWidth={4}
          strokeLinejoin="round"
        />
      ))}
      <path
        d={ARROW_PATH}
        fill={dark ? DARK_BLUE : 'none'}
        stroke={dark ? DARK_BLUE : BLUE}
        strokeWidth={13}
        strokeLinejoin="round"
      />
    </svg>
  );
}
