import type { IndexEntry, Project } from "./types";

/**
 * Selected work, in display order (ranked by technical depth and relevance).
 * Every claim here traces back to project files, READMEs or working sessions.
 * Anything not verified is left out rather than estimated.
 */
export const projects: Project[] = [
  {
    slug: "markerless-motion-capture",
    title: "Markerless multi-actor motion capture",
    summary:
      "Two performers, four ordinary cameras, no suits or markers. Calibrated, triangulated and solved to 3D, then retargeted onto Unreal Engine characters that land exactly where the actors stood.",
    category: "Computer vision",
    context: "Stage Unreal R&D",
    role: "Led capture design, calibration, processing and the Unreal integration",
    status: "Research",
    year: "2026",
    stack: ["Pose2Sim", "OpenSim IK", "Python", "CUDA / ONNX Runtime", "ChArUco calibration", "Unreal Engine 5.7", "IK Retargeter"],
    image: {
      src: "/media/mocap-b02-overlay",
      alt: "Two actors shaking hands in a studio, overlaid with two Unreal Engine mannequins posed from the solved motion data",
      w: 832,
      h: 468,
      caption: "Take B_02: the real camera and the Unreal render blended 50/50. The mannequins are driven by the solved data.",
    },
    study: {
      overview: [
        "The studio already works with Xsens inertial suits and an optical markerless system. I set out to test whether a much cheaper setup could produce usable multi-person motion: four older consumer cameras in the corners of a room at the MGR Film Institute, two performers in everyday clothes, and an open-source solver.",
        "The pipeline goes from raw footage to animated Unreal Engine characters, with a virtual camera matched to a real one so the result can be checked by overlaying the two.",
      ],
      problem: [
        "Suit-based and commercial optical capture are expensive to run for every previz session, and suits take setup time per performer. For blocking, previz and reference work the studio needed a way to capture several people at once with equipment it already had.",
        "Doing that with uncalibrated, unsynchronised consumer cameras raises three hard problems: recovering each camera's lens and position, aligning recordings that were never genlocked, and keeping two people's identities apart when they touch or overlap.",
      ],
      why: [
        "Motion capture is where computer vision meets filmmaking most directly. A working markerless pipeline turns a research tool into something a production team can actually use on a shoot day.",
      ],
      role: [
        "I designed the capture workflow and calibration plan, set up and ran the processing environment on the GPU machines, processed the pilot takes and built the Unreal Engine side: import, retargeting and the matched camera used for verification.",
      ],
      architecture: {
        intro: "Each take runs through the same stages, from shoot-day preparation to a verified overlay in Unreal.",
        stages: [
          { title: "Calibrate", detail: "Intrinsics once per camera from an A4 ChArUco board (5 × 8, 25 mm). Extrinsics from measured tape marks on the floor." },
          { title: "Sync", detail: "A clap and a jump at the start of every take give a shared audio and motion event to align the four recordings." },
          { title: "Detect", detail: "2D pose estimation per camera on the GPU (CUDA / ONNX Runtime), 22 body keypoints per person." },
          { title: "Associate and triangulate", detail: "Pose2Sim matches each person across views and triangulates 3D keypoints, then a Butterworth filter removes jitter." },
          { title: "Solve", detail: "OpenSim inverse kinematics fits a skeleton to the keypoints. Output is exported as FBX/BVH." },
          { title: "Retarget and verify", detail: "Unreal Engine 5.7 IK Retargeter maps motion onto the UE5 Mannequin. A virtual camera uses camera 1's solved position, orientation and lens for a 50/50 overlay." },
        ],
      },
      challenges: [
        {
          title: "Calibrating with a ChArUco board",
          body: "The stable Pose2Sim release could only read plain chessboards. I ran the main branch, which carried an upstream ChArUco fix, in a separate environment from a stable install kept for demos, so one could not break the other.",
        },
        {
          title: "Cameras that were never synchronised",
          body: "The cameras have no shared timecode, so every take starts with a clap and a jump. Both give a sharp event that can be found in the audio and in the motion itself.",
        },
        {
          title: "Two people in contact",
          body: "Handshakes and close passes are where identity swaps happen. Takes were planned with distinct clothing (blue shirt, checked shirt) so each solved track can be checked against the footage.",
        },
        {
          title: "Proving the result lines up",
          body: "A skeleton that looks plausible on its own can still be in the wrong place. Matching Unreal's camera to camera 1's solved pose and lens, then blending the render over the footage, shows immediately whether feet and hands land where they should.",
        },
      ],
      implementation: [
        "Pilot shoot with four cameras in the corners of the room and three takes (A, B, C) covering walking, crossing and a handshake.",
        "Take B_02 is 19 seconds at 50 fps; take C_01 is 17.5 seconds. Both performers were solved in each.",
        "Two Python virtual environments with PyTorch and ONNX Runtime on CUDA: Pose2Sim main for this project, the PyPI release for the stable demo.",
        "A printable shoot-day workflow and a tape-marker reference so the setup can be repeated without me.",
        "Comparison runs against single-camera approaches to understand what the extra cameras actually buy.",
        "Earlier at the studio I worked with EasyMocap, XRMoCap and OpenPose for multi-camera capture across multiple GPUs; this pipeline replaces that setup.",
      ],
      gallery: [
        { src: "/media/mocap-b02-camera", alt: "Reference camera view of two actors shaking hands in a studio room with light stands", w: 832, h: 468, caption: "Reference camera 1, lens-corrected." },
        { src: "/media/mocap-b02-unreal", alt: "Two Unreal Engine mannequins shaking hands on a grey ground plane", w: 832, h: 468, caption: "The same moment in Unreal Engine 5.7, seen from the matched camera." },
        { src: "/media/mocap-c01-overlay", alt: "Overlay of two walking actors with Unreal mannequins aligned on top of them", w: 832, h: 468, caption: "Take C_01 overlay: two performers walking past each other." },
      ],
      outcome: [
        "Both performers in each pilot take were solved to 3D and retargeted onto Unreal characters, and the matched-camera overlays line up with the footage.",
        "The live figure on this page plays the raw triangulated keypoints from take B_02.",
        "This is still an evaluation. I have not yet measured accuracy against the studio's commercial system, so I make no accuracy claims here.",
      ],
      next: [
        "Score the solved motion against the studio's optical system on the same take.",
        "A live prototype that tracks in near real time for on-set previz.",
        "Better identity handling for longer contact, such as dance partnering.",
      ],
    },
  },
  {
    slug: "virtual-production-compositing",
    title: "Compositing pipeline for green-screen virtual production",
    summary:
      "A scripted keying, shadow and relighting pipeline that turns green-screen plates and Unreal Engine backgrounds into final-looking composites, with keys that hold hair and feet, and shadows that follow the scene's sun.",
    category: "Computer vision for film",
    context: "Stage Unreal",
    role: "Designed and built the pipeline; iterated shot by shot with the VFX team",
    status: "Delivered",
    year: "2026",
    stack: ["Python", "OpenCV", "FFmpeg", "Robust Video Matting", "CorridorKey", "DaVinci Resolve Fusion", "Unreal Engine 5", "Unreal MCP"],
    study: {
      overview: [
        "Stage Unreal shoots performers on a green stage, often with CyberGaffer lighting and a tracked camera, and replaces the background with an Unreal Engine environment. Pulling a clean key is only the first step: a composite reads as fake as soon as edges shimmer, feet float, shadows disappear or the light comes from the wrong side.",
        "I built a scripted compositing pipeline that runs outside the editor on the GPU, plus Fusion node setups for shots the editors wanted to adjust themselves. It has been used on studio test shoots, a government demo film and an 18-shot Paris street sequence.",
      ],
      problem: [
        "The footage is often compressed, so chroma keys go blocky around hair and lose thin details like chair legs. Real on-set shadows are thrown away with the green. Moving cameras make the comp slide against the background. When the background's sun moves, the actor's lighting and shadows have to move with it.",
        "Each of these had to be solved per shot, under client feedback such as “her leg keying is bad” or “shadows look floating”, without re-shooting.",
      ],
      why: [
        "Virtual production is where my two worlds meet: it is a computer vision problem, and the result is judged by a film audience's eye. Automating it means artists spend their time on taste, not rotoscoping.",
      ],
      role: [
        "I wrote the pipeline (matte generation, edge refinement, shadow extraction, relighting, grading and rendering) and the Fusion versions. I also populated Unreal backgrounds with traffic, pedestrians and birds through the Unreal MCP. The studio shot the plates and set the creative direction.",
      ],
      architecture: {
        intro: "A shot moves through matte, shadow, light and finish passes. Each pass writes intermediate files, so a single stage can be re-run when one note comes back.",
        stages: [
          { title: "Plates", detail: "Green-screen foreground, tracked Unreal background, and a clean plate where available." },
          { title: "Matte", detail: "An AI person matte (Robust Video Matting, later CorridorKey 2.0) combined with a colour-difference key. Edges are refined with a guided filter against full-resolution luma." },
          { title: "Shadows", detail: "Real on-set shadows extracted by comparing the plate with the clean plate, plus contact shadows at the feet, temporally smoothed to avoid flicker." },
          { title: "Lock", detail: "A per-frame homography on the floor plane (actors masked out) stops feet and props sliding against the background." },
          { title: "Light", detail: "Despill, light wrap and rim light matched to the background. For a moving sun, cast shadows are re-projected per frame in the sun's direction." },
          { title: "Finish", detail: "Grain matching and a shared grade, rendered as ProRes 422 HQ masters with H.264 review copies." },
        ],
      },
      challenges: [
        {
          title: "Hair on compressed footage",
          body: "A pure chroma key turned hair into blocks. Using the AI matte for the body and refining edges against full-resolution luma kept hair intact without the semi-transparent body that AI mattes alone can produce.",
        },
        {
          title: "Shadows that move with the sun",
          body: "On one shot the background's sun moves across the frame. I tracked its position and re-cast the actor's shadow every frame, so it points down-left at the start and swings to down-right as the sun crosses. The shadow only darkens the ground, never the actor.",
        },
        {
          title: "Sliding feet",
          body: "Simple scale and position correction could not follow the floor's perspective. Solving a homography on the floor plane, with the actors masked out of the tracking, removed the slip.",
        },
        {
          title: "Measuring flicker instead of eyeballing it",
          body: "For the Paris sequence I measured hair-edge flicker per shot. Temporal refinement cut it by roughly 30 to 40 percent (for example 0.049 to 0.033 on one shot), and two shots that stayed high were flagged for manual attention instead of being passed as done.",
        },
      ],
      implementation: [
        "Python, OpenCV and FFmpeg on the GPU, with each pass cached to disk so a single note does not force a full re-render.",
        "Fusion node comps generated for every shot of the Paris sequence, so editors could keep adjusting inside DaVinci Resolve.",
        "Unreal Engine 5.8 street level populated per take with cars, MetaHuman pedestrians on root-locked walk cycles, and birds, each in its own subsequence, then rendered through Movie Render Queue.",
        "Before and after checks on full-resolution crops at the head, hands and feet for every revision.",
      ],
      outcome: [
        "Final composites delivered for studio lighting-test shots (bounce board, negative fill and a moving sun), for a government demo shot, and for all 18 shots of the Paris street sequence.",
        "The pipeline has become the studio's reference approach. Later shots are briefed as “the same comp and shadow treatment as before”.",
      ],
      next: [
        "Package the passes as a single command-line tool with per-shot config files.",
        "Move the matte and shadow passes closer to real time for on-set preview.",
      ],
    },
  },
  {
    slug: "digi-abhinaya",
    title: "Digi Abhinaya",
    summary:
      "A mobile-first management platform for a Bharatanatyam school of about 150 students: batches, attendance, monthly fees with late fees, payment links, WhatsApp notifications and monthly reports.",
    category: "Full-stack product",
    context: "Built for Shalini's Abhinaya Natyalaya",
    role: "Sole engineer: architecture, database, application, testing and deployment",
    status: "Staging",
    year: "2026",
    stack: ["Next.js 16", "TypeScript", "PostgreSQL", "Drizzle ORM", "Supabase", "Vercel", "Vitest", "Razorpay", "WhatsApp Cloud API"],
    study: {
      overview: [
        "Digi Abhinaya runs the administration of my mother's Bharatanatyam school, Shalini's Abhinaya Natyalaya. The teacher runs the school from her phone, so the main flow is built for one hand: sign in, today's classes, pick a batch, mark everyone present, tap the absentees, save.",
        "Behind that flow sit students and parents (with siblings), recurring batches and schedules, monthly invoicing with a one-time late fee, cash and UPI payments, refunds, scheduled reminders and a monthly report as a PDF and a WhatsApp summary.",
      ],
      problem: [
        "The school's records lived in notebooks and chat threads. Fees were chased by hand, attendance was hard to total, and nobody could see at a glance who owed what.",
      ],
      why: [
        "It is a real organisation with real constraints: a non-technical primary user, money involved, parents who expect WhatsApp rather than email, and no budget for paid infrastructure. It is the project where I learned the most about shipping carefully.",
      ],
      role: [
        "I built it end to end: requirements, data model, application, security review, tests and the staging and production setup. An earlier iteration, NatyaOS (Next.js 15 and Supabase), came first. Its security review is where I found the role-escalation bug described below.",
      ],
      architecture: {
        intro: "One Next.js application with no separate backend service. PostgreSQL is the single source of truth.",
        stages: [
          { title: "Clients", detail: "The teacher's phone (installable web app) and parents opening payment links from WhatsApp." },
          { title: "Next.js app", detail: "Pages and server actions for all admin work. Payment and webhook routes under /api." },
          { title: "Adapters", detail: "Razorpay for online payments and the Meta WhatsApp Cloud API, behind interfaces with simulated versions for test mode." },
          { title: "Jobs", detail: "An hourly scheduler tick generates invoices, applies late fees, sends reminders and builds the monthly report." },
          { title: "Data", detail: "PostgreSQL through Drizzle migrations: students, parents, batches, sessions, attendance, invoices, payments and an audit log." },
        ],
      },
      challenges: [
        {
          title: "A privilege-escalation bug in row-level security",
          body: "In NatyaOS, a review of the Supabase policies showed that the policy letting users update their own profile also let them change their own role to admin. I closed it with a BEFORE UPDATE trigger that blocks role changes from non-admins, and since then I run a security review before generating any CRUD code.",
        },
        {
          title: "Money that must never be wrong",
          body: "Invoices, the one-time late fee, waivers and refunds are covered by unit tests. Payment webhooks are signature-verified, and the tests also run with the server clock in UTC, as on Vercel, so date maths cannot drift by a day.",
        },
        {
          title: "Safe by default",
          body: "Out of the box the app runs in test mode: a local database, a simulated payment gateway and a WhatsApp adapter that only logs. Nothing reaches a real parent until someone deliberately configures production.",
        },
        {
          title: "Staging and production kept apart",
          body: "Staging and production are separate Supabase projects and Vercel deployments. Production only moves by fast-forward to a commit already accepted on staging, and both databases are checked to have the same schema fingerprint.",
        },
      ],
      implementation: [
        "Roles, an audit log, rate limiting and webhook signature verification.",
        "Monthly report in the app, as a PDF and as a WhatsApp summary, plus CSV exports.",
        "School branding (name, logo, colours, contacts) loaded from a branding folder once, then editable in Settings, so the same code can serve another school.",
        "The project check (type-check, lint, 160 tests across 13 files, production build) passes. The staging smoke test passed 30 of 30.",
        "A production runbook and backup procedure, with a backup taken and restored to prove it works.",
      ],
      outcome: [
        "Staging was accepted by the school in October 2026. Production infrastructure is set up and verified but not yet in use, and online payments and WhatsApp stay switched off until their credentials and message templates are approved.",
      ],
      next: [
        "Import the real student list and go live.",
        "Enable Razorpay and WhatsApp once credentials and templates are approved.",
      ],
    },
  },
  {
    slug: "jarvis",
    title: "Jarvis",
    summary:
      "A fully local AI assistant for a Windows PC. One FastAPI backend does the thinking and the doing; a floating desktop orb and a phone web app are thin clients of it. No subscriptions and no cloud inference.",
    category: "Applied AI",
    context: "Personal project",
    role: "Designed and built it, and use it daily",
    status: "In use",
    year: "2026",
    stack: ["Python", "FastAPI", "Ollama", "gpt-oss 20B", "faster-whisper", "Piper TTS", "PySide6", "PWA", "Playwright", "Tailscale"],
    study: {
      overview: [
        "Jarvis is a voice and text assistant that runs on my own GPU through Ollama. It controls the PC (apps, volume, brightness, files, screenshots), reports GPU and CPU health, researches the web and answers with sources, finds places through OpenStreetMap, reads and summarises email, blocks calendar time, sets reminders, indexes my notes and PDFs for questions, and can describe what is on screen.",
        "Every tool lives in the backend, so anything I add appears on the desktop orb and on my phone at the same time. The phone reaches the PC over Tailscale.",
      ],
      problem: [
        "Commercial assistants are either cloud-only, subscription-based or unable to act on my own machine. I wanted one assistant that could do real work locally and safely, including actions with consequences such as sending email.",
      ],
      why: [
        "It is the most direct way to learn what makes local LLM agents reliable: tool design, failure handling and the boundary between what a model may decide and what a person must confirm.",
      ],
      role: [
        "I designed and built it twice. The second version was rebuilt from a list of hard-won lessons from the first.",
      ],
      architecture: {
        intro: "Speech and text come in through either client, and the backend runs a tool loop against the local model.",
        stages: [
          { title: "Clients", detail: "PySide6 floating orb with idle, listening, thinking and speaking states, and an installable PWA served at /app." },
          { title: "Speech", detail: "faster-whisper for speech to text, falling back to CPU int8 when CUDA libraries are missing. Piper for text to speech, streamed sentence by sentence." },
          { title: "Brain", detail: "FastAPI tool loop over Ollama (gpt-oss 20B), with a recovery pass for tool calls the model emits as text." },
          { title: "Tools", detail: "PC control, hardware stats, web research, places, Gmail and Calendar (one OAuth token with combined scopes), Spotify, GitHub, Playwright for WhatsApp Web and Amazon." },
          { title: "Memory", detail: "Conversations saved and searchable, facts learned over time, and a folder index for notes and PDFs." },
        ],
      },
      challenges: [
        {
          title: "Models that bluff",
          body: "A smaller model would claim an email was sent when the tool had failed. Every tool now returns a plain sentence and never raises, so the model always sees what really happened, and errors reach the user as readable text, not a server error.",
        },
        {
          title: "Consequential actions stay with a person",
          body: "Sending email or a WhatsApp message is never a model decision. The model drafts, then deterministic Send and Cancel buttons call plain endpoints. Amazon automation adds to cart and stops there.",
        },
        {
          title: "Choosing the model by behaviour",
          body: "qwen2.5 14B produced garbled multilingual text with literal tool-call JSON. I moved to gpt-oss 20B, which fits in the laptop's 16 GB of VRAM, and kept the recovery pass for the cases that still slip through.",
        },
        {
          title: "Library drift",
          body: "Piper's synthesis API was renamed between versions, and pycaw's volume interface changed. Pinning versions and wrapping each library behind a thin adapter kept those breakages to one file.",
        },
      ],
      implementation: [
        "Runs on an RTX 3080 laptop GPU with 16 GB of VRAM under Windows 11.",
        "Background jobs: “in the background, research X and tell me”, or “tonight at 8, summarise my email”.",
        "A daily brief at sign-in: weather, to-dos, important emails and today's calendar.",
        "Optional local wake word on the desktop orb.",
      ],
      outcome: [
        "In daily use on my own machine. The code is private for now because it is tied to my accounts.",
      ],
      next: [
        "Separate the tool layer into an MCP server so other agents can use the same tools.",
        "Run on the ESP32-S3 handheld I am planning, as a remote voice front end.",
      ],
    },
  },
  {
    slug: "thor-robot-rig",
    title: "THOR camera robot simulator for Unreal Engine",
    summary:
      "A C++ Unreal Engine plugin that recreates the studio's six-axis motion-control camera robot with its real joint limits, so moves can be planned in previz before the arm ever turns on.",
    category: "Real-time engineering",
    context: "Stage Unreal",
    role: "Built the plugin",
    status: "Delivered",
    year: "2026",
    stack: ["Unreal Engine 5", "C++", "CineCamera", "Procedural mesh", "Enhanced Input (Xbox controller)", "UMG"],
    study: {
      overview: [
        "The studio owns a Zinema Motion THOR camera robot, a motion-control rig built on the fruitcore HORST1000 six-axis arm. Directors want to plan robot moves in previz, but Unreal's built-in crane and rail rigs cannot represent a six-axis arm or its limits.",
        "I built a ThorRig plugin that carries a CineCamera on a kinematic model of the real arm, enforces each axis's limits, and can be driven live from an Xbox controller.",
      ],
      problem: [
        "A move that looks great in previz is useless if the real arm cannot reach it. Without the robot's actual limits in the engine, every planned shot had to be re-checked on the physical rig.",
      ],
      why: [
        "It connects software directly to hardware on set, and turns a spec sheet into something a cinematographer can feel with a controller.",
      ],
      role: [
        "I wrote the C++ plugin, the input mapping and the on-screen status panel, and modelled the arm from the manufacturer's data.",
      ],
      architecture: {
        intro: "Real-world data feeds a kinematic model that drives the camera.",
        stages: [
          { title: "Specs", detail: "Joint ranges and reach from Zinema's THOR spec sheet. The 570 mm pedestal height comes from the same sheet." },
          { title: "Geometry", detail: "Arm link dimensions and meshes taken from the manufacturer's HORST1000 STEP file." },
          { title: "Kinematics", detail: "A six-axis chain in C++ that clamps every joint to its real limits." },
          { title: "Control", detail: "Xbox controller mapping through Enhanced Input." },
          { title: "Feedback", detail: "A panel listing every axis angle that turns red when a joint hits its limit." },
        ],
      },
      challenges: [
        {
          title: "Incomplete source data",
          body: "The STEP model had the arm but not the pedestal. I took the pedestal height from the separate THOR spec sheet so the camera's height off the floor matches the real rig.",
        },
        {
          title: "Debug drawing in the shot",
          body: "When looking through the robot's camera, the rig's lens-direction debug arrow rendered huge in frame. Debug drawing now hides whenever the robot camera is the active view; the panel already shows the same information.",
        },
      ],
      implementation: [
        "The robot is built from a procedural mesh modelled on the STEP geometry, replacing early placeholder boxes.",
        "Robot moves are previewed through the attached CineCamera with real lens settings.",
      ],
      outcome: [
        "Delivered to the studio as a plugin for previz on robot shots.",
        "Groundwork for the studio's plan to build its own robot control software with native Unreal Engine and FreeD / Live Link integration.",
      ],
      next: [
        "Export planned moves as keyframes the physical robot can execute.",
        "Collision volumes for the stage and set pieces.",
      ],
    },
  },
  {
    slug: "qsign",
    title: "QSIGN",
    summary:
      "Document notarisation that combines a Bell test on a quantum circuit with post-quantum signatures. A certificate is accepted only if five independent checks pass.",
    category: "Security and quantum computing",
    context: "QuantAthon, RIT 2026",
    role: "Team lead and developer",
    status: "Hackathon build",
    year: "2026",
    stack: ["Python", "FastAPI", "Qiskit Aer", "IBM Quantum Runtime", "ML-DSA-65", "React", "Vite", "ReportLab", "Ollama (IBM Granite)"],
    study: {
      overview: [
        "QSIGN issues a PDF certificate for a document, with a QR code for verification. The proof is built from a document fingerprint, a quantum measurement that a classical process cannot fake, a circuit bound to that specific document, and a quantum-safe signature.",
      ],
      problem: [
        "The classical signatures most notarisation relies on (RSA, ECDSA, Ed25519) are all broken by Shor's algorithm on a fault-tolerant quantum computer. Documents signed today may need to stay verifiable after that happens.",
      ],
      why: [
        "It was a chance to work on a problem where the security argument has to be precise, and to measure the trade-offs rather than claim them.",
      ],
      role: [
        "Built during the hackathon as team lead and developer. My work covered the FastAPI backend, the quantum circuit, the signature layer and a reproducible benchmark suite.",
      ],
      architecture: {
        intro: "A certificate is accepted only if all five layers pass. Each one defends against a different attack.",
        stages: [
          { title: "Fingerprint", detail: "SHA-256 of the file. Defeats tampering." },
          { title: "Quantum origin", detail: "Bell–CHSH value above the classical bound of 2.0. Defeats classical fabrication." },
          { title: "Bound circuit", detail: "The circuit is derived from this document. Defeats replaying a proof across documents." },
          { title: "Post-quantum signature", detail: "ML-DSA-65 with a persistent issuer identity. Defeats forgery, including by a quantum attacker." },
          { title: "Audit", detail: "Every issuance and verification is logged, and the certificate is rendered as a PDF with a QR code." },
        ],
      },
      challenges: [
        {
          title: "Showing the cost of quantum safety honestly",
          body: "ML-DSA-65 is far slower and larger than classical schemes: about 48 ms to sign a 100 KB payload versus under 2 ms for RSA-3072, with a 3,309-byte signature. The benchmark report states that trade-off openly instead of hiding it.",
        },
        {
          title: "Making the simulator fast enough",
          body: "Running one simulator job per correlator was slow. Sharing one simulator instance and batching all correlators into a single job took the pipeline from 590 ms to 202 ms, 2.92 times faster.",
        },
      ],
      implementation: [
        "Bell–CHSH pipeline on Qiskit's AerSimulator. Measured CHSH values sit around 2.83, at the quantum limit of 2√2 and well above the classical bound of 2, and the spread narrows as shots increase.",
        "A data point recorded on real IBM hardware (ibm_marrakesh), kept separate from simulator results.",
        "Benchmarks reproducible with one command, writing CSVs and charts.",
      ],
      outcome: [
        "A working end-to-end demo: notarise, verify, inspect the quantum proof and read the audit log.",
      ],
      next: [
        "Error mitigation measured on real hardware rather than the simulator.",
      ],
    },
  },
  {
    slug: "viso-sentinel",
    title: "Viso Sentinel",
    summary:
      "Consent-first face verification for AI-generated media. If uploaded content contains a registered person's face, it cannot be released until that person approves.",
    category: "Computer vision and privacy",
    context: "THREX 2026 hackathon",
    role: "Team lead and developer",
    status: "Hackathon build",
    year: "2026",
    stack: ["Python", "FastAPI", "InsightFace", "RetinaFace", "pgvector", "Next.js", "React"],
    study: {
      overview: [
        "Generative tools make it trivial to put a real person's face into content they never agreed to. Viso Sentinel flips the default: identity owners register their face, creators upload content, and any match starts a consent request the owner can approve or reject.",
      ],
      problem: [
        "Deepfake detection asks whether something is fake. For the people in it, the more useful question is whether they agreed to it being made.",
      ],
      why: [
        "Privacy is a design constraint, not a feature. The system was built so that it never needs to keep anyone's photo.",
      ],
      role: [
        "Built during the hackathon as team lead and developer: the face-matching service, the consent workflow and the two dashboards.",
      ],
      architecture: {
        intro: "Matching happens on embeddings, and a person decides every outcome.",
        stages: [
          { title: "Register", detail: "An identity owner uploads a face. RetinaFace detects it and InsightFace turns it into an embedding. Only the embedding is stored." },
          { title: "Upload", detail: "A creator uploads AI-generated content, which is scanned for faces." },
          { title: "Match", detail: "Cosine similarity against registered embeddings, with a threshold and an explainable confidence score." },
          { title: "Consent", detail: "A match creates a pending request with a UUID token. The owner approves or rejects it." },
          { title: "Release", detail: "Approved content can be downloaded, and anyone can validate its token." },
        ],
      },
      challenges: [
        {
          title: "Storing as little as possible",
          body: "The database holds face embeddings, consent status and a content hash with its token, never the raw face images.",
        },
        {
          title: "Getting InsightFace running on Windows",
          body: "The face library needed native build tools on Windows. The fixes were written up as setup guides so the rest of the team could run it.",
        },
      ],
      implementation: [
        "REST endpoints for registering faces, uploading content, listing, approving and rejecting requests, checking status and validating tokens.",
        "Two dashboards: one for identity owners, one for creators.",
      ],
      outcome: [
        "A working prototype of the full consent loop on images, built within the hackathon.",
      ],
      next: [
        "Video and real-time scanning.",
        "Portable consent tokens that platforms can check.",
      ],
    },
  },
];

/** More projects, shown as a table. Short, factual, no case-study pages. */
export const moreWork: IndexEntry[] = [
  {
    title: "AGORA",
    glyph: "O(L²)",
    short: "Multi-agent economic simulation on local LLMs, with a bargaining oracle checked against brute force first.",
    featured: true,
    what: "Multi-agent economic simulation as a research kernel. A Coase-bargaining oracle, an O(L²) dynamic program, is validated against brute force before any LLM agents run. Agents run on local models through Ollama.",
    context: "Research",
    stack: "Python, Ollama, Qwen3 8B",
    year: "2026",
    status: "Research",
  },
  {
    title: "Offline RAG for Unreal Engine docs",
    short: "Air-gapped assistant over Unreal Engine docs for NDA projects, on local Llama and Qwen.",
    what: "Air-gapped assistant over Unreal Engine documentation for NDA projects, using local Llama and Qwen models with a FAISS index and a Gradio interface.",
    context: "Stage Unreal",
    stack: "Python, FAISS, Llama, Qwen, Gradio",
    year: "2025",
    status: "Delivered",
  },
  {
    title: "LLaVA fine-tuning setup",
    short: "Made LLaVA fine-tuning stable on a single 48 GB A6000 and documented the setup.",
    what: "Got multimodal fine-tuning of LLaVA stable on a single 48 GB NVIDIA A6000 by resolving device-map and memory-fragmentation failures, and documented the configuration for the team.",
    context: "Stage Unreal",
    stack: "PyTorch, LLaVA, CUDA",
    year: "2025",
    status: "Delivered",
  },
  {
    title: "Character LoRAs and storyboard workflow",
    short: "Per-character LoRAs that keep faces and wardrobe steady across storyboard shots.",
    what: "Per-character LoRAs that keep faces, wardrobe and proportions stable across shots, packaged as reusable ComfyUI workflows for screenplay-to-storyboard previz.",
    context: "Stage Unreal",
    stack: "ComfyUI, Flux, Stable Diffusion, LoRA",
    year: "2025",
    status: "Delivered",
  },
  {
    title: "MirrorQA",
    short: "Synthetic personas walk through a website and score its friction from 0 to 100.",
    what: "B2B platform that sends synthetic personas through a website and scores friction from 0 to 100. Architecture fully specified across ten documents (PRD, HLD, ADRs, API contract); the first build slice is under way.",
    context: "Startup project",
    stack: "Python, LLM agents, browser automation",
    year: "2026",
    status: "In development",
  },
  {
    title: "FitFind AI and MALLAT-Minds",
    short: "Explainable internship matching for students: the top five picks, each with reasons. Scaffolded with Lovable.",
    what: "Internship recommendations for students with explainable matching. Scores weight degree, skills, location and sector, and show the top five with reasons. Includes certificate submission and an admin view. Scaffolded with Lovable. MALLAT-Minds is the related team version.",
    context: "Personal and team",
    stack: "React, TypeScript, Vite",
    year: "2025",
    status: "Working prototype",
    repo: "https://github.com/lorith-ai/fitfind-ai",
  },
  {
    title: "Nexus Tools",
    glyph: "{ }",
    short: "Manager for developer-tool stacks. Gemini sorts the tools through a server-side proxy, so keys stay off the browser.",
    what: "Manager for curated developer-tool stacks. Gemini auto-categorises tools through a server-side proxy, so keys never reach the browser. Firestore rules, per-user rate limiting and secret scanning in CI.",
    context: "Personal",
    stack: "React, Firebase, Gemini",
    year: "2025",
    status: "Live",
    href: "https://nexustoolskit.netlify.app",
    repo: "https://github.com/lorith-ai/Nexus-Tools",
  },
  {
    title: "Sonara",
    glyph: "dB",
    short: "Live threat map for wildlife reserves that hears gunshots, chainsaws and distress calls.",
    featured: true,
    what: "Live threat map for wildlife reserves. Simulated acoustic sensors stream audio, a classifier tags gunshots, chainsaws and distress calls, and alerts reach a dashboard over WebSocket. Runs fully locally.",
    context: "Infinity Hacks, solo",
    stack: "Python, Gemini, WebSocket, React",
    year: "2026",
    status: "Hackathon build",
  },
  {
    title: "AI Fairness Proxy (Nidhi AI)",
    glyph: "p(x)",
    short: "Sits in front of a deployed model, finds features that stand in for protected attributes and neutralises them.",
    featured: true,
    what: "A proxy that sits in front of a deployed model and catches bias. Gemini infers which input features act as stand-ins for protected attributes, a mitigation layer neutralises them before prediction, and a live dashboard audits every decision. Demonstrated on a deliberately biased logistic-regression model trained on the UCI Adult income data, with alerts streamed to BigQuery and Pub/Sub.",
    context: "Google Developer Hackathon 2026",
    stack: "Python, FastAPI, scikit-learn, Gemini, BigQuery, Pub/Sub, React",
    year: "2026",
    status: "Hackathon build",
    repo: "https://github.com/lorith-ai/Nidhi-AI",
  },
  {
    title: "Email Daily Digest",
    short: "Browser extension that summarises the last day of Gmail with a local Llama 3.2.",
    what: "Browser extension that summarises the last 24 hours of Gmail with a local Llama 3.2 model through Ollama. A small FastAPI service starts silently with Windows.",
    context: "Personal",
    stack: "Python, FastAPI, Gmail API, Ollama, Chrome extension (Manifest V3)",
    year: "2026",
    status: "Working prototype",
    repo: "https://github.com/lorith-ai/Email-Daily-Digest",
  },
  {
    title: "OmniEye",
    glyph: "A*",
    short: "Camera placements, blind spots and intruder paths from a phone 3D scan. My fork of a Hacktech 2026 team's project.",
    featured: true,
    what: "Security planning for indoor spaces: upload a phone 3D scan and get camera placements, blind spots, glare risk across the day and A* intruder paths, with an LLM scoring how important each room is. My fork of a Hacktech 2026 team's project, Sentinel, adds free OpenAI-compatible models, a cross-platform dev setup and error handling that keeps raw phone scans usable.",
    context: "Smart India Hackathon, built on another team's project",
    stack: "Next.js, Three.js, FastAPI, trimesh, Llama 3.3 via Groq",
    year: "2026",
    status: "Hackathon build",
    repo: "https://github.com/lorith-ai/OmniEye",
  },
  {
    title: "EduLegis.AI",
    short: "Question answering over UGC and AICTE education regulations.",
    what: "Question answering over UGC and AICTE education regulations, with retrieval from a vector store of the policy documents.",
    context: "Hacksprint 2.0",
    stack: "FastAPI, ChromaDB, Gemini, React",
    year: "2026",
    status: "Hackathon build",
  },
  {
    title: "CiviBridge",
    short: "Voice-first caseworker that helps citizens find and apply for government benefits.",
    what: "Voice-first civic caseworker that helps citizens find and apply for government benefits, with multilingual support and a WhatsApp channel.",
    context: "AI for Bharat",
    stack: "React, speech recognition, WhatsApp",
    year: "2026",
    status: "Hackathon build",
  },
  {
    title: "Vehicle Care AI and CarCompass",
    short: "Predictive maintenance dashboard on a Lovable scaffold; I built the live telemetry simulation behind it.",
    what: "Predictive maintenance dashboard for automotive manufacturers, plus CarCompass, a companion app for car owners. Both were scaffolded with Lovable; I added the real-time vehicle telemetry simulation that drives the dashboard.",
    context: "EY Techathon 6.0",
    stack: "React, TypeScript, Vite",
    year: "2025",
    status: "Hackathon build",
    repo: "https://github.com/lorith-ai/vehiclecareaimahindra",
  },
  {
    title: "Forge",
    short: "AI fitness PWA with photo calorie tracking and adaptive plans, on free tiers only.",
    what: "Personal AI fitness PWA: food-photo calorie tracking, adaptive TDEE, training and meal plans, and a daily brief, on free tiers only.",
    context: "Personal",
    stack: "React, Fastify, Firestore, Gemini, Zod",
    year: "2026",
    status: "In development",
  },
  {
    title: "NetFlow",
    short: "Simulator that follows one web request through DNS, ARP, NAPT, BGP, TCP, TLS and HTTP.",
    what: "Interactive simulator that follows a web request through DNS, ARP, NAPT, BGP, TCP, TLS and HTTP.",
    context: "Computer Networks course, team of three",
    stack: "Web",
    year: "2026",
    status: "Delivered",
    repo: "https://github.com/Friedayy/net-flow",
  },
  {
    title: "Stage Unreal website",
    glyph: "www",
    short: "The studio's website, rebuilt: services, training, equipment and credits.",
    what: "The studio's website, rebuilt from scraped content of the old site: services, training, equipment and credits.",
    context: "Stage Unreal",
    stack: "Web",
    year: "2026",
    status: "Live",
    href: "https://stage-unreal-website.vercel.app",
  },
  {
    title: "MRG Consultancy website",
    short: "Consultancy site with a Gemini tool that turns a business idea into a launch plan.",
    what: "Website for a Chennai tax and company-registration consultancy, with a Gemini-powered tool that turns a business idea into a launch plan: names, a compliance checklist for Indian law and next steps.",
    context: "Client work",
    stack: "React, Vite, Tailwind CSS, Framer Motion, Gemini",
    year: "2025",
    status: "Working prototype",
    repo: "https://github.com/lorith-ai/mrg-website",
  },
];
