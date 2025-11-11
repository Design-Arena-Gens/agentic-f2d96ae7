import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useSWR from "swr";
import clsx from "clsx";
import type { CheckoutScenario, OfferSuggestion, ShopperPersona } from "../lib/types";
import { generateSignals, suggestOffer, detectHesitationScenario } from "../lib/agent/hesitation";

const personas: { id: ShopperPersona; name: string; description: string }[] = [
  {
    id: "bargain_hunter",
    name: "Bargain Hunter",
    description: "Engages when savings feel exclusive and time-bound."
  },
  {
    id: "security_seeker",
    name: "Security Seeker",
    description: "Needs trust badges, human support, and zero-risk guarantees."
  },
  {
    id: "impulse_buyer",
    name: "Impulse Buyer",
    description: "Wants lightning checkout and excitement to sustain momentum."
  },
  {
    id: "researcher",
    name: "Researcher",
    description: "Seeks validation, reviews, and comparative clarity."
  }
];

async function fetcher(url: string) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

interface CheckoutDemoProps {
  onScenarioChange?: (scenario: CheckoutScenario) => void;
}

export function CheckoutDemo({ onScenarioChange }: CheckoutDemoProps) {
  const [persona, setPersona] = useState<ShopperPersona>("bargain_hunter");
  const [cartValue, setCartValue] = useState(249);
  const [previousOffers, setPreviousOffers] = useState<OfferSuggestion[]>([]);
  const [offer, setOffer] = useState<OfferSuggestion | null>(null);
  const [loading, setLoading] = useState(false);

  const signals = useMemo(() => generateSignals(persona), [persona]);
  const scenario = useMemo(
    () => detectHesitationScenario(cartValue, persona, signals, previousOffers),
    [cartValue, persona, signals, previousOffers]
  );
  const { data: aiOffer } = useSWR(
    () => `/api/offers?persona=${persona}&value=${cartValue}&history=${previousOffers.length}`,
    fetcher,
    {
      fallbackData: offer ?? undefined,
      revalidateOnFocus: false
    }
  );

  useEffect(() => {
    const baseOffer = suggestOffer(scenario);
    setOffer(baseOffer);
  }, [scenario]);

  useEffect(() => {
    if (aiOffer) {
      setOffer(aiOffer);
    }
  }, [aiOffer]);

  useEffect(() => {
    onScenarioChange?.(scenario);
  }, [scenario, onScenarioChange]);

  const hesitationPercent = Math.round(scenario.hesitationScore * 100);

  const triggerOffer = async () => {
    setLoading(true);
    try {
      await fetch("/api/hesitation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scenario,
          offer
        })
      });
      if (offer) {
        setPreviousOffers((prev) => [...prev, offer]);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="demo" className="px-6 pb-24 sm:px-12 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Watch BuyBot intercept hesitation in real time.
            </h2>
            <p className="mt-3 max-w-2xl text-slate-300">
              Pick a shopper persona to simulate their behavior at checkout. BuyBot reads subtle
              hesitation cues, chooses the right recovery strategy, and can spin up a one-click
              payment intent instantly.
            </p>
          </div>
          <button
            onClick={triggerOffer}
            disabled={loading}
            className="inline-flex items-center gap-2 self-start rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-brand-400 disabled:opacity-60"
          >
            Trigger AI Intervention
          </button>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="glass rounded-3xl p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 pb-6">
              <div>
                <p className="text-sm uppercase tracking-wide text-slate-400">
                  Hesitation probability
                </p>
                <p className="text-4xl font-semibold text-brand-200">
                  {hesitationPercent}
                  <span className="text-lg text-slate-400">%</span>
                </p>
              </div>
              <div className="flex items-center gap-6">
                <label className="text-sm uppercase tracking-wide text-slate-400">
                  Cart value
                  <input
                    type="range"
                    min={90}
                    max={690}
                    value={cartValue}
                    onChange={(event) => setCartValue(Number(event.target.value))}
                    className="mt-2 block w-48 accent-brand-400"
                  />
                  <span className="mt-1 block text-base font-semibold text-white">
                    ${cartValue.toFixed(0)}
                  </span>
                </label>
              </div>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {personas.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setPersona(item.id)}
                  className={clsx(
                    "rounded-2xl border p-5 text-left transition",
                    persona === item.id
                      ? "border-brand-300 bg-brand-500/20"
                      : "border-white/10 hover:border-brand-300/50 hover:bg-white/5"
                  )}
                >
                  <p className="text-lg font-semibold text-white">{item.name}</p>
                  <p className="mt-2 text-sm text-slate-300">{item.description}</p>
                </button>
              ))}
            </div>
            <div className="mt-8">
              <p className="text-sm uppercase tracking-wide text-slate-400">Signal timeline</p>
              <div className="mt-4 space-y-3">
                {scenario.signals.map((signal, index) => (
                  <div
                    key={signal.timestamp}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/3 px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold uppercase text-brand-300">
                        {index + 1}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">{signal.signal}</p>
                        <p className="text-xs text-slate-400">
                          {(signal.intensity * 100).toFixed(0)}% intensity
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-slate-500">
                      {signal.notes ?? "Behavioural friction detected"}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="glass rounded-3xl p-8">
            <p className="text-sm uppercase tracking-wide text-slate-400">BuyBot recommendation</p>
            <AnimatePresence mode="wait">
              {offer && (
                <motion.div
                  key={offer.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35 }}
                  className="mt-6 rounded-2xl border border-brand-400/60 bg-brand-500/10 p-6 shadow-lg shadow-brand-900/30"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-semibold text-brand-100">{offer.title}</h3>
                      <p className="mt-3 text-sm text-slate-200">{offer.message}</p>
                    </div>
                    <span className="rounded-full bg-brand-500/50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-50">
                      {offer.incentiveType === "addon"
                        ? "Concierge"
                        : offer.incentiveType === "cash"
                          ? `Save $${offer.incentiveValue}`
                          : `${offer.incentiveValue}% Off`}
                    </span>
                  </div>
                  <div className="mt-6 space-y-3 text-xs text-slate-300">
                    <div className="flex justify-between">
                      <span>Persona fit</span>
                      <span>{offer.personaMatch.includes(persona) ? "Perfect" : "Adjacent"}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Urgency factor</span>
                      <span>{(offer.urgencyScore * 100).toFixed(0)}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Previous recoveries</span>
                      <span>{previousOffers.length}</span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div className="mt-10 space-y-6">
              <PaymentCard provider="Stripe" color="from-sky-500/80 to-blue-600/70" />
              <PaymentCard provider="Razorpay" color="from-indigo-500/80 to-purple-600/60" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PaymentCard({ provider, color }: { provider: string; color: string }) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-gradient-to-br ${color} p-6 shadow-lg shadow-black/40`}
    >
      <div className="flex items-center justify-between">
        <p className="text-sm uppercase tracking-wide text-white/80">
          {provider} one-click ready
        </p>
        <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white">
          2.2s avg
        </span>
      </div>
      <p className="mt-3 text-sm text-white/80">
        We tokenize the preferred payment method, predict authentication friction, and trigger
        fallback flows automatically while the user stays in context.
      </p>
      <div className="mt-4 flex items-center justify-between text-xs text-white/70">
        <span>Biometric-ready</span>
        <span>Adaptive retries</span>
        <span>Fraud aware</span>
      </div>
    </div>
  );
}
