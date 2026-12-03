// client/src/components/IntroCard.tsx

export const IntroCard = () => {
  return (
    <article className="sm:col-span-2 bento:col-span-4 rounded-card bg-card border border-border p-7 sm:p-8">
      <div className="flex flex-wrap items-center gap-8">
        {/* Circular photo: first thing on the page, so it is not lazy-loaded */}
        <img
          src="/images/profile.webp"
          alt="Theophilus Ajibade, full-stack developer"
          width={200}
          height={200}
          decoding="async"
          fetchPriority="high"
          className="h-[200px] w-[200px] shrink-0 rounded-[50%] border-[3px] border-solid border-lime object-cover"
        />

        <div className="flex-[1_1_360px] space-y-4">
          <p className="text-sm font-semibold text-lime">
            Frontend developer growing into full-stack
          </p>

          <h1 className="font-display text-4xl sm:text-[2.75rem] font-bold tracking-tight text-ink leading-[1.08]">
            I build responsive web apps with React, and the APIs behind them.
          </h1>

          <p className="text-base text-muted leading-relaxed">
            Frontend developer growing into full-stack, based in Lagos. Mechanical engineering graduate who brings careful troubleshooting and clear documentation to React, Node.js and MongoDB projects.
          </p>

          <p className="text-sm font-semibold text-ink pt-1">
            Available for full-time roles, remote or Lagos (hybrid/on-site)
          </p>
        </div>
      </div>
    </article>
  );
};
