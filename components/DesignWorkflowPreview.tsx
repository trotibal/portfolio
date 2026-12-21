export function DesignWorkflowPreview({ title, caption }: { title: string; caption: string }) {
  return (
    <div className="relative isolate flex min-h-80 flex-col justify-between overflow-hidden rounded-xl border border-ink/10 bg-zinc-200 p-7 text-ink sm:min-h-96 sm:p-9">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-50"
        style={{
          backgroundImage: "linear-gradient(#17203a0d 1px, transparent 1px), linear-gradient(90deg, #17203a0d 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Design to components</p>
      <div aria-hidden="true" className="flex items-center gap-5 py-6 sm:gap-6">
        <div className="flex size-20 -rotate-6 items-center justify-center rounded-2xl border border-white bg-card shadow-[0_12px_24px_-12px_#17203a40] sm:size-24">
          <div className="relative font-serif text-4xl tracking-tight text-accent sm:text-5xl">
            AI
            <svg viewBox="0 0 24 24" fill="none" className="absolute -right-4 -top-2 size-5 text-accent">
              <path d="m12 2 2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7Z" fill="currentColor" />
            </svg>
          </div>
        </div>
        <span className="font-serif text-3xl text-muted">+</span>
        <div className="flex size-20 rotate-6 items-center justify-center rounded-2xl border border-white bg-card shadow-[0_12px_24px_-12px_#17203a40] sm:size-24">
          <svg viewBox="0 0 38 57" fill="none" className="h-12 w-8 sm:h-14 sm:w-10">
            <path d="M9.5 57A9.5 9.5 0 0 1 0 47.5 9.5 9.5 0 0 1 9.5 38H19v9.5A9.5 9.5 0 0 1 9.5 57Z" fill="#0ACF83" />
            <path d="M0 28.5A9.5 9.5 0 0 1 9.5 19H19v19H9.5A9.5 9.5 0 0 1 0 28.5Z" fill="#A259FF" />
            <path d="M0 9.5A9.5 9.5 0 0 1 9.5 0H19v19H9.5A9.5 9.5 0 0 1 0 9.5Z" fill="#F24E1E" />
            <path d="M19 0h9.5a9.5 9.5 0 0 1 0 19H19V0Z" fill="#FF7262" />
            <circle cx="28.5" cy="28.5" r="9.5" fill="#1ABCFE" />
          </svg>
        </div>
      </div>
      <div>
        <p className="font-serif text-4xl leading-tight tracking-tight sm:text-5xl">{title}</p>
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">{caption}</p>
      </div>
    </div>
  );
}
