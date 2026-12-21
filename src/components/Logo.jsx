// PW brand mark — vector version of the logo (dark "P" tile, green "W" tile, coral dots).
export function LogoMark({ className = '', title, onDark = false }) {
  const tile = onDark ? 'fill-white' : 'fill-[#171b20] dark:fill-white';
  const letter = onDark ? 'fill-[#171b20]' : 'fill-white dark:fill-[#171b20]';
  return (
    <svg
      viewBox="0 0 1000 620"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : 'true'}
      aria-label={title}
    >
      <g transform="rotate(-7 254 322)">
        <rect x="52" y="120" width="404" height="404" rx="88" className={tile} />
        <text
          x="254"
          y="330"
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily="Montserrat, 'Plus Jakarta Sans', sans-serif"
          fontWeight="800"
          fontSize="250"
          className={letter}
        >
          P
        </text>
      </g>
      <g transform="rotate(8 718 313)">
        <rect x="516" y="111" width="404" height="404" rx="88" fill="#2f7163" />
        <text
          x="718"
          y="321"
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily="Montserrat, 'Plus Jakarta Sans', sans-serif"
          fontWeight="800"
          fontSize="250"
          fill="#fff"
        >
          W
        </text>
      </g>
      <circle cx="935" cy="66" r="53" fill="#f07a5e" />
      <circle cx="40" cy="581" r="27" fill="#f07a5e" />
    </svg>
  );
}

export default function Logo({ nameClass = '', className = '' }) {
  return (
    <span className={`group inline-flex items-center gap-3 ${className}`}>
      <LogoMark className="h-9 w-auto transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105 lg:h-10" />
      <span className={`font-[Montserrat,sans-serif] ${nameClass} text-[15px] font-bold leading-tight tracking-tight text-[#171b20] sm:text-base dark:text-white`}>
        Prageeth Weerasekara
      </span>
    </span>
  );
}
