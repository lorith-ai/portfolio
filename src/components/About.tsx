export function About() {
  return (
    <section
      className="px-6 py-24 border-y-2 border-white bg-white text-black"
      id="about"
    >
      <div className="grid grid-cols-12 gap-0">
        <div className="col-span-12 md:col-span-2 border-r-2 border-black p-4">
          <h2 className="text-6xl font-bold vertical-text rotate-180 uppercase">
            ABOUT
          </h2>
        </div>
        <div className="col-span-12 md:col-span-7 p-8 space-y-12">
          <div className="text-4xl md:text-6xl font-bold leading-none tracking-tighter">
            DEVELOPER AND AI RESEARCHER FOCUSING ON LOCAL LLMS, INDIAN
            EDUCATIONAL POLICY TECH, AND COMPETITIVE PROGRAMMING.
          </div>
          <div className="flex flex-wrap gap-4">
            <span className="px-4 py-2 bg-black text-white font-bold">
              #FULL_STACK
            </span>
            <span className="px-4 py-2 bg-black text-white font-bold">
              #GEN_AI
            </span>
            <span className="px-4 py-2 bg-black text-white font-bold">
              #UNREAL_ENGINE
            </span>
            <span className="px-4 py-2 bg-accent text-white font-bold border-2 border-black shadow-[4px_4px_0px_black]">
              #POLICY_TECH
            </span>
          </div>
        </div>
        <div className="col-span-12 md:col-span-3 border-l-2 border-black flex items-center justify-center p-8 bg-black">
          <img
            alt="Technical node graph"
            className="w-full grayscale brightness-150 contrast-150"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFhi6XToTedW6kSMIORRKllde8h1CDuQEWc7ji4mYTmSIMgngCSyJ7yZo7wRiBy2ese1C8ZnZL5PPWN2RHcK3NnSgTR-5HvKmrBvef0qPX0kDUIri6lfemxw5_V5ov35Ptl6c4A-esJgNoofeeEKwP3DImbsV5ig1Zw4MHdkQSIIBRoRSCls7CZqGVyFhZ1xX8Vwnl2yQmM7pygXFXA5OrWwOqHwU8L_w_Hcx0tiqRhTOvNtjeRp0nOaAWIH_FM3WvAk9okq6bWTtq"
          />
        </div>
      </div>
    </section>
  );
}
