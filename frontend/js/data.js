/* Portfolio content. Text comes from site/CONTENT-2026.md (the October 2026 resume), word for word. */
window.DATA = {
  name: "Pavan Nadimpalli",
  title: "Software Engineer · AI & Data Applications",
  tagline: "I build Python backends, React and Node.js apps, REST APIs and data-driven dashboards for real businesses.",
  location: "Delray Beach, Florida",
  about: [
    "Software Engineer with an M.S. in Data Science from Florida Atlantic University (4.0 GPA).",
    "I deliver Python backend services, React/Node.js applications, REST APIs, analytics dashboards and cloud-hosted systems.",
    "I apply software engineering, data analysis and machine learning to real business workflows, from data models to production web platforms.",
  ],
  facts: ["4.0 · GPA · M.S. Data Science, FAU", "8 · Websites & applications shipped", "4 · Years building software"],
  skillGroups: [
    ["AI Engineering & Agents", ["Claude Code", "GitHub Copilot", "Windsurf / Cursor", "Devin", "MCP servers & clients", "Agentic workflows", "Prompt engineering", "RAG pipelines", "LoRA / PEFT fine-tuning", "LLM APIs", "Ollama"]],
    ["Integration & DevOps", ["Python automation", "REST APIs", "Webhooks", "ngrok", "Cloudflare Tunnel", "SSH tunnels", "Docker", "CI/CD", "Git/GitHub workflows", "AWS", "GCP"]],
    ["Programming & Data", ["Python", "JavaScript (ES6+)", "TypeScript", "Java", "SQL", "C++", "Pandas", "NumPy", "data analysis", "visualization"]],
    ["AI / Machine Learning", ["TensorFlow", "Keras", "OpenCV", "Matplotlib", "Power BI"]],
    ["Frontend & Backend", ["React", "Next.js", "HTML5", "CSS3", "Node.js", "Express", "FastAPI", "Django", "Flask", "Spring Boot"]],
    ["Databases & Cloud", ["PostgreSQL", "MySQL", "MongoDB", "Supabase", "Redis", "Firebase", "Vercel"]],
    ["Engineering Practices", ["System design", "modular architecture", "testing", "code review", "debugging", "performance optimization", "API security", "Linux", "Postman", "Client-facing delivery"]],
  ],
  /* the two scrolling skill rows on desktop: the headline skills first */
  skillRows: [
    ["Claude Code", "MCP", "Agentic workflows", "RAG", "LoRA / PEFT", "Python", "TypeScript", "React", "Next.js", "Node.js", "Express", "FastAPI", "Django", "Flask", "Java", "SQL", "HTML5", "CSS3"],
    ["ngrok", "Docker", "Cloudflare Tunnel", "Webhooks", "REST APIs", "CI/CD", "AWS", "GCP", "PostgreSQL", "MongoDB", "Redis", "Supabase", "Firebase", "TensorFlow", "Keras", "OpenCV", "Linux", "Postman"],
  ],
  jobs: [
    { when: "Oct 2026 – Present", org: "A Fresh Leaf LLC · United States", role: "Software Engineer · AI & Data Applications", bullets: [
      "SaltwaterCam: Render and optimize multiple concurrent live-camera streams in browser interfaces, maintaining smooth playback, responsive rendering and consistent viewing controls across devices.",
      "Suncoast: Build React/TypeScript dashboards and an AI assistant, integrating ServiceTitan APIs to present technician rankings, KPIs and operational insights; refine data views through stakeholder feedback.",
      "Coastal Curated Goods (in progress): Integrate RAG, embeddings and AI-assisted inventory/pricing workflows; visualize unstructured model outputs in readable, interactive interfaces with image uploads and human approval. Explore PEFT/LoRA and model evaluation.",
      "Design systems & UI/UX: Maintain reusable React/Next.js components, typography, spacing, layouts and interaction patterns. Conduct usability tests directly with end users, identify friction and translate findings into shipped UI improvements.",
      "Frontend architecture: Own component structure, state management, asynchronous data fetching and rendering performance; prototype features, test browser behavior and validate AI-assisted code for production readiness." ] },
    { when: "Apr 2026 – Sep 2026", org: "Independent · United States", role: "Self-Employed Full-Stack Developer", bullets: [
      "Good Way Laundromat: Build animated Next.js 16/React/TypeScript frontend with Tailwind v4, GSAP/ScrollTrigger, Lenis, HTML5 video and Canvas; integrate booking and Uber Direct workflows, GoDaddy hosting; use Python/FFmpeg and Playwright device tests.",
      "GoMunchz: Developed a React/JavaScript e-commerce experience for a consumer snack brand, including product discovery, product-detail presentation, customer shopping journeys, trust/review content and shipping/returns information. Connected frontend workflows with Node.js services and structured content for a consistent storefront experience.",
      "Danteswari Daily Needs: Developed a wholesale commerce frontend with React/JavaScript and Java/Node.js application services, organizing product catalogs, retailer onboarding/approval, MRP and retailer pricing, offers, and order/invoice workflows. Designed clear product and account states for business buyers." ] },
    { when: "Jan 2025 – Apr 2026", org: "A Fresh Leaf LLC · United States", role: "Full-Stack & Data Science Intern", bullets: [
      "Delivered responsive web application features by translating business requirements into reusable React/Next.js components, Python-backed services and REST API integrations; connected UI states to backend data and refined page behavior for desktop and mobile.",
      "Improved release quality through SQL-backed data checks, API/unit tests, debugging, peer code reviews, cross-browser staging QA, documentation and Git-based handoffs; incorporated review feedback into follow-up UI fixes." ] },
    { when: "Apr 2022 – Jul 2024", org: "V Build Networks · India", role: "Software Engineer", bullets: [
      "Built Python/Django/Flask services and React/Next.js frontend dashboards integrating Cisco REST APIs, device telemetry and automated alerts; integrated an AI troubleshooting chatbot to help users interpret network events.",
      "Connected frontend views to backend services and relational data, supporting API-driven updates, error handling and troubleshooting. Worked with AWS EC2/RDS/S3, Redis, Linux and Nginx deployments, plus Twilio alert integrations; documented fixes and operational workflows." ] },
  ],
  projects: [
    { name: "Goodway Laundromat", domain: "goodwaylaundromat.com", url: "https://goodwaylaundromat.com", tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GSAP", "Lenis", "GoDaddy", "Uber Direct delivery"], desc: "Full website for a 24-hour Lantana, FL laundromat: pickup & delivery by Uber Direct drivers with tracking links, an interactive price estimator, ZIP-code coverage check and cinematic scroll-driven animations.", highlights: ["Pickup & delivery by Uber Direct drivers, with tracking links", "Interactive wash & fold price estimator", "Scroll-driven video sections with GSAP + Lenis", "JSON-LD + GA4 event tracking for local SEO", "ZIP-code service-area check", "Pickup time windows", "Wash & fold pricing: $1.25/lb, $15 minimum", "Light and dark mode", "Google Maps directions, reviews and FAQ section", "Hosted on GoDaddy", "HTML5 video and Canvas animation", "Python/FFmpeg video pipeline and Playwright device tests"] },
    { name: "A Fresh Leaf", domain: "afreshleaf.com" },
    { name: "Kingston K9 Rescue Reserve", domain: "kingstonk9.com" },
    { name: "GoMunchz", domain: "gomunchz.com", tech: ["React", "JavaScript", "Node.js", "E-commerce"], desc: "React e-commerce storefront for a snack brand: product discovery and detail pages, shopping journeys, reviews, shipping and returns, with Node.js services." },
    { name: "Danteswari Daily Needs", domain: "danteswaridailyneeds.com", tech: ["React", "JavaScript", "Java", "Node.js"], desc: "Wholesale commerce platform: product catalogs, retailer onboarding and approval, MRP and retailer pricing, offers, orders and invoices.", progress: true },
    { name: "SaltwaterCam", domain: "saltwatercam.com", tech: ["React", "Node.js", "Live video streaming"], desc: "Multiple concurrent live-camera streams in the browser, with smooth playback and consistent viewing controls across devices." },
    { name: "HiLoPros", domain: "hilopros-com.vercel.app" },
    { name: "Royal Standard Pub", domain: "royalstandardpub.co.uk" },
    { name: "Suncoast Home Solutions", domain: "suncoasthomesolutions.com", tech: ["React", "TypeScript", "ServiceTitan API", "AI assistant"], desc: "Home-services website plus React/TypeScript dashboards and an AI assistant using ServiceTitan APIs for technician rankings, KPIs and operational insights." },
  ],
  moreBuilds: [
    { name: "AI Roleplay Trainer", kind: "Team project", tech: ["Claude", "TypeScript", "React", "Supabase"], desc: "Adaptive ACA prospect simulations with hidden evaluation, scoring and coaching." },
    { name: "AthenaText", kind: "Platform architecture", tech: ["FastAPI", "Next.js", "PostgreSQL", "Redis", "Twilio"], desc: "Multi-tenant SMS lead qualification and calling platform." },
    { name: "SmartView AI", tech: ["React", "Rails", "TensorFlow", "AWS"], desc: "Streaming app with a TensorFlow recommendation engine and encrypted facial-recognition features." },
    { name: "AI-Powered Discord Chatbot", tech: ["Python", "Ollama"], desc: "Assistant combining rule-based and generative responses for programming education." },
    { name: "Production Schedule Reflow Engine", kind: "Team project", tech: ["TypeScript"], desc: "Topological sorting and shift-aware constraints to reschedule manufacturing orders." },
    { name: "Connect Carpooling", tech: ["Flutter", "Firebase", "Google Maps"], desc: "Ride coordination with fare calculation, real-time GPS and push notifications." },
    { name: "Coastal Curated Goods", kind: "In progress", tech: ["RAG", "Embeddings", "LLM APIs", "React/Next.js"], desc: "RAG, embeddings, AI-assisted inventory and pricing workflows, image uploads with human approval; exploring PEFT/LoRA and model evaluation." },
  ],
  education: [
    { year: 2026, title: "M.S. Data Science", school: "Florida Atlantic University", detail: "GPA 4.0. May 2026." },
    { year: 2024, title: "B.Tech, Electronics & Communication Engineering", school: "B.V. Raju Institute of Technology", detail: "April 2024." },
  ],
  contact: { email: "nadimpallipavanms@gmail.com", phone: "(779) 910-2235", tel: "tel:+17799102235", linkedin: "https://www.linkedin.com/in/pavan-nadimpalli", github: "https://github.com/nadimpallipavan", line: "Open to Software Engineer roles in AI, data and full-stack development in the US." },
};
