// components/Footer.jsx
export default function Footer() {
  return (
    <footer className="w-full bg-black border-t border-white/10">
      <div className="w-full px-6 lg:px-16 2xl:px-24 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-gray-400">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-white text-sm">AgoraCRE</span>
          <span className="hidden sm:inline-block text-gray-500">
            AI operating system for commercial real estate
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <span>© {new Date().getFullYear()} AgoraCRE</span>
          <span className="hidden sm:inline-block">Privacy</span>
          <span className="hidden sm:inline-block">Security</span>
          <span className="hidden sm:inline-block">Contact</span>
        </div>
      </div>
    </footer>
  );
}
