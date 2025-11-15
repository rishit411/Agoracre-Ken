// components/SocialProof.jsx

export default function SocialProof() {
  return (
    <section
      id="social-proof"
      className="w-full bg-black border-t border-white/5"
    >
      <div className="w-full px-6 lg:px-16 2xl:px-24 pt-12 pb-20 space-y-12">
        {/* ============================= */}
        {/*           HEADER              */}
        {/* ============================= */}
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8 lg:gap-16 items-start">
          <div className="space-y-4">
            <p className="section-label">Social proof</p>

            <h2 className="text-3xl sm:text-4xl font-semibold leading-tight">
              Teams don&apos;t want another dashboard. They want decisions.
            </h2>
          </div>

          {/* Fixed right-side paragraph */}
          <p className="text-gray-300 text-sm sm:text-base max-w-md lg:max-w-lg leading-relaxed">
            These are fictionalised voices, stitched from conversations with
            asset owners, leasing teams, and portfolio managers we spoke to
            while shaping AgoraCRE. The workflows are real — only the names
            have changed.
          </p>
        </div>

        {/* ============================= */}
        {/*         TESTIMONIALS          */}
        {/* ============================= */}
        <div className="grid gap-6 lg:grid-cols-3 pt-6">
          <div className="card-muted space-y-4">
            <p className="text-sm leading-relaxed text-gray-200">
              “For the first time we can answer ‘what if we reprice this
              building today?’ without spinning up a mini-project.”
            </p>
            <p className="text-xs text-gray-400">
              Director of Asset Management, 12-asset office portfolio
            </p>
          </div>

          <div className="card-muted space-y-4">
            <p className="text-sm leading-relaxed text-gray-200">
              “Vacancy used to creep up on us. Now my weekly review starts with
              a single view of exposure, rent bands, and matchable demand.”
            </p>
            <p className="text-xs text-gray-400">
              Leasing Lead, national industrial REIT
            </p>
          </div>

          <div className="card-muted space-y-4">
            <p className="text-sm leading-relaxed text-gray-200">
              “Liquidity windows went from abstract to concrete. We finally
              know what could actually trade in the next 10 business days.”
            </p>
            <p className="text-xs text-gray-400">
              Portfolio Manager, alternatives fund
            </p>
          </div>
        </div>

        {/* ============================= */}
        {/*          LOGO / CHIPS         */}
        {/* ============================= */}
        <div className="pt-8 space-y-4">
          <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
            Early user interest from:
          </p>

          <div className="flex flex-wrap gap-3 text-xs sm:text-sm">
            <span className="inline-flex items-center rounded-full border border-white/15 px-4 py-1.5 bg-white/5">
              UrbanGrid Capital
            </span>
            <span className="inline-flex items-center rounded-full border border-white/15 px-4 py-1.5 bg-white/5">
              Northline RE Partners
            </span>
            <span className="inline-flex items-center rounded-full border border-white/15 px-4 py-1.5 bg-white/5">
              MetroCore Offices
            </span>
            <span className="inline-flex items-center rounded-full border border-white/15 px-4 py-1.5 bg-white/5">
              Atlas Industrial
            </span>
            <span className="inline-flex items-center rounded-full border border-white/15 px-4 py-1.5 bg-white/5">
              CivicSpace Ventures
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
