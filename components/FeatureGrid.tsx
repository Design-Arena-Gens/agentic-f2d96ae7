const featureGroups = [
  {
    title: "Hesitation Signals",
    items: [
      "Inactivity & pointer wandering",
      "Repeated coupon searches",
      "Cart edits & payment switches",
      "Voice-of-visitor sentiment"
    ]
  },
  {
    title: "Autonomous Interventions",
    items: [
      "Real-time price experiments",
      "One-click recovery offers",
      "AI concierge chat",
      "Contextual cross-selling"
    ]
  },
  {
    title: "Payments & Trust",
    items: [
      "Stripe + Razorpay native",
      "Adaptive authentication",
      "Smart retries & fallbacks",
      "Risk profiling telemetry"
    ]
  },
  {
    title: "Continuous Optimization",
    items: [
      "Placement heatmaps",
      "Pricing elasticity curves",
      "Offer blending simulator",
      "Autopilot experimentation"
    ]
  }
];

export function FeatureGrid() {
  return (
    <section className="px-6 pb-24 sm:px-12 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              The AI agent engineered for checkout rescue missions.
            </h2>
            <p className="mt-3 max-w-2xl text-slate-300">
              BuyBot monitors micromovements, shopper gravitation, and payment
              fatigue to predict drop-off before it happens, then deploys the
              right intervention backed by payment intent automations.
            </p>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {featureGroups.map((group) => (
            <div
              key={group.title}
              className="glass h-full rounded-3xl p-8 transition hover:-translate-y-1 hover:border-brand-400/40 hover:shadow-xl hover:shadow-brand-500/10"
            >
              <h3 className="text-xl font-semibold text-brand-200">
                {group.title}
              </h3>
              <ul className="mt-6 space-y-3 text-slate-300">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-brand-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
