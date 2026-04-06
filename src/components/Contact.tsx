export function Contact() {
  return (
    <section
      className="min-h-screen flex flex-col items-center justify-center relative p-6 bg-black overflow-hidden"
      id="contact"
    >
      <div className="absolute inset-0 z-0">
        <img
          alt="Hand on keyboard"
          className="w-full h-full object-cover opacity-30 grayscale contrast-150 brightness-50"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeIzdZaIQWhu7VcOXIAgoNX6zVNWLvpHnpBz2q9wMl6CCKeso7gR5XnJ9hwKHz2emcVeQx-K7UhJ0RQOhKYRS-zf1verZceUbTxeedKtFtEdcrwrjVNSBO_FoYTJogfSknJ40kUiugoHxBasjF9jwsWvH4Da6c8E7GwtHU2-N5TihNgEfbSf22JyLrFpWwv9qpuJTYV7tfhRBCuWyBsiag0EE1cmgYXuWkuZmnqxTO8XR8_M_95m2qFZBYLo-Si6YKcIQT7fUY3N46"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>
      </div>
      <div className="relative z-10 text-center w-full max-w-6xl">
        <h2 className="text-[clamp(4rem,20vw,15rem)] font-bold leading-none tracking-tighter text-white brutalist-border p-4 bg-black/50 backdrop-blur-sm">
          CONTACT
          <br />
          ME
        </h2>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <a
            className="px-10 py-6 brutalist-border bg-accent text-white font-bold text-2xl brutalist-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all uppercase"
            href="https://github.com/lorith-ai"
            target="_blank"
            rel="noopener noreferrer"
          >
            GITHUB
          </a>
          <a
            className="px-10 py-6 brutalist-border bg-white text-black font-bold text-2xl brutalist-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all uppercase"
            href="https://www.linkedin.com/in/lorith-karthikeyan-balamurugan-a636b3323/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LINKEDIN
          </a>
          <a
            className="px-10 py-6 brutalist-border bg-white text-black font-bold text-2xl brutalist-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all uppercase"
            href="https://x.com/lxrith"
            target="_blank"
            rel="noopener noreferrer"
          >
            TWITTER
          </a>
          <a
            className="px-10 py-6 brutalist-border bg-white text-black font-bold text-2xl brutalist-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all uppercase"
            href="mailto:lorithkai@gmail.com"
          >
            EMAIL
          </a>
        </div>
      </div>
    </section>
  );
}
