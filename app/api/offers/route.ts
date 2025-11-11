import { NextResponse } from "next/server";
import { detectHesitationScenario, generateSignals, suggestOffer } from "../../../lib/agent/hesitation";
import { craftOfferMessage } from "../../../lib/agent/offers";
import type { OfferSuggestion, ShopperPersona } from "../../../lib/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const persona = (searchParams.get("persona") ?? "bargain_hunter") as ShopperPersona;
  const cartValue = Number(searchParams.get("value") ?? 199);

  const baseOffer: OfferSuggestion = suggestOffer(
    detectHesitationScenario(cartValue, persona, generateSignals(persona), [])
  );

  const scenario = detectHesitationScenario(cartValue, persona, generateSignals(persona), []);
  const crafted = await craftOfferMessage(scenario, baseOffer);

  return NextResponse.json(crafted);
}
