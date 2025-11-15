// components/Story.jsx
export default function Story() {
  return (
    <section
      className="w-full bg-black border-t border-white/5"
      id="problem"
    >
      <div className="w-full px-6 lg:px-16 2xl:px-24 pt-10 pb-16 grid gap-10 lg:gap-14 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] items-start">
        {/* LEFT */}
        <div className="space-y-5">
          <p className="section-label">
            Why the current stack feels so painful
          </p>

          <h2 className="text-3xl sm:text-4xl font-semibold leading-tight">
            The experience is broken today.
          </h2>

          <p className="text-gray-300 text-sm sm:text-base max-w-xl">
            If you manage commercial properties, you probably live this every
            quarter. Nothing moves as fast as your capital or risk profile
            needs. A single vacancy or rate change turns into a multi-week
            scramble while spreadsheets, email chains, and broker calls try to
            catch up.
          </p>

          <ul className="space-y-2 text-sm text-gray-300">
            <li className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>
                Leasing cycles start with hunting for old decks, rent rolls, and
                “version_final_really_final.xlsx”.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>
                Pricing is stitched together from partial comps, broker memory
                and whatever data is easiest to find.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>
                Liquidity usually means a six-to-nine month process to sell the
                entire asset.
              </span>
            </li>
          </ul>

          <div className="flex flex-wrap gap-3 pt-2 text-xs text-gray-400">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Leasing decisions based on stale files
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Liquidity measured in months, not days
            </span>
          </div>
        </div>

        {/* RIGHT */}
        <div className="card-muted space-y-3 lg:mt-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
            What teams describe today
          </p>

          <p className="text-sm text-gray-200">
            “We don&apos;t really have a live view. By the time we pull data,
            clean it, send it around and agree on a number, the market has
            moved and the tenant has three other options.”
          </p>

          <p className="text-sm text-gray-300">
            Asset management feels like running a portfolio in slow motion:
            pricing decisions are episodic, tenant matching is manual, and
            liquidity only appears when a full sale is on the table.
          </p>

          <p className="text-sm text-gray-300">
            It&apos;s not that the team is bad. The tools were built for
            one-off deals, not live digital twins, automated tenant matching,
            or fractional liquidity. AgoraCRE exists to give asset owners a
            different default.
          </p>
        </div>
      </div>
    </section>
  );
}
