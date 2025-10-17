"use client"

export function BiochemicalBackground() {
  // Stagger animation delays - first element starts at 3s, then each 1.5s apart
  const getAnimationDelay = (index: number) => {
    return `${3 + index * 1.5}s`
  }

  const animationClass = "animate-fade-in-slow"
  const animationClassPersist = "animate-fade-in-persist"

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* DNA Helix - Top Left - STAYS */}
      <svg
        className={`absolute top-20 left-10 w-32 h-64 opacity-10 dark:opacity-5 text-foreground ${animationClassPersist}`}
        style={{ animationDelay: getAnimationDelay(0) }}
        viewBox="0 0 100 300"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M 30 0 Q 50 20, 30 40 Q 10 60, 30 80 Q 50 100, 30 120 Q 10 140, 30 160 Q 50 180, 30 200 Q 10 220, 30 240 Q 50 260, 30 280" />
        <path d="M 70 0 Q 50 20, 70 40 Q 90 60, 70 80 Q 50 100, 70 120 Q 90 140, 70 160 Q 50 180, 70 200 Q 90 220, 70 240 Q 50 260, 70 280" />
        {[0, 40, 80, 120, 160, 200, 240].map((y) => (
          <line key={y} x1="30" y1={y} x2="70" y2={y + 20} />
        ))}
      </svg>

      {/* Sine Wave - Top Right - FADES IN/OUT */}
      <svg
        className={`absolute top-40 right-20 w-48 h-32 opacity-10 dark:opacity-5 text-foreground ${animationClass}`}
        style={{ animationDelay: getAnimationDelay(1) }}
        viewBox="0 0 200 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M 0 50 Q 25 20, 50 50 T 100 50 T 150 50 T 200 50" />
        <line x1="0" y1="50" x2="200" y2="50" strokeWidth="0.8" opacity="0.5" />
        {[0, 50, 100, 150, 200].map((x) => (
          <circle key={x} cx={x} cy="50" r="2" fill="currentColor" opacity="0.6" />
        ))}
      </svg>

      {/* Molecule Structure - Rotating - STAYS */}
      <svg
        className="absolute top-1/3 right-1/4 w-40 h-40 opacity-10 dark:opacity-5 text-foreground animate-rotate"
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="50" cy="50" r="4" fill="currentColor" />
        {[0, 90, 180, 270].map((angle) => {
          const rad = (angle * Math.PI) / 180
          const x = 50 + 30 * Math.cos(rad)
          const y = 50 + 30 * Math.sin(rad)
          return (
            <g key={angle}>
              <line x1="50" y1="50" x2={x} y2={y} />
              <circle cx={x} cy={y} r="3" fill="currentColor" />
            </g>
          )
        })}
      </svg>

      {/* Protein Strand - Middle Left - FADES IN/OUT */}
      <svg
        className={`absolute top-1/2 left-1/4 w-48 h-48 opacity-10 dark:opacity-5 text-foreground ${animationClass}`}
        style={{ animationDelay: getAnimationDelay(2) }}
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        <path d="M 10 50 Q 20 30, 30 50 T 50 50 T 70 50 T 90 50" />
        <path d="M 10 60 Q 20 40, 30 60 T 50 60 T 70 60 T 90 60" />
        <path d="M 10 40 Q 20 20, 30 40 T 50 40 T 70 40 T 90 40" />
        {[10, 30, 50, 70, 90].map((x) => (
          <line key={x} x1={x} y1="40" x2={x} y2="60" strokeWidth="0.8" />
        ))}
      </svg>

      {/* Binary Code - Bottom Left - STAYS */}
      <svg
        className={`absolute bottom-40 left-20 w-32 h-40 opacity-10 dark:opacity-5 text-foreground ${animationClassPersist}`}
        style={{ animationDelay: getAnimationDelay(3) }}
        viewBox="0 0 100 150"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <text x="10" y="20" fontSize="12" fontFamily="monospace">
          01010
        </text>
        <text x="10" y="40" fontSize="12" fontFamily="monospace">
          10101
        </text>
        <text x="10" y="60" fontSize="12" fontFamily="monospace">
          11001
        </text>
        <text x="10" y="80" fontSize="12" fontFamily="monospace">
          01110
        </text>
        <text x="10" y="100" fontSize="12" fontFamily="monospace">
          10011
        </text>
        <line x1="5" y1="10" x2="5" y2="110" strokeWidth="0.8" opacity="0.5" />
      </svg>

      {/* Atom Cluster - Bottom Right - FADES IN/OUT */}
      <svg
        className={`absolute bottom-32 right-1/4 w-36 h-36 opacity-10 dark:opacity-5 text-foreground ${animationClass}`}
        style={{ animationDelay: getAnimationDelay(4) }}
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        {[0, 60, 120, 180, 240, 300].map((angle) => {
          const rad = (angle * Math.PI) / 180
          const x = 50 + 25 * Math.cos(rad)
          const y = 50 + 25 * Math.sin(rad)
          return (
            <g key={angle}>
              <line x1="50" y1="50" x2={x} y2={y} />
              <circle cx={x} cy={y} r="2.5" fill="currentColor" />
            </g>
          )
        })}
        <circle cx="50" cy="50" r="3" fill="currentColor" />
      </svg>

      {/* Fractal Pattern - Top Center - STAYS */}
      <svg
        className={`absolute top-1/4 left-1/3 w-40 h-40 opacity-10 dark:opacity-5 text-foreground ${animationClassPersist}`}
        style={{ animationDelay: getAnimationDelay(5) }}
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
      >
        <circle cx="50" cy="50" r="30" />
        <circle cx="50" cy="50" r="20" />
        <circle cx="50" cy="50" r="10" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
          const rad = (angle * Math.PI) / 180
          const x = 50 + 25 * Math.cos(rad)
          const y = 50 + 25 * Math.sin(rad)
          return <circle key={angle} cx={x} cy={y} r="3" fill="currentColor" opacity="0.7" />
        })}
      </svg>

      {/* Circuit Pattern - Middle Right - FADES IN/OUT */}
      <svg
        className={`absolute top-2/3 right-1/3 w-44 h-44 opacity-10 dark:opacity-5 text-foreground ${animationClass}`}
        style={{ animationDelay: getAnimationDelay(6) }}
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <rect x="20" y="20" width="60" height="60" />
        <line x1="20" y1="50" x2="80" y2="50" />
        <line x1="50" y1="20" x2="50" y2="80" />
        {[20, 35, 50, 65, 80].map((pos) => (
          <circle key={pos} cx={pos} cy="50" r="2" fill="currentColor" />
        ))}
        {[20, 35, 50, 65, 80].map((pos) => (
          <circle key={`v-${pos}`} cx="50" cy={pos} r="2" fill="currentColor" />
        ))}
      </svg>

      {/* Graph Axes - Bottom Center - STAYS */}
      <svg
        className={`absolute bottom-20 left-1/2 w-40 h-40 opacity-10 dark:opacity-5 text-foreground ${animationClassPersist}`}
        style={{ animationDelay: getAnimationDelay(7), transform: "translateX(-50%)" }}
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <line x1="20" y1="80" x2="80" y2="80" />
        <line x1="20" y1="80" x2="20" y2="20" />
        {[20, 35, 50, 65, 80].map((pos) => (
          <g key={pos}>
            <line x1={pos} y1="78" x2={pos} y2="82" />
            <line x1="18" y1={pos} x2="22" y2={pos} />
          </g>
        ))}
        <path d="M 20 70 Q 35 40, 50 50 T 80 30" strokeWidth="1.5" />
      </svg>

      {/* DNA Helix - Bottom Left - FADES IN/OUT */}
      <svg
        className={`absolute bottom-20 left-1/3 w-32 h-64 opacity-10 dark:opacity-5 text-foreground ${animationClass}`}
        style={{ animationDelay: getAnimationDelay(8) }}
        viewBox="0 0 100 300"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M 30 0 Q 50 20, 30 40 Q 10 60, 30 80 Q 50 100, 30 120 Q 10 140, 30 160 Q 50 180, 30 200 Q 10 220, 30 240 Q 50 260, 30 280" />
        <path d="M 70 0 Q 50 20, 70 40 Q 90 60, 70 80 Q 50 100, 70 120 Q 90 140, 70 160 Q 50 180, 70 200 Q 90 220, 70 240 Q 50 260, 70 280" />
        {[0, 40, 80, 120, 160, 200, 240].map((y) => (
          <line key={y} x1="30" y1={y} x2="70" y2={y + 20} />
        ))}
      </svg>

      {/* Molecular Bond - Top Center - STAYS */}
      <svg
        className={`absolute top-1/3 right-1/3 w-32 h-32 opacity-10 dark:opacity-5 text-foreground ${animationClassPersist}`}
        style={{ animationDelay: getAnimationDelay(9) }}
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="30" cy="50" r="4" fill="currentColor" />
        <circle cx="70" cy="50" r="4" fill="currentColor" />
        <line x1="34" y1="50" x2="66" y2="50" strokeWidth="2" />
        <line x1="34" y1="45" x2="66" y2="45" strokeWidth="1" />
        <line x1="34" y1="55" x2="66" y2="55" strokeWidth="1" />
      </svg>

      {/* Equation - Middle - FADES IN/OUT */}
      <svg
        className={`absolute top-1/2 right-1/4 w-48 h-24 opacity-10 dark:opacity-5 text-foreground ${animationClass}`}
        style={{ animationDelay: getAnimationDelay(10) }}
        viewBox="0 0 200 50"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <text x="10" y="30" fontSize="14" fontFamily="serif">
          ∫ e
        </text>
        <text x="35" y="20" fontSize="10" fontFamily="serif">
          -x²
        </text>
        <text x="50" y="30" fontSize="14" fontFamily="serif">
          dx = √π
        </text>
      </svg>
    </div>
  )
}
