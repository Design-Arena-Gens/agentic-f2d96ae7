import { motion } from "framer-motion";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-16 pb-24 sm:px-12 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-brand-200"
            >
              <span className="h-2 w-2 rounded-full bg-lime-400" />
              Live Conversion AI
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-4xl font-semibold leading-tight text-slate-50 sm:text-5xl lg:text-6xl"
            >
              BuyBot turns checkout hesitation into conversions with{" "}
              <span className="text-brand-300">real-time AI.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-lg text-slate-300 sm:text-xl"
            >
              Detect drop-off signals, trigger hyper-personalized offers, and
              launch one-click payments through Stripe or Razorpay. BuyBot keeps
              revenue flowing by adapting to each shopper in milliseconds.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex flex-wrap items-center gap-4"
            >
              <Link
                href="#demo"
                className="rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-400 hover:shadow-lg hover:shadow-brand-500/30"
              >
                Watch the AI Checkout
              </Link>
              <Link
                href="#analytics"
                className="rounded-full border border-slate-500/60 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-brand-300/70 hover:text-brand-200"
              >
                See optimization data
              </Link>
            </motion.div>
          </div>
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="glass relative rounded-3xl p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Checkout Confidence</span>
                <span className="font-semibold text-lime-400">+28%</span>
              </div>
              <div className="mt-6 space-y-4">
                <div>
                  <p className="text-sm uppercase tracking-wide text-slate-400">
                    Detection timeline
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="h-2 flex-1 rounded-full bg-slate-800">
                      <div className="h-2 w-3/5 rounded-full bg-brand-400" />
                    </div>
                    <span className="text-xs text-brand-200">AI Scanning</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-wide text-slate-400">
                    Offer conversion
                  </p>
                  <div className="mt-2 flex items-center gap-4">
                    <div>
                      <p className="text-2xl font-semibold text-white">61%</p>
                      <p className="text-xs uppercase tracking-wide text-slate-400">
                        Personalized
                      </p>
                    </div>
                    <div>
                      <p className="text-2xl font-semibold text-slate-400">19%</p>
                      <p className="text-xs uppercase tracking-wide text-slate-600">
                        Static
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="glass absolute -bottom-12 -left-8 hidden w-52 rounded-2xl border-slate-700/50 p-5 sm:block"
            >
              <p className="text-xs uppercase tracking-wide text-slate-400">
                One-click checkout
              </p>
              <div className="mt-3 flex items-center gap-3">
                <div className="h-11 w-11 rounded-xl bg-brand-500/40" />
                <div>
                  <p className="text-sm font-semibold text-white">Stripe</p>
                  <p className="text-xs text-slate-400">2.1s to confirm</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <div className="h-11 w-11 rounded-xl bg-brand-500/40" />
                <div>
                  <p className="text-sm font-semibold text-white">Razorpay</p>
                  <p className="text-xs text-slate-400">Skip OTP flow</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
