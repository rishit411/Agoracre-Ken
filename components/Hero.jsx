// components/Hero.jsx
import Image from "next/image";

export default function Hero() {
  return (
    <section className="w-full bg-black overflow-hidden">
      {/* FULL-WIDTH WRAPPER – no max-w, only padding */}
      <div className="w-full px-6 lg:px-16 2xl:px-24 pt-16 lg:pt-20 pb-10 flex flex-col lg:flex-row items-center lg:items-center gap-10 lg:gap-14">
        {/* LEFT COLUMN */}
        <div className="w-full lg:w-1/2 space-y-6">
          <p className="text-xs font-semibold tracking-[0.17em] text-emerald-400 uppercase">
            AI operating system for commercial real estate
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.3rem] font-semibold leading-[1.1]">
            Turn your commercial properties into live, AI-priced,
            continuously tradable digital assets.
          </h1>

          <p className="text-gray-300 text-sm sm:text-base max-w-xl">
            AgoraCRE builds real-time digital twins, automates pricing and
            leasing with AI, and unlocks fractional liquidity so asset owners get
            speed, transparency, and control without changing brokers or managers.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <button className="inline-flex items-center justify-center rounded-full bg-emerald-500 hover:bg-emerald-400 text-black text-sm font-semibold px-6 py-3">
              Get Early Access
            </button>
            <button className="inline-flex items-center justify-center rounded-full border border-gray-600 hover:border-gray-400 text-sm font-semibold px-6 py-3">
              Book a 20 minute demo
            </button>
          </div>

          {/* Micro proof pills */}
          <div className="flex flex-wrap gap-2 pt-2 text-[11px] text-gray-300">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1">
              Vacancy lower by 11% in 90 days
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1">
              Pricing variance within 5% of appraisal
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1">
              Liquidity windows within 10 business days
            </span>
          </div>
        </div>

        {/* RIGHT: Hero card */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[760px] xl:max-w-[840px]">
            <div className="rounded-[32px] bg-gradient-to-br from-emerald-500/20 via-emerald-500/5 to-transparent border border-white/10 p-[1px] shadow-[0_30px_120px_rgba(16,185,129,0.35)]">
              <div className="rounded-[30px] bg-[#050910] p-4 sm:p-5 md:p-6">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-medium text-gray-300 tracking-wide">
                    Portfolio overview
                  </p>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-medium text-emerald-300">
                    Live digital twin
                  </span>
                </div>

                <div className="relative rounded-2xl overflow-hidden border border-white/8 bg-black/60">
                  <Image
                    src="/hero-dashboard.png"
                    alt="AgoraCRE dashboard"
                    width={1200}
                    height={720}
                    priority
                    className="w-full h-auto"
                  />
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3 text-[11px] text-gray-300">
                  <div>
                    <p className="text-gray-500">NOI (run-rate)</p>
                    <p className="text-sm font-semibold">$4.06M</p>
                  </div>
                  <div>
                    <p className="text-gray-500">Occupancy</p>
                    <p className="text-sm font-semibold">
                      91.3%{" "}
                      <span className="text-emerald-400 text-[10px]">+1.1%</span>
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Next liquidity window</p>
                    <p className="text-sm font-semibold">8 days</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pointer-events-none absolute -inset-10 -z-10 rounded-[40px] bg-emerald-500/10 blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
