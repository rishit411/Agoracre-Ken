// components/Pricing.jsx

export default function Pricing() {
  return (
    <section
      className="w-full bg-black border-t border-white/5"
      id="pricing"
    >
      <div className="w-full px-6 lg:px-16 2xl:px-24 pt-12 pb-20 space-y-14">

        {/* ============================= */}
        {/*         PRICING HEADER       */}
        {/* ============================= */}

        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8 lg:gap-16 items-end">
          
          {/* Left section */}
          <div className="space-y-4">
            <p className="section-label">Pricing</p>

            <h2 className="text-3xl sm:text-4xl font-semibold leading-tight">
              Priced like software, not like a transaction fee.
            </h2>
          </div>

          {/* Right section — FIXED */}
          <p className="text-gray-300 text-sm sm:text-base max-w-md lg:max-w-lg leading-relaxed">
            Today you pay chunky brokerage, appraisal, and advisory fees every time
            you want to make a move. AgoraCRE is a predictable platform fee that
            lets you make more, smaller, smarter moves — without waiting for a full
            sale or major event.
          </p>
        </div>

        {/* ============================= */}
        {/*     WHAT YOU PAY TODAY       */}
        {/* ============================= */}

        <div className="grid gap-6 lg:grid-cols-2 pt-4">

          {/* Left Card */}
          <div className="card-muted space-y-3">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
              What you pay today
            </p>

            <ul className="text-sm text-gray-300 space-y-2 leading-relaxed">
              <li>• 3–6% broker fees on major sales or recapitalisations.</li>
              <li>• One-off appraisal and consulting fees for each event.</li>
              <li>• Internal team time spent on analysis and coordination.</li>
              <li>• Vacancy and mis-pricing while you wait for process.</li>
            </ul>
          </div>

          {/* Right Card */}
          <div className="card-muted space-y-3">
            <p className="text-xs font-semibold text-emerald-400 uppercase tracking-wide">
              With AgoraCRE
            </p>

            <ul className="text-sm text-gray-300 space-y-2 leading-relaxed">
              <li>• Simple platform fee, aligned to assets on the system.</li>
              <li>• No extra charge for running new scenarios or repricing.</li>
              <li>• Liquidity windows and tenant matches included by default.</li>
              <li>• Fewer large fees to intermediaries, more control kept in-house.</li>
            </ul>
          </div>
        </div>

        {/* ============================= */}
        {/*         PRICING TIERS        */}
        {/* ============================= */}

        <div className="grid gap-6 md:grid-cols-2 pt-4">

          {/* Pilot Portfolio */}
          <div className="card-muted space-y-3">
            <p className="text-sm font-semibold">Pilot portfolio</p>

            <p className="text-2xl font-semibold">$4,000 / month</p>

            <p className="text-xs text-gray-400 leading-relaxed">
              Up to 5 assets, full digital twin, AI pricing, and liquidity windows.
              Designed to prove impact on one slice of your portfolio.
            </p>
          </div>

          {/* Platform Rollout */}
          <div className="card-muted space-y-3">
            <p className="text-sm font-semibold">Platform rollout</p>

            <p className="text-2xl font-semibold">
              Custom, starting below 10 bps AUM
            </p>

            <p className="text-xs text-gray-400 leading-relaxed">
              Volume-based pricing for multi-asset portfolios. Typically replaces
              a mix of point tools and part of external advisory spend.
            </p>
          </div>
        </div>

        {/* ============================= */}
        {/*      EXPLANATORY FOOTNOTE    */}
        {/* ============================= */}

        <p className="text-xs text-gray-400 max-w-3xl pt-2 leading-relaxed">
          Why this is better: instead of paying high, episodic fees whenever you
          want to act, you pay a predictable software-style fee for always-on
          pricing, tenant matching, and liquidity. The upside from better timing
          and lower vacancy usually dwarfs the platform cost.
        </p>

      </div>
    </section>
  );
}
