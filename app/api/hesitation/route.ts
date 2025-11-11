import { NextResponse } from "next/server";
import { detectHesitationScenario } from "../../../lib/agent/hesitation";
import type { CheckoutScenario, OfferSuggestion } from "../../../lib/types";

const inMemoryEvents: {
  scenario: CheckoutScenario;
  offer: OfferSuggestion | null;
  createdAt: number;
}[] = [];

export async function POST(request: Request) {
  const payload = await request.json();
  const scenario = payload.scenario as CheckoutScenario;
  const offer = payload.offer as OfferSuggestion | null;
  const normalizedScenario = detectHesitationScenario(
    scenario.cartValue,
    scenario.persona,
    scenario.signals,
    scenario.previousOffers ?? []
  );
  inMemoryEvents.push({
    scenario: normalizedScenario,
    offer,
    createdAt: Date.now()
  });

  return NextResponse.json({
    status: "logged",
    eventsTracked: inMemoryEvents.length
  });
}

export async function GET() {
  return NextResponse.json({
    events: inMemoryEvents.slice(-20)
  });
}
