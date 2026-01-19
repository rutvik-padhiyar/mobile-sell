export default function Navbar() {
  return (
    <header className="w-full bg-white border-b">
      <div className="mx-auto max-w-[1440px] px-8">
        <div className="flex h-24 items-center justify-between">

          {/* LOGO */}
          <div>
            <h1 className="text-3xl font-bold tracking-widest text-black">
              PALLEY
            </h1>
            <p className="text-[11px] tracking-widest text-gray-500">
              ACCESSORIES
            </p>
          </div>

          {/* MENU - DESKTOP */}
          <nav className="flex items-center gap-12 text-sm font-medium text-black">
            <a className="hover:text-orange-500">HOME</a>
            <a className="hover:text-orange-500">SHOPS</a>
            <a className="hover:text-orange-500">PRODUCTS</a>
            <a className="hover:text-orange-500">BLOG</a>
            <a className="hover:text-orange-500">PAGES</a>
          </nav>

          {/* ICONS */}
          <div className="flex items-center gap-6 text-black text-lg">
            <span className="cursor-pointer">🔍</span>
            <span className="cursor-pointer">👤</span>
            <span className="cursor-pointer">🤍</span>

            <div className="relative cursor-pointer">
              👜
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-sky-400 text-xs text-white">
                0
              </span>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
