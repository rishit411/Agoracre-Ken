// components/Tokenization.jsx
export default function Tokenization() {
  return (
    <section
      className="w-full bg-black border-t border-white/5"
      id="tokenization"
    >
      <div className="w-full px-6 lg:px-16 2xl:px-24 pt-10 pb-16 space-y-8">
        <div className="space-y-3 max-w-2xl">
          <p className="section-label">
            Fractional liquidity
          </p>
          <h2 className="text-3xl font-semibold">
            Built for programmatic exits, not one-off sales.
          </h2>
          <p className="text-sm sm:text-base text-gray-300">
            Instead of waiting for a buyer for the entire asset, AgoraCRE lets
            you define liquidity windows and fractional slices tied to the
            digital twin. You decide what&apos;s on the shelf each month.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="card-muted space-y-2">
            <h3 className="text-sm font-semibold">Programmable windows</h3>
            <p className="text-xs text-gray-400">
              Set recurring monthly or quarterly windows for partial exits,
              aligned with your fund strategy and risk profile.
            </p>
          </div>
          <div className="card-muted space-y-2">
            <h3 className="text-sm font-semibold">Investor-ready slices</h3>
            <p className="text-xs text-gray-400">
              Define units by yield, exposure, or geography so investors can
              buy into a clear slice of the portfolio.
            </p>
          </div>
          <div className="card-muted space-y-2">
            <h3 className="text-sm font-semibold">On-chain optional</h3>
            <p className="text-xs text-gray-400">
              Keep it on your own cap table or surface to tokenization rails
              when regulation and partners are aligned.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
