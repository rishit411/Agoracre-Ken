// components/DigitalTwin.jsx
import Image from "next/image";

export default function DigitalTwin() {
  return (
    <section
      className="w-full bg-black border-t border-white/5"
      id="digital-twin"
    >
      <div className="w-full px-6 lg:px-16 2xl:px-24 pt-2 pb-14 grid gap-10 lg:grid-cols-2 items-center">
        {/* LEFT TEXT BLOCK – EXPANDED CONTENT */}
        <div className="space-y-4">
          <p className="section-label">
            Digital twin engine
          </p>

          <h2 className="text-3xl sm:text-4xl font-semibold leading-tight">
            One live model for each building, not ten static files.
          </h2>

          <p className="text-gray-300 text-sm sm:text-base max-w-xl">
            Each building gets a live digital twin that learns from leasing
            behavior, demand shifts, IoT signals, and operational metrics. The
            twin becomes the single place where pricing, exposure, and risk are
            calculated in real time.
          </p>

          <ul className="space-y-3 text-sm text-gray-300 leading-relaxed">
            <li className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Predictive yield and fair rent bands updated as tours, proposals,
              and signed leases hit the system.
            </li>
            <li className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Live energy and occupancy signals surface under-performing floors,
              buildings, or tenant mixes before they show up in NOI.
            </li>
            <li className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Real-time exposures by tenant, sector, and geography so investors
              and credit teams see the same picture as asset management.
            </li>
            <li className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Scenario layers for “what if we reprice this stack today?” without
              breaking anyone’s spreadsheet or reporting pipeline.
            </li>
          </ul>

          <div className="pt-4 border-t border-white/10 space-y-3 text-sm">
            <p className="text-gray-200">
              Instead of rebuilding models for every board pack or capital
              event, the twin is always on. Teams log in and see the same live
              view of value, risk, and opportunity.
            </p>
            <p className="text-gray-300">
              That means fewer one-off projects, fewer surprises at investment
              committee, and a portfolio that reacts to the market in days
              instead of quarters.
            </p>
          </div>
        </div>

        {/* RIGHT VISUAL */}
        <div className="rounded-3xl p-[1px] bg-gradient-to-br from-emerald-500/20 via-emerald-500/5 to-transparent border border-white/10 shadow-[0_0_70px_rgba(16,185,129,0.18)]">
          <div className="rounded-[26px] bg-[#050910] p-4 md:p-5">
            <Image
              src="/img-twin.png"
              alt="Digital twin overview"
              width={900}
              height={600}
              className="rounded-xl w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
