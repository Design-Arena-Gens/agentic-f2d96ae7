import { useMemo } from "react";
import { motion } from "framer-motion";
import { optimizePlacement, runPricingOptimization } from "../lib/agent/offers";
import { buildAnalyticsSnapshot } from "../lib/analytics/dashboard";
import type { CheckoutScenario } from "../lib/types";

export function AnalyticsPanel({ scenario }: { scenario: CheckoutScenario }) {
  const snapshot = useMemo(() => {
    const placements = optimizePlacement(scenario);
    const pricing = runPricingOptimization(scenario.cartValue);
    return buildAnalyticsSnapshot(placements, pricing);
  }, [scenario]);

  return (
    <section id="analytics" className="px-6 pb-32 sm:px-12 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Optimization war-room.
            </h2>
            <p className="mt-2 max-w-2xl text-slate-300">
              Every intervention feeds the brain. Track recovered revenue, analyze pricing
              elasticity, and ship experiments with guardrails.
            </p>
          </div>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="grid gap-6 md:grid-cols-2">
            <StatCard
              title="Recovered revenue (30d)"
              value={`$${snapshot.recoveredRevenue.toLocaleString(undefined, {
                maximumFractionDigits: 0
              })}`}
              change="+32% vs. last cycle"
            />
            <StatCard
              title="Drop-off reduction"
              value={`${Math.round(snapshot.hesitationDelta * 100)}%`}
              change="Proactive intercepts"
            />
            <StatCard
              title="Avg offer response"
              value={`${snapshot.avgResponseSeconds.toFixed(1)}s`}
              change="Voice + chatbot blend"
            />
            <StatCard
              title="Net conversion lift"
              value={`${(snapshot.lift * 100).toFixed(1)}%`}
              change="From live experiments"
            />
          </div>
          <div className="glass rounded-3xl p-8">
            <p className="text-sm uppercase tracking-wide text-slate-400">
              Placement intelligence
            </p>
            <div className="mt-4 space-y-4">
              {snapshot.placements.map((placement) => (
                <motion.div
                  key={placement.area}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35 }}
                  viewport={{ once: true }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-brand-100">
                      {placement.area.toUpperCase()}
                    </p>
                    <span className="text-xs text-lime-300">
                      +{(placement.uplift * 100).toFixed(1)} pts
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-white">{placement.headline}</p>
                  <p className="mt-2 text-xs text-slate-300">{placement.copy}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="glass rounded-3xl p-8">
            <p className="text-sm uppercase tracking-wide text-slate-400">Pricing engine</p>
            <div className="mt-4 space-y-4">
              {snapshot.pricing.map((pricing) => (
                <div
                  key={pricing.productId}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-white">{pricing.productId}</p>
                    <span className="text-xs text-brand-100">
                      {(pricing.expectedConversionLift * 100).toFixed(1)}% lift
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-3 text-xs text-slate-300">
                    <div>
                      <p>Base</p>
                      <p className="text-sm font-semibold text-white">
                        ${pricing.basePrice.toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <p>Recommended</p>
                      <p className="text-sm font-semibold text-brand-100">
                        ${pricing.recommendedPrice.toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <p>Margin</p>
                      <p className="text-sm font-semibold text-slate-100">
                        ${pricing.expectedMargin.toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <p>Confidence</p>
                      <p className="text-sm font-semibold text-slate-100">
                        {(pricing.confidence * 100).toFixed(0)}%
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="glass rounded-3xl p-8">
            <p className="text-sm uppercase tracking-wide text-slate-400">Experiment log</p>
            <div className="mt-4 space-y-4">
              {snapshot.experiments.map((experiment) => (
                <div
                  key={experiment.id}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <div className="flex items-center justify-between text-xs uppercase tracking-wide">
                    <span className="font-semibold text-brand-200">{experiment.name}</span>
                    <span
                      className={experiment.result === "win" ? "text-lime-300" : "text-amber-300"}
                    >
                      {experiment.result}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-white">{experiment.description}</p>
                  <p className="mt-2 text-xs text-slate-300">
                    Conversion delta: {(experiment.conversionLift * 100).toFixed(1)}%
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({ title, value, change }: { title: string; value: string; change: string }) {
  return (
    <div className="glass flex h-full flex-col justify-between rounded-3xl p-6">
      <div>
        <p className="text-sm uppercase tracking-wide text-slate-400">{title}</p>
        <p className="mt-4 text-3xl font-semibold text-white">{value}</p>
      </div>
      <p className="mt-6 text-xs uppercase tracking-wide text-brand-200">{change}</p>
    </div>
  );
}
