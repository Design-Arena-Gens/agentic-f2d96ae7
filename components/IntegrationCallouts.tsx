import { BuildingStorefrontIcon, BoltIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";

const callouts = [
  {
    icon: BuildingStorefrontIcon,
    title: "Drop-in SDKs",
    description:
      "Use our React hooks and web components to embed BuyBot across PDP, cart, and checkout."
  },
  {
    icon: BoltIcon,
    title: "Realtime inference",
    description:
      "Edge inference reacts within 90ms, with streaming updates to personalize offers instantly."
  },
  {
    icon: ShieldCheckIcon,
    title: "Enterprise trust",
    description:
      "SOC2 Type II, GDPR, and PCI-compliant pathways with tokenized payment journeys included."
  }
];

export function IntegrationCallouts() {
  return (
    <section className="px-6 pb-24 sm:px-12 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 md:grid-cols-3">
          {callouts.map((callout) => (
            <div
              key={callout.title}
              className="glass rounded-3xl p-6 transition hover:-translate-y-1 hover:border-brand-400/40 hover:shadow-brand-700/40"
            >
              <callout.icon className="h-8 w-8 text-brand-300" />
              <h3 className="mt-4 text-lg font-semibold text-white">{callout.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{callout.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
