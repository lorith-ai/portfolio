export const site = {
  name: "Lorith Karthikeyan",
  fullName: "Lorith Karthikeyan Balamurugan",
  url: "https://lorith-portfolio.netlify.app",
  role: "AI/ML engineer",
  description:
    "Lorith Karthikeyan builds AI systems and software for real use: local LLM assistants, markerless motion capture, compositing pipelines for virtual production and full-stack products. Lead AI Developer at Stage Unreal, co-founder of Blurokin, B.Tech CSE (AI & ML) at SRMIST Chennai.",
  location: "Chennai, India",
  email: "lorithkai@gmail.com",
  resume: "/Lorith_Karthikeyan_Resume.pdf",
  links: [
    { label: "GitHub", href: "https://github.com/lorith-ai" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/lorith-karthikeyan-balamurugan-a636b3323/" },
    { label: "Instagram", href: "https://www.instagram.com/lxrith/" },
    { label: "X", href: "https://x.com/IamLorith" },
  ],
};

export interface Role {
  org: string;
  title: string;
  when: string;
  where?: string;
  href?: string;
  about?: string;
  points: string[];
}

export const experience: Role[] = [
  {
    org: "Stage Unreal",
    title: "Lead AI Developer",
    when: "Current",
    where: "Chennai and Hyderabad",
    href: "https://stage-unreal-website.vercel.app",
    about:
      "A virtual production studio and Unreal Engine Service Partner, founded by cinematographer Manoj Paramahamsa and VFX supervisor Srinivas Mohan. The studio offers LED and green-screen virtual production, motion capture, camera tracking, previz, photogrammetry and training. The points below are my own work within it.",
    points: [
      "Built the compositing pipeline used on the studio's green-screen virtual production shots: AI mattes, edge refinement, real shadow extraction, sun-matched relighting and floor-locked tracking.",
      "Set up and ran a markerless multi-person motion capture pipeline (Pose2Sim, OpenSim, Unreal Engine 5.7), as an alternative to suits for previz.",
      "Wrote a C++ Unreal Engine plugin that simulates the studio's THOR six-axis camera robot with its real joint limits.",
      "Built an offline RAG assistant over Unreal Engine documentation for NDA work, and stabilised LLaVA fine-tuning on a 48 GB A6000.",
      "Trained character LoRAs and packaged ComfyUI workflows for consistent-character storyboards and AI previz.",
      "Automate post-production through DaVinci Resolve scripting, Blender and Unreal MCP connections: showreels, event films and BTS edits.",
    ],
  },
  {
    org: "Blurokin",
    title: "Co-founder, technology",
    when: "Current",
    where: "Chennai",
    href: "https://blurokin.site",
    about:
      "An early-stage B2B software company. We are honest about being early: there are no launched products yet.",
    points: [
      "Lead technical direction: the company website, company profile and the product roadmap (HRMS, billing and ERP-style business software).",
      "Building the first client engagement: WhatsApp automation for a textile shop that sends a computer-generated bill after payment, then personalised offers.",
    ],
  },
  {
    org: "IEEE Computational Intelligence Society, SRMIST Ramapuram",
    title: "Secretary",
    when: "Current",
    points: ["Run the student chapter's communication, event coordination and AI/ML activities."],
  },
  {
    org: "Vantage",
    title: "Head",
    when: "Current",
    points: ["Lead the club and its organising team."],
  },
  {
    org: "Lumen Studios",
    title: "Co-founder",
    when: "2026",
    points: ["A small website studio started with two friends, building sites for Chennai businesses."],
  },
  {
    org: "Vallal Sabapathy Matriculation Higher Secondary School",
    title: "Community Connect volunteer",
    when: "Jun – Jul 2026",
    points: [
      "Trained teachers to use AI tools in their teaching for two weeks, then taught students in Grades 6 to 12 how AI works, where it helps and how to use it responsibly.",
    ],
  },
  {
    org: "Opportive",
    title: "Data analytics intern",
    when: "Jul – Aug 2025",
    points: ["Data analysis internship alongside the company's data analytics course."],
  },
  {
    org: "Gateway Solutions",
    title: "Software support intern",
    when: "Earlier",
    points: ["Supported Node.js website workflows."],
  },
  {
    org: "CHiPSET",
    title: "Technical member",
    when: "Earlier",
    points: ["Ran Blender workshops, made PC-building content, and helped organise and supervise events."],
  },
];

export const education = {
  degree: "B.Tech, Computer Science and Engineering (Artificial Intelligence and Machine Learning)",
  school: "SRM Institute of Science and Technology, Ramapuram, Chennai",
  when: "2024 – 2028 (expected)",
};

export const recognition: { what: string; detail: string }[] = [
  { what: "2nd place, SSN IEEE CIS Ideathon 2026", detail: "“The Sardine Protocol”: swarm intelligence (Boids, PSO, stigmergy, ant-colony routing) pitched for an assigned brief." },
  { what: "20th of 400 teams, THREX 2026", detail: "Hackathon placement." },
  { what: "EY Techathon 6.0", detail: "Reached round two with Vehicle Care AI." },
  { what: "Smart India Hackathon 2026", detail: "OmniEye, video to 3D point cloud, as part of a team." },
];

export interface ExpertiseArea {
  name: string;
  text: string;
  tools: string[];
}

export const expertise: ExpertiseArea[] = [
  {
    name: "Applied AI and LLM systems",
    text: "Retrieval pipelines, local models and tool-using agents built so the model cannot claim something happened when it didn't. I prefer local inference where privacy or cost matters.",
    tools: ["Python", "PyTorch", "CUDA", "Ollama", "Llama, Qwen, gpt-oss", "RAG with FAISS and ChromaDB", "LLaVA fine-tuning", "LoRA", "Gemini API", "MCP"],
  },
  {
    name: "Computer vision",
    text: "Pose estimation and 3D reconstruction, video matting and keying, and face embeddings, mostly applied to film and production problems where the output has to survive a cinematographer's eye.",
    tools: ["OpenCV", "Pose2Sim", "OpenSim", "OpenPose", "EasyMocap", "Robust Video Matting", "CorridorKey", "InsightFace", "Homography and camera calibration"],
  },
  {
    name: "Product engineering",
    text: "Typed, tested applications with real users, real money and real failure modes, deployed on free tiers where possible and documented so someone else can run them.",
    tools: ["TypeScript", "React", "Next.js", "FastAPI", "Node.js and Fastify", "PostgreSQL and Drizzle", "Supabase", "Firebase", "Vitest", "Docker", "Vercel and Netlify", "Git"],
  },
  {
    name: "Real-time and creative technology",
    text: "Unreal Engine work from C++ plugins to Movie Render Queue, plus automation of the tools artists use every day.",
    tools: ["Unreal Engine 5 (C++, Python, Live Link)", "Blender", "DaVinci Resolve scripting", "ComfyUI and Flux", "Higgsfield", "Virtual production"],
  },
];

export interface FilmItem {
  title: string;
  body: string;
  meta: string;
  image?: { src: string; alt: string; w: number; h: number };
  href?: string;
}

export const filmWork: FilmItem[] = [
  {
    title: "ALIBI",
    meta: "Short film for STPI's IMAGE lab, Government of India, Stage Unreal",
    body: "A two-minute sci-fi thriller built to demonstrate CyberGaffer lighting, the THOR robotic camera and green-screen virtual production. A suspect describes her night, and each place she names is built around her chair, until a change of light reveals the footprints that break her story. I developed the script and the environment kits, including this Unreal Engine freight yard.",
    image: { src: "/media/alibi-freightyard-0240", alt: "Unreal Engine render of a container freight yard at dusk, stacked shipping containers lining a lane toward a gantry crane", w: 1600, h: 900 },
  },
  {
    title: "AI previsualisation for a Tamil feature film",
    meta: "Feature film in production",
    body: "Shot divisions from the screenplay, consistent-character storyboards built from locked reference sheets, VFX inpainting and relighting of plates (including a custom Python relight for a meteor's approaching light), and in-film phone map animations. Details stay private until the film is released.",
  },
  {
    title: "Shore Temple digital twin, live performance",
    meta: "India GDC 2026 pavilion, Stage Unreal",
    body: "A live demo concept for two performers in Xsens suits: a dancer performing the 108 karanas while a sculptor carves each held pose, with the dancer's live mocap frozen into stone statues in Unreal Engine.",
  },
  {
    title: "PickleBall Pro",
    meta: "Mobile 3D sports game",
    body: "Singles pickleball against an AI opponent with three difficulty levels, several venues from a club court to a skyline rooftop, and touch controls for movement, hitting and serving.",
    image: { src: "/media/pickleball-18", alt: "Gameplay on a blue club court: the player at the baseline, the AI opponent across the net, a score panel and on-screen move and hit controls", w: 1600, h: 738 },
  },
  {
    title: "Editing and motion",
    meta: "DaVinci Resolve and code-rendered motion graphics",
    body: "Stage Unreal's 2026 showreel, the STPI IMAGE lab inauguration film, BTS reels from virtual production shoots, the launch film for the Viyan AVGC-XR Centre of Excellence, a promo for TANCAM's TN-BOTIFY robotics competition and a STEM-lab promo. I direct the cut; much of the assembly, grading and checking runs through Resolve scripting and AI agents I set up.",
  },
  {
    title: "Aerial and personal work",
    meta: "DJI Mavic 3 Cine, posted on Instagram as @lxrith",
    body: "Drone films of Chennai during Diwali, Korattur Lake and St. Philomena's Cathedral in Mysuru, and ride edits from the Himalayas, shot, cut and graded myself.",
    href: "https://www.instagram.com/lxrith/",
  },
];
