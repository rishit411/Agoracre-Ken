// components/AIAdvantage.jsx
import Image from "next/image";

export default function AIAdvantage() {
  return (
    <section
      id="ai-advantage"
      className="w-full bg-black border-t border-white/5"
    >
      <div className="w-full px-6 lg:px-16 2xl:px-24 pt-10 pb-12 grid gap-10 lg:grid-cols-2 items-center">
        {/* LEFT CONTENT */}
        <div className="space-y-5">
          <p className="section-label">
            AI advantage
          </p>

          <h2 className="text-3xl sm:text-5xl font-semibold leading-tight">
            AI that prices demand, not memory.
          </h2>

          <p className="text-gray-300 text-sm sm:text-base max-w-xl">
            Every rent call today is stitched together from old decks, partial
            comps, and whatever data is easiest to find. AgoraCRE learns from
            live tenant behavior to price buildings as the market shifts —
            not months later.
          </p>

          <ul className="space-y-3 text-gray-300 text-sm leading-relaxed pt-1">
            <li className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Learns from leasing velocity, tenant mix, demand signals, and
              exposure shifts in real time.
            </li>
            <li className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Generates true fair-value rent bands instead of static comp
              tables that go out of date the moment they&apos;re emailed.
            </li>
            <li className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Flags mispriced space instantly, before vacancy quietly eats
              into NOI.
            </li>
          </ul>

          <div className="pt-4 border-t border-white/10 space-y-3 text-sm text-gray-300">
            <p>
              Teams stop guessing. Leasing stops reacting. Pricing becomes
              continuous — like a live market, not a quarterly project.
            </p>
          </div>
        </div>

        {/* RIGHT VISUAL CARD */}
        <div className="rounded-3xl p-[1px] bg-gradient-to-br from-emerald-500/20 via-emerald-500/5 to-transparent border border-white/10 shadow-[0_0_70px_rgba(16,185,129,0.15)]">
          <div className="rounded-[26px] bg-[#050910] p-4 md:p-5">
            <Image
              src="/img-token.png"
              alt="AI pricing and demand model"
              width={900}
              height={650}
              className="rounded-xl w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
