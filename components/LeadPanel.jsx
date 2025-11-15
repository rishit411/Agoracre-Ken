// components/LeadPanel.jsx
export default function LeadPanel() {
  return (
    <section className="w-full bg-black border-t border-white/5" id="pilot">
      <div className="w-full px-6 lg:px-16 2xl:px-24 py-12 lg:py-16">
        <div className="relative rounded-[32px] border border-white/10 bg-gradient-to-r from-emerald-500/10 via-emerald-500/4 to-transparent p-[1px]">
          <div className="rounded-[30px] bg-[#050910] px-6 py-8 sm:px-8 sm:py-9 lg:px-10 lg:py-10 flex flex-col lg:flex-row gap-8 lg:gap-10 items-start">
            {/* LEFT COPY */}
            <div className="w-full lg:w-5/12 space-y-4">
              <p className="text-xs font-semibold tracking-[0.18em] text-emerald-400 uppercase">
                Early access cohort
              </p>

              <h2 className="text-2xl sm:text-3xl font-semibold">
                Start pricing your portfolio in a different way.
              </h2>

              <p className="text-sm sm:text-base text-gray-300">
                The first cohort focuses on office and mixed-use assets with
                recurring leasing decisions. A small, closely supported group to
                prove faster leasing cycles, tighter pricing bands, and real
                liquidity windows.
              </p>

              <p className="text-xs text-gray-400">
                Share a few details and the team will coordinate a short working
                session to see if your portfolio fits the current pilot.
              </p>
            </div>

            {/* RIGHT FORM */}
            <div className="w-full lg:w-7/12">
              <div className="rounded-[28px] bg-black/60 border border-white/10 shadow-[0_18px_80px_rgba(0,0,0,0.65)] px-5 py-6 sm:px-6 sm:py-7 space-y-4">
                <div className="grid gap-4 sm:gap-3 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-gray-300 mb-1.5">
                      Full name
                    </label>
                    <input
                      type="text"
                      placeholder="Alex Mehra"
                      className="w-full rounded-full bg-[#050910] border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-emerald-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1.5">
                      Work email
                    </label>
                    <input
                      type="email"
                      placeholder="alex@fund.com"
                      className="w-full rounded-full bg-[#050910] border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-emerald-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1.5">
                      Mobile or WhatsApp
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 555 000 0000"
                      className="w-full rounded-full bg-[#050910] border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-emerald-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1.5">
                      Your role
                    </label>
                    <select className="w-full rounded-full bg-[#050910] border border-white/10 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-400">
                      <option className="bg-[#050910] text-gray-500">
                        Select role
                      </option>
                      <option className="bg-[#050910]">Asset management</option>
                      <option className="bg-[#050910]">Leasing</option>
                      <option className="bg-[#050910]">Portfolio / CIO</option>
                      <option className="bg-[#050910]">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1.5">
                      Firm / owner name
                    </label>
                    <input
                      type="text"
                      placeholder="Agora Capital Partners"
                      className="w-full rounded-full bg-[#050910] border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-emerald-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-300 mb-1.5">
                      Portfolio focus
                    </label>
                    <input
                      type="text"
                      placeholder="Office, industrial, mixed-use..."
                      className="w-full rounded-full bg-[#050910] border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                </div>

                <div className="mt-2 flex flex-col sm:flex-row sm:items-center gap-3">
                  <button className="inline-flex items-center justify-center rounded-full bg-emerald-500 hover:bg-emerald-400 text-black text-sm font-semibold px-6 py-3 w-full sm:w-auto">
                    Join the AgoraCRE pilot
                  </button>
                  <p className="text-[11px] text-gray-400 sm:ml-2">
                    No extra cost for pilot participants. The goal is to prove
                    impact and workflow fit, not charge platform fees on day one.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
