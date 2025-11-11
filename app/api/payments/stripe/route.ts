import { NextResponse } from "next/server";
import { createStripePaymentIntent } from "../../../../lib/agent/offers";

export async function POST(request: Request) {
  const body = await request.json();
  const amount = Number(body.amount ?? 0);
  const currency = body.currency ?? "usd";

  try {
    const intent = await createStripePaymentIntent(amount, currency);
    return NextResponse.json({
      success: true,
      intent
    });
  } catch (error: any) {
    console.error("Stripe intent failed", error);
    return NextResponse.json(
      {
        success: false,
        error: error?.message ?? "Unable to create payment intent"
      },
      { status: 500 }
    );
  }
}
