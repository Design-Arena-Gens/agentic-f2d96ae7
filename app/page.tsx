'use client';

import { useMemo, useState } from "react";
import { Hero } from "../components/Hero";
import { FeatureGrid } from "../components/FeatureGrid";
import { CheckoutDemo } from "../components/CheckoutDemo";
import { AnalyticsPanel } from "../components/AnalyticsPanel";
import { IntegrationCallouts } from "../components/IntegrationCallouts";
import { Footer } from "../components/Footer";
import type { CheckoutScenario } from "../lib/types";
import { detectHesitationScenario, generateSignals } from "../lib/agent/hesitation";

export default function Page() {
  const [scenario, setScenario] = useState<CheckoutScenario>(() => {
    const persona = "bargain_hunter" as const;
    const cartValue = 249;
    return detectHesitationScenario(
      cartValue,
      persona,
      generateSignals(persona),
      []
    );
  });

  const scenarioMemo = useMemo(() => scenario, [scenario]);

  return (
    <main className="space-y-4">
      <Hero />
      <FeatureGrid />
      <CheckoutDemo onScenarioChange={setScenario} />
      <AnalyticsPanel scenario={scenarioMemo} />
      <IntegrationCallouts />
      <Footer />
    </main>
  );
}
