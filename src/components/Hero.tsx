export function Hero() {
  return (
    <section className="min-h-screen pt-32 pb-24 px-6 flex flex-col md:flex-row gap-0">
      <div className="md:w-3/4 brutalist-border p-8 bg-black relative z-10">
        <h1 className="text-[clamp(3rem,12vw,10rem)] font-bold leading-none mb-12 text-glitch">
          LORITH
          <br />
          KARTHIKEYAN
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t-2 border-white pt-8">
          <div className="space-y-4">
            <span className="text-accent font-bold">[ENGINE_STATUS: ACTIVE]</span>
            <p className="text-xl leading-tight">
              SPECIALIZING IN GEN-AI, COMPUTER SCIENCE, AND COMPLEX DATA
              STRUCTURES. MAPPING THE UNFILTERED DATA STREAM.
            </p>
          </div>
          <div className="flex flex-col justify-end text-right">
            <p className="opacity-60 text-sm">
              // BUILDING ROBUST AI-DRIVEN APPLICATIONS
              <br />
              // CINEMATIC WORKFLOWS: UNREAL ENGINE
              <br />
              // LOCATION: 127.0.0.1
            </p>
          </div>
        </div>
      </div>
      <div className="md:w-1/4 relative mt-[-4rem] md:mt-0 md:ml-[-10%] z-20">
        <div className="brutalist-border p-2 bg-white brutalist-shadow">
          <img
            alt="Lorith Karthikeyan Profile"
            className="w-full grayscale contrast-125 brightness-75"
            src="/profile.jpg"
          />
        </div>
        <div className="mt-4 p-4 brutalist-border bg-black text-xs space-y-1">
          <div>_IMG_SOURCE: PORTRAIT_RENDER</div>
          <div>_RES: 2048x2048</div>
          <div>_ENCODING: RAW_DATA</div>
        </div>
      </div>
    </section>
  );
}
