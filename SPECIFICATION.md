# 📐 Technical Specification: Personal Portfolio Website
**Candidate:** Sai Rohith  
**Target Roles:** Software Development Engineer (SDE) / Full-Stack AI Engineer  
**Methodology:** Spec-Driven Development (SDD)  
**Version:** 1.0.0  
**Status:** Approved for Implementation  

---

## 1. System Overview & Objectives

### 1.1 Objective
Build a high-performance, modern, recruiter-optimized, and technically rigorous personal developer portfolio for **Sai Rohith**. The website showcases full-stack software engineering depth, applied AI/ML architectures, and real, verified software projects without generic AI tropes or ungrounded claims.

### 1.2 Core Target Audience
1. **Technical Recruiters**: Seeking rapid qualification signals in < 5 seconds (*Role, Education, Core Tech Stack, Availability, 1-Click Resume*).
2. **Hiring Managers & Staff Engineers**: Seeking architectural maturity, code cleanliness, systems depth, and genuine problem-solving (*Case Studies, Real Test Milestones, Interactive ML Pipelines*).

### 1.3 Strict Negative Constraints (Anti-Patterns)
* ❌ **NO Artificial Star Ratings**: Zero quantified skill meters (`Java ★★★★★` or `Python 90%`).
* ❌ **NO GPA Display**: Education mentions B.Tech CSE @ VIT-AP (2024–2028) without GPA/CGPA.
* ❌ **NO Invented Metrics or Testimonials**: All project descriptions and achievements must strictly adhere to verified GitHub repos and `Sai_Rohith_SWE_Resume1.docx`.
* ❌ **NO AI Slop / Visual Distractions**: No arbitrary spinning 3D blobs, no blinding neon glow, no excessive particle canvases.

---

## 2. Tech Stack & Library Registry

| Layer | Technology | Version | Purpose & Rationale |
| :--- | :--- | :--- | :--- |
| **Framework / Runtime** | React + Vite | React 19 / Vite 8 | Ultra-fast HMR, lightweight bundle, zero server overhead. |
| **Styling** | Tailwind CSS | v4 (`@tailwindcss/vite`) | High-precision utility styling, custom design tokens, modern dark theme. |
| **Motion & Animation** | Framer Motion | v13 | Snappy micro-interactions, layout transitions, scroll-triggered reveals. |
| **Icons** | Lucide React | Latest | Clean, consistent SVG icon set for developer tooling aesthetics. |
| **Micro-Effects** | Canvas-Confetti | Latest | Tactile feedback celebration on resume download and contact email copy. |

---

## 3. Design System & Token Specifications

### 3.1 Color Palette
```css
/* Background & Surfaces */
--bg-primary: #0b0f19;        /* Deep Obsidian Midnight */
--bg-surface: #111827;        /* Elevated Bento Card Background */
--bg-surface-hover: #1f293d;  /* Card Hover Background */
--bg-surface-subtle: #0f172a; /* Subdued Section Container */

/* Borders & Dividers */
--border-subtle: rgba(255, 255, 255, 0.08);
--border-highlight: rgba(14, 165, 233, 0.3); /* Cyan Glow Border */
--border-card: #1e293b;

/* Typography */
--text-primary: #f8fafc;      /* Crisp White (Headings) */
--text-secondary: #94a3b8;    /* Slate Gray (Body/Descriptions) */
--text-muted: #64748b;        /* Muted Gray (Metadata/Tags) */

/* Functional Accents */
--accent-emerald: #10b981;    /* Active Status, Test Passed Shields (7/7) */
--accent-cyan: #0ea5e9;       /* Links, Focus States, SDE Highlights */
--accent-indigo: #6366f1;     /* Pipeline Nodes, AI/ML Tags */
```

### 3.2 Typography Rules
* **Primary Sans-Serif**: `Inter`, `system-ui`, `-apple-system`, sans-serif (Tight letter spacing `-0.02em` on headings).
* **Technical Monospace**: `JetBrains Mono`, `ui-monospace`, `monospace` (Used for code snippets, git branches, pipeline stages, and test badges).

---

## 4. Single Source of Truth Data Schema (`src/data/portfolioData.js`)

All portfolio content must be cleanly isolated in a single config object adhering to this data contract:

```javascript
export const portfolioData = {
  personal: {
    name: "Sai Rohith",
    fullName: "Sai Rohith Pothuganti",
    title: "Full-Stack SDE & Applied AI Engineer",
    status: "Open to SDE & AI Roles / Internships",
    location: "Amaravati, India",
    email: "rohithsai523@gmail.com",
    github: "https://github.com/Sairohith-sde",
    livePortfolio: "https://sairohith1.vercel.app/",
    linkedin: "https://www.linkedin.com/in/sairohith-pothuganti-709402309/",
    bio: "B.Tech Computer Science Engineering student at VIT-AP building full-stack applications and applied AI pipelines. Focused on scalable backend systems, autonomous agentic workflows, and computer vision."
  },
  recruiterSnapshot: {
    education: "B.Tech CSE @ VIT-AP (2024 - 2028)",
    coreStack: ["Python", "C++", "Next.js", "FastAPI", "PyTorch", "React", "Node.js", "MongoDB"],
    accolades: "Idea2Impact 2026 Nominee · Globally Accredited Industry-Academia Cohort",
    availability: "Available for Summer/Fall Internships & Full-Time Roles"
  },
  flagshipCaseStudy: {
    title: "Sign Language Recognition & Translation",
    tagline: "End-to-end Computer Vision & Sequence-to-Sequence NLP Pipeline",
    testStatus: "7/7 Test Suites Passed",
    problem: "Real-time continuous sign language translation requires capturing complex spatial-temporal hand/body movements and translating non-verbal gloss sequences into fluent natural English.",
    pipeline: [
      { step: 1, name: "Perception", tech: "MediaPipe / OpenPose", desc: "Extracts 2D/3D spatial skeletal keypoints across 54 facial/hand landmark nodes per frame." },
      { step: 2, name: "ST-GCN", tech: "Spatial-Temporal Graph Conv", desc: "Constructs dynamic spatial graphs to model joint kinematics and temporal motion vectors." },
      { step: 3, name: "Attention + Transformer", tech: "Multi-Head Self-Attention", desc: "Captures long-range temporal dependencies across multi-frame gesture sequences." },
      { step: 4, name: "CTC + Prefix Beam Search", tech: "CTC Loss & Beam Search", desc: "Aligns continuous motion sequences without explicit frame-level segmentation into Gloss tokens." },
      { step: 5, name: "Gloss Sequence", tech: "Intermediate Representation", desc: "Produces structured semantic sign gloss units (e.g., [HELLO] [FRIEND] [HELP])." },
      { step: 6, name: "T5 Generative Translation", tech: "Text-to-Text Transformer", desc: "Translates grammatical gloss sequences into fluent natural English text." }
    ],
    verifiedMetrics: [
      { label: "Pipeline Validation", value: "7/7 Tests Passed" },
      { label: "Architecture", value: "ST-GCN + T5" },
      { label: "Modality", value: "Vision-to-Text" }
    ]
  },
  projects: [
    {
      id: "agentflow",
      title: "Agentflow AI",
      subtitle: "Autonomous Multi-Agent Automation Platform",
      description: "Distributed workflow automation platform featuring an interactive React Flow canvas, 3-tier prompt synthesizer, AES-256 credential vault, and a 5-Agent cooperative execution engine.",
      tags: ["Next.js 15", "React 19", "React Flow", "Socket.IO", "MongoDB", "Express"],
      github: "https://github.com/Sairohith-sde/Agentflow_AI",
      liveDemo: "https://agentflow-client.vercel.app/",
      badge: "Featured · Agentic AI",
      metrics: "5-Agent Cooperative Architecture & Self-Healing"
    },
    {
      id: "greenops",
      title: "GreenOps Code Auditor",
      subtitle: "AI-Powered Algorithmic Efficiency Analyzer",
      description: "Static code analysis platform that deterministically parses source code (Python, Java, C, C++), computes Big O time complexity, and assigns a Carbon Penalty Score to refactor CPU-wasting loops.",
      tags: ["FastAPI", "Next.js 14", "TypeScript", "Google Gemini API", "Pydantic"],
      github: "https://github.com/Sairohith-sde/greenops-code-auditor",
      liveDemo: "https://greenops-code-auditor-eight.vercel.app/",
      badge: "Idea2Impact 2026 Nominee",
      metrics: "Sub-second complexity evaluation & Pydantic schema validation"
    },
    {
      id: "sahayak",
      title: "Sahayak AI",
      subtitle: "NHM Clinical Decision-Support & Auto-Reporting Portal",
      description: "Frontline health worker decision-support system converting voice-recorded field observations into structured, non-prescriptive clinical reports with real-time SSE escalation tracing.",
      tags: ["React", "Node.js", "Express", "MongoDB", "Google Gemini", "Ollama", "SSE", "JWT"],
      github: "https://github.com/Sairohith-sde/sahayak-ai",
      liveDemo: "https://sahayak-portal-nhm.vercel.app/login",
      badge: "Healthcare AI",
      metrics: "Voice-first transcription & local Ollama offline fallback"
    },
    {
      id: "studentpaste",
      title: "StudentPaste",
      subtitle: "Cross-Device Clipboard & Keystroke Automator",
      description: "Cross-device utility synchronizing text and code from mobile to desktop with microsecond hardware keystroke typing, bypassing restrictive IDE autocomplete/paste blocks.",
      tags: ["TypeScript", "Python", "OS Automation", "WebSockets"],
      github: "https://github.com/Sairohith-sde/studentpaste",
      liveDemo: "https://studentpaste.app",
      badge: "Production Live",
      metrics: "Hardware keystroke typing with anti-indentation shield"
    }
  ],
  skills: {
    "Languages": ["Python", "C++", "JavaScript", "TypeScript", "SQL", "HTML5/CSS3"],
    "AI / ML & LLMs": ["PyTorch", "Computer Vision", "NLP", "Google Gemini API", "Ollama", "ST-GCN", "Transformers", "Prompt Engineering"],
    "Backend & APIs": ["FastAPI", "Node.js", "Express.js", "REST API Design", "Pydantic", "JWT Auth", "Server-Sent Events (SSE)", "WebSockets"],
    "Databases & Cloud": ["MongoDB", "Vercel", "Render", "Git & GitHub", "Tailwind CSS", "Linux / Bash"]
  },
  education: {
    institution: "VIT-AP University",
    degree: "B.Tech in Computer Science and Engineering",
    duration: "2024 – 2028",
    location: "Amaravati, India",
    coursework: ["Data Structures & Algorithms", "DBMS", "Computer Networks", "Cloud Computing", "Python Programming", "OOP"]
  },
  accolades: [
    {
      title: "Global Industry-Academia Cohort Nomination",
      org: "Nominated by VIT-AP University",
      desc: "Selected across 30+ leading universities for demonstrated excellence in 5G, AI, Cloud, IoT & Automation."
    },
    {
      title: "Idea2Impact 2026 Hackathon Submissions",
      org: "Idea2Impact",
      desc: "Architected and shipped GreenOps Code Auditor and Sahayak AI under spec-driven development."
    }
  ]
};
```

---

## 5. Section-by-Section Functional Specifications

### 5.1 Component: `Navbar`
* **Layout**: Sticky floating island with frosted backdrop blur (`backdrop-blur-md bg-slate-900/80 border border-white/10`).
* **Navigation Links**: Smooth-scroll anchors to `#hero`, `#case-study`, `#projects`, `#skills`, `#about`, `#contact`.
* **Active Scrollspy**: Automatically illuminates the current visible section pill.
* **CTAs**:
  * Glowing **"Download Resume"** button (triggers confetti + direct download/open of resume).
  * **"Copy Email"** quick icon button with tooltip.
* **Mobile Responsive**: Collapsible hamburger sheet menu with smooth spring animations.

### 5.2 Component: `HeroSection`
* **Layout**: Asymmetric 2-column grid (Desktop) / Stacked (Mobile).
* **Left Column**:
  * Live status pill (`🟢 Available for SDE / AI Roles`).
  * Headline: "Sai Rohith" with subtle white-to-slate gradient.
  * Animated Role Switcher: Cycling between *"Full-Stack Software Engineer"*, *"Applied AI / ML Developer"*, *"Autonomous Agent Architect"*.
  * Primary Action CTAs: `[Explore Projects]` (scrolls to projects) & `[View Flagship Case Study]` (scrolls to ML pipeline).
  * Quick Socials: Direct GitHub, LinkedIn, and Mailto links with hover lift.
* **Right Column (Recruiter Snapshot Bento Card)**:
  * Sleek bordered card with header *"⚡ Recruiter 5-Second Snapshot"*.
  * Key bullet points: Degree, Core Languages, Top Hackathon Accomplishments, Availability status.

### 5.3 Component: `FlagshipCaseStudy` (Sign Language Translation)
* **Visual Stepper & Pipeline Flow**:
  * Interactive 6-stage node flow: $\text{Perception} \rightarrow \text{ST-GCN} \rightarrow \text{Attention/Transformer} \rightarrow \text{CTC} \rightarrow \text{Gloss} \rightarrow \text{T5 Translation}$.
  * Clicking any stage expands deep technical inspection details (Input tensor shape, model architecture role, output representation).
* **Verification Shield**:
  * Dedicated badge: **`🛡️ 7/7 Test Suites Passed · Code Audited & Tested`**.
* **Problem vs. Architecture Breakdown**:
  * Clean two-column card explaining the core ML challenge and the multi-stage hybrid solution.

### 5.4 Component: `ProjectsBento`
* **Layout**: Filterable Bento Grid (Filters: *All, Full-Stack, AI / ML, Dev Tools*).
* **Project Cards**:
  * Hover border illumination with mouse-spotlight gradient.
  * Live demo link & GitHub repository link.
  * Tech stack pills with subtle brand-colored borders.
  * Key architectural highlights bullet points.

### 5.5 Component: `SkillsSection`
* **Layout**: Categorized grid without artificial percentages/stars.
* **Categories**: Languages, AI/ML & LLMs, Backend & APIs, Databases & Cloud.
* **Interaction**: Clean hover badges with brand colors.

### 5.6 Component: `AboutSection`
* **Layout**: 3-card Bento layout.
  1. **Card 1: Academic Background**: VIT-AP University B.Tech CSE (2024–2028), Core CS coursework (Zero GPA mention).
  2. **Card 2: Engineering Philosophy**: Spec-driven development, rapid iteration, and reliable full-stack deployment.
  3. **Card 3: Key Accolades**: Global industry-academia nomination & hackathon achievements.

### 5.7 Component: `ContactSection`
* **Quick Contact Box**:
  * One-click **"Copy Email (rohithsai523@gmail.com)"** button with instant confetti & "Copied! ✓" toast notification.
  * Direct links to GitHub ([@Sairohith-sde](https://github.com/Sairohith-sde)) and LinkedIn.
* **Interactive Message Form**: Clean, accessible message form with client-side validation and toast confirmation.

### 5.8 Component: `Footer`
* Clean minimalist footer with copyright, local time indicator, and smooth "Back to Top" button.

---

## 6. Non-Functional & Performance Requirements

1. **Performance**: Target 95+ score on Google Lighthouse (zero render-blocking scripts, optimized CSS).
2. **Accessibility (a11y)**: WCAG 2.1 AA compliant contrast ratios, full keyboard navigation (`Tab` / `Enter` focus states), ARIA labels on icon buttons.
3. **Responsiveness**: Flawless layout across Mobile ($320\text{px} - 640\text{px}$), Tablet ($641\text{px} - 1024\text{px}$), Desktop ($1025\text{px} - 1440\text{px}$), and Ultrawide ($1440\text{px}+$ ).
4. **Factual Accuracy**: 100% strict alignment with verified user documents; zero fake data.

---

## 7. Acceptance Criteria (SDD Verification Checklist)

- [ ] **Data Model**: `src/data/portfolioData.js` is fully populated with verified details.
- [ ] **Navbar**: Sticky floating blur navbar renders, scrollspy works, resume download button fires confetti.
- [ ] **Hero**: Recruiter snapshot card is immediately readable; role text cycles smoothly.
- [ ] **Flagship Case Study**: Interactive 6-step ML pipeline stepper correctly expands each stage; `7/7 Tests Passed` badge is prominent.
- [ ] **Projects**: All 4 projects (*GreenOps, Sahayak AI, Agentflow AI, StudentPaste*) render with GitHub links, badges, and category filters.
- [ ] **Skills**: Clean categorized badges render without star ratings; hover state functions.
- [ ] **About**: VIT-AP education renders with zero GPA mention.
- [ ] **Contact**: Copy email button copies `rohithsai523@gmail.com` to clipboard and shows toast.
- [ ] **Build Check**: `npm run build` succeeds with zero errors.
