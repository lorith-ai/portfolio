export function Footer() {
  return (
    <footer className="p-12 border-t-4 border-accent bg-black text-white">
      <div className="flex flex-col md:flex-row justify-between items-start gap-8">
        <div className="space-y-4">
          <div className="text-6xl font-bold text-accent">L.KARTHIKEYAN</div>
          <p className="max-w-xs opacity-50 text-xs leading-tight">
            © {new Date().getFullYear()} SYSTEM_ALL_RIGHTS_RESERVED //
            INDEPENDENT_NODE_OPERATOR // PORTFOLIO_V1 // BUILT_ON_RAW_DATA
          </p>
        </div>
        <div className="grid grid-cols-2 gap-12 font-bold">
          <div className="space-y-2">
            <div className="text-accent text-xs">ROOT_NAV</div>
            <a className="block hover:underline" href="#about">
              /ABOUT
            </a>
            <a className="block hover:underline" href="#projects">
              /PROJECTS
            </a>
            <a className="block hover:underline" href="#demos">
              /DEMOS
            </a>
          </div>
          <div className="space-y-2 text-right">
            <div className="text-accent text-xs">META_INFO</div>
            <div>SECURE_CONN: TRUE</div>
            <div>LATENCY: 14MS</div>
            <div>TYPE: ENGINEER</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
