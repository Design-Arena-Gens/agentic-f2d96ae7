export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-slate-950/70 px-6 py-10 sm:px-12 lg:px-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-200">BuyBot</p>
          <p className="mt-2 text-xs text-slate-400">
            Autonomous checkout intelligence. Always-on conversions.
          </p>
        </div>
        <div className="flex gap-4 text-xs text-slate-500">
          <a href="#demo" className="hover:text-brand-200">
            Product demo
          </a>
          <a href="#analytics" className="hover:text-brand-200">
            Analytics
          </a>
          <a
            href="mailto:hello@buybot.ai"
            className="rounded-full border border-white/10 px-3 py-1 hover:border-brand-300 hover:text-brand-200"
          >
            Request access
          </a>
        </div>
      </div>
    </footer>
  );
}
