import { NextResponse } from "next/server";
import { createRazorpayOrder } from "../../../../lib/agent/offers";

export async function POST(request: Request) {
  const body = await request.json();
  const amount = Number(body.amount ?? 0);
  const currency = body.currency ?? "INR";

  try {
    const order = await createRazorpayOrder(amount, currency);
    return NextResponse.json({
      success: true,
      order
    });
  } catch (error: any) {
    console.error("Razorpay order failed", error);
    return NextResponse.json(
      {
        success: false,
        error: error?.message ?? "Unable to create Razorpay order"
      },
      { status: 500 }
    );
  }
}
