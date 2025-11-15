// components/Navbar.jsx
"use client";

import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="w-full fixed top-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="flex items-center justify-between px-6 lg:px-16 py-4">
        {/* LEFT: LOGO (icon + text) */}
        <Link href="/" className="flex items-center gap-2">
          {/* Make sure this file exists in /public (you had favicon.png earlier) */}
          <Image
            src="/favicon.png"          // change if your logo file has a different name
            alt="AgoraCRE logo"
            width={28}
            height={28}
            className="rounded-full"
            priority
          />
          <span className="text-white font-semibold text-xl">
            AgoraCRE
          </span>
        </Link>

        {/* CENTER: NAV TABS */}
        <div className="hidden md:flex items-center space-x-10">
          <a
            href="#problem"
            className="text-base lg:text-lg font-medium text-white/80 hover:text-white transition"
          >
            Problem
          </a>
          <a
            href="#ai-advantage"
            className="text-base lg:text-lg font-medium text-white/80 hover:text-white transition"
          >
            AI Advantage
          </a>
          <a
            href="#digital-twin"
            className="text-base lg:text-lg font-medium text-white/80 hover:text-white transition"
          >
            Digital Twin
          </a>
          <a
            href="#tokenization"
            className="text-base lg:text-lg font-medium text-white/80 hover:text-white transition"
          >
            Tokenization
          </a>
          <a
            href="#pricing"
            className="text-base lg:text-lg font-medium text-white/80 hover:text-white transition"
          >
            Pricing
          </a>
          <a
            href="#pilot"
            className="text-base lg:text-lg font-medium text-white/80 hover:text-white transition"
          >
            Pilot
          </a>
        </div>

        {/* RIGHT: CTA BUTTON */}
        <a
          href="#pilot"
          className="px-6 py-2 rounded-full bg-emerald-500 text-black text-base lg:text-lg font-semibold hover:bg-emerald-400 transition"
        >
          Get Early Access
        </a>
      </div>
    </nav>
  );
}
