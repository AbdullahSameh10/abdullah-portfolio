interface LogoProps {
  compact?: boolean;
}

export default function Logo({ compact = false }: LogoProps) {
  return (
    <a
      href="#home"
      aria-label={compact ? "Abdullah Sameh" : undefined}
      className="group flex cursor-pointer items-center gap-4 select-none"
    >
      {/* Logo */}

      <div className="relative flex h-12 w-[50px] items-center justify-center overflow-hidden rounded-xl border-2 border-sky-500/70 bg-white shadow-md transition-all duration-300 dark:border-sky-400/70 dark:bg-slate-950">
        {/* Glow */}

        <div className="absolute inset-0 bg-gradient-to-br from-sky-500/15 via-blue-500/10 to-transparent opacity-100" />

        {/* Initials */}

        <div aria-hidden="true" className="font-sansation relative h-8 w-8">
          {/* S */}

          <span
            data-letter="S"
            className="absolute top-1/2 left-[45%] -translate-y-1/2 text-2xl leading-none font-bold text-slate-900 before:content-[attr(data-letter)] dark:text-white"
          />

          {/* A */}

          <span
            data-letter="A"
            className="absolute top-1/2 left-1 z-10 -translate-y-1/2 text-2xl leading-none font-bold text-sky-500 before:content-[attr(data-letter)]"
          />
        </div>
      </div>

      {!compact && (
        <>
          {/* Divider */}

          <div className="h-11 w-px bg-slate-300 dark:bg-slate-700" />

          {/* Text */}

          <div className="leading-none">
            <p className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
              <span className="text-sky-500">Abdullah</span> Sameh
            </p>

            <p className="mt-1 text-[10px] font-medium tracking-[0.38em] text-slate-500 uppercase dark:text-slate-400">
              Frontend Developer
            </p>
          </div>
        </>
      )}
    </a>
  );
}
