import { HyperText } from "./ui/HyperText";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-[100] bg-black border-b-2 border-white mix-blend-difference">
      <div className="flex justify-between items-stretch h-16">
        <div className="px-6 flex items-center border-r-2 border-white bg-accent text-black font-bold text-xl">
          <HyperText>L.KARTHIKEYAN.SYS [V1.0]</HyperText>
        </div>
        <div className="hidden md:flex flex-1">
          <a
            className="px-8 flex items-center border-r-2 border-white hover:bg-white hover:text-black transition-none"
            href="#about"
          >
            /ABOUT
          </a>
          <a
            className="px-8 flex items-center border-r-2 border-white hover:bg-white hover:text-black transition-none"
            href="#projects"
          >
            /PROJECTS
          </a>
          <a
            className="px-8 flex items-center border-r-2 border-white hover:bg-white hover:text-black transition-none"
            href="#demos"
          >
            /DEMOS
          </a>
          <a
            className="px-8 flex items-center border-r-2 border-white hover:bg-white hover:text-black transition-none"
            href="#contact"
          >
            /CONTACT
          </a>
        </div>
        <button className="px-8 bg-white text-black font-bold hover:bg-accent transition-none">
          [ACCESS_TERMINAL]
        </button>
      </div>
    </nav>
  );
}
