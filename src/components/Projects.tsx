export function Projects() {
  return (
    <section className="px-6 py-24 space-y-2" id="projects">
      <h2 className="text-[12vw] font-bold text-accent text-right leading-none mb-12">
        PROJECTS.DIR
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="brutalist-border p-6 bg-black hover:bg-accent hover:text-black transition-none group">
          <div className="flex justify-between items-start mb-8">
            <span className="text-4xl font-bold">01</span>
            <span className="material-symbols-outlined text-4xl">terminal</span>
          </div>
          <h3 className="text-5xl font-bold mb-4">PATHFINDER</h3>
          <p className="mb-8 opacity-70">
            AI CAREER ADVISOR PROTOTYPE DESIGNED FOR INDIAN STUDENTS. MAPPING
            FUTURE PATHS VIA RAW DATA PROCESSING.
          </p>
          <div className="border-t border-current pt-4 font-bold">
            [EXECUTE_REQUEST]
          </div>
        </div>
        <div className="brutalist-border p-6 bg-white text-black mt-12 md:mt-[-4rem]">
          <div className="flex justify-between items-start mb-8">
            <span className="text-4xl font-bold">02</span>
            <span className="material-symbols-outlined text-4xl">policy</span>
          </div>
          <h3 className="text-5xl font-bold mb-4">EDULEGIS</h3>
          <p className="mb-8 opacity-70">
            AI TOOL FOR NAVIGATING UGC AND AICTE EDUCATIONAL POLICIES. LEGAL
            PARSING AT SCALE.
          </p>
          <div className="border-t border-black pt-4 font-bold text-accent">
            [RUN_SCAN]
          </div>
        </div>
        <div className="brutalist-border p-6 bg-accent text-white brutalist-shadow z-20">
          <div className="flex justify-between items-start mb-8">
            <span className="text-4xl font-bold">03</span>
            <span className="material-symbols-outlined text-4xl">memory</span>
          </div>
          <h3 className="text-5xl font-bold mb-4">GHOSTCHAT</h3>
          <p className="mb-8 font-bold">
            BROWSER-BRAIN LOCAL LLM INTERFACE. CUSTOM UI. CUSTOM AUTH. NO CLOUD
            DEPENDENCIES.
          </p>
          <div className="border-t border-white pt-4 font-bold">
            [OPEN_LOCAL_NODE]
          </div>
        </div>
        <div className="brutalist-border p-6 bg-black md:ml-12">
          <div className="flex justify-between items-start mb-8">
            <span className="text-4xl font-bold">04</span>
            <span className="material-symbols-outlined text-4xl">videocam</span>
          </div>
          <h3 className="text-5xl font-bold mb-4">UNREAL MOCAP</h3>
          <p className="mb-8 opacity-70">
            AI-DRIVEN MOTION CAPTURE SOLUTION USING ZED CAMERA FOR UNREAL
            ENGINE. SKELETAL DATA STREAMING.
          </p>
          <div className="border-t border-white pt-4 font-bold">
            [CONNECT_CAMERA]
          </div>
        </div>
      </div>
    </section>
  );
}
