import { portfolioData } from '../data/portfolioData';

// 1. Build Chunked Knowledge Base from portfolioData
export function buildKnowledgeBase() {
  const documents = [
    {
      id: 'vocalrohith',
      title: 'VocalRohith AI — Interactive AI Voice Twin & RAG Agent',
      category: 'project',
      keywords: ['vocalrohith', 'voice', 'speech', 'audio', 'tts', 'edge-tts', 'stt', 'whisperflow', 'digital twin', 'waveform', 'canvas', 'fastapi', 'gemini', 'barge-in', 'dsp', 'noise suppression'],
      sourceName: 'VocalRohith AI System Spec',
      sourceUrl: portfolioData.projects.find(p => p.id === 'vocalrohith')?.liveDemo || 'https://vocalrohithai.vercel.app/',
      githubUrl: portfolioData.projects.find(p => p.id === 'vocalrohith')?.github || 'https://github.com/Sairohith-sde/voice_faq_bot',
      summary: 'VocalRohith AI is a real-time voice-first conversational digital twin powered by FastAPI, Google Gemini multi-turn reasoning, Bi-gram RAG retrieval, Microsoft Edge Neural TTS, and Web Speech API with active DSP noise suppression.',
      content: `VocalRohith AI (Voice Digital Twin & FAQ Agent):
- Voice-First Architecture: Web Speech API with browser-level DSP noise cancellation, acoustic echo suppression, and AGC.
- WhisperFlow Disfluency Stripper: Regex-powered conversational cleaner that removes fillers (uh, um, like) and stutters.
- Bi-Gram TF-IDF Vector RAG: Sublinear TF-IDF indexing project titles and case studies with 100% precision.
- Cascading Multi-Model Reasoning: Multi-turn failover pool with Gemini models.
- HTML5 Canvas Equalizer Waveform: Real-time visual audio frequency spectrum with instant barge-in audio cutoff.
- In-Memory Serverless Audio: Base64 audio streaming with zero disk dependency on Vercel Serverless.
- Live Deployment: https://vocalrohithai.vercel.app/
- GitHub: https://github.com/Sairohith-sde/voice_faq_bot`
    },
    {
      id: 'agentflow',
      title: 'Agentflow AI — Autonomous Multi-Agent Platform',
      category: 'project',
      keywords: ['agentflow', 'agent', 'multi-agent', 'workflow', 'automation', 'canvas', 'react flow', 'redis', 'socket.io', 'websocket', 'vault', 'aes-256', '5-agent', 'self-healing', 'ai', 'orchestration'],
      sourceName: 'Agentflow AI Project Spec',
      sourceUrl: portfolioData.projects.find(p => p.id === 'agentflow')?.liveDemo || 'https://agentflow-client.vercel.app/',
      githubUrl: portfolioData.projects.find(p => p.id === 'agentflow')?.github || 'https://github.com/Sairohith-sde/Agentflow_AI',
      summary: 'Agentflow AI is an autonomous 5-agent cooperative workflow automation platform built with Next.js 15, React 19, Express, MongoDB, Redis BullMQ, and Socket.IO. It features a React Flow visual canvas, an AES-256 credential vault, and autonomous self-healing execution loops.',
      content: `Agentflow AI is a distributed AI workflow automation system.
Key Features:
- 5-Agent Cooperative Architecture: Dynamic planning, schema generation, validation, execution, and self-healing.
- Interactive React Flow visual node canvas with real-time drag-and-drop workflow assembly.
- AES-256 Encrypted Credential Vault for secure OAuth keys (Gmail, Slack, Discord, Google Sheets).
- Real-time step streaming over Socket.IO and Redis BullMQ worker queues.
- Tech Stack: Next.js 15, React 19, Node.js, Express, MongoDB, Socket.IO, Redis, React Flow.
- Live Deployment: https://agentflow-client.vercel.app/
- GitHub: https://github.com/Sairohith-sde/Agentflow_AI`
    },
    {
      id: 'greenops',
      title: 'GreenOps Code Auditor — Algorithmic Eco-Efficiency Analyzer',
      category: 'project',
      keywords: ['greenops', 'efficiency', 'carbon', 'big-o', 'complexity', 'ast', 'auditor', 'fastapi', 'gemini', 'pydantic', 'idea2impact', 'hackathon', 'nominee', 'python', 'static analysis'],
      sourceName: 'GreenOps Code Auditor Spec',
      sourceUrl: portfolioData.projects.find(p => p.id === 'greenops')?.liveDemo || 'https://greenops-code-auditor-eight.vercel.app/',
      githubUrl: portfolioData.projects.find(p => p.id === 'greenops')?.github || 'https://github.com/Sairohith-sde/greenops-code-auditor',
      summary: 'GreenOps Code Auditor is an AI-powered static code analysis platform that parses source code (Python, Java, C, C++), computes Big-O time complexity, and assigns a Carbon Penalty Score to refactor CPU-wasting algorithms.',
      content: `GreenOps Code Auditor (Idea2Impact 2026 Nominee):
- Performs static AST code evaluation on Python, Java, C, and C++ source code.
- Evaluates algorithmic complexity from O(1) to O(N³) and computes thermal CPU energy waste.
- Assigns a heuristic Carbon Penalty Score (0-100) with auto-refactoring recommendations.
- Integrates FastAPI with Google Gemini 2.5 Flash API with strict Pydantic JSON validation.
- Tech Stack: FastAPI, Next.js 14, TypeScript, Python, Google GenAI SDK, Pydantic.
- Live Deployment: https://greenops-code-auditor-eight.vercel.app/
- GitHub: https://github.com/Sairohith-sde/greenops-code-auditor`
    },
    {
      id: 'sahayak',
      title: 'Sahayak AI — NHM 2026 Clinical Decision-Support Portal',
      category: 'project',
      keywords: ['sahayak', 'clinical', 'healthcare', 'medical', 'nhm', 'health mission', 'ollama', 'offline', 'doctor', 'asha', 'voice', 'audio', 'sse', 'jwt', 'mongo', 'express'],
      sourceName: 'Sahayak AI Portal Spec',
      sourceUrl: portfolioData.projects.find(p => p.id === 'sahayak')?.liveDemo || 'https://sahayak-portal-nhm.vercel.app/login',
      githubUrl: portfolioData.projects.find(p => p.id === 'sahayak')?.github || 'https://github.com/Sairohith-sde/sahayak-ai',
      summary: 'Sahayak AI is an enterprise clinical decision-support portal built in compliance with India National Health Mission (NHM 2026) directives, converting voice observations into structured medical reports with offline Ollama LLM fallback.',
      content: `Sahayak AI (NHM Clinical Decision-Support):
- Dual-Engine Inference: Cloud Gemini API primary inference with local Ollama LLM fallback for low-connectivity rural PHC health centers.
- Voice-first transcription converting frontline ASHA worker audio notes into standardized, non-prescriptive medical reports.
- Real-time SSE (Server-Sent Events) live escalation tracing and JWT-authenticated role-based access control.
- Tech Stack: React, Node.js, Express, MongoDB, Google Gemini, Ollama, SSE, JWT.
- Live Deployment: https://sahayak-portal-nhm.vercel.app/login
- GitHub: https://github.com/Sairohith-sde/sahayak-ai`
    },
    {
      id: 'studentpaste',
      title: 'StudentPaste — Hardware Keystroke & Clipboard Utility',
      category: 'project',
      keywords: ['studentpaste', 'clipboard', 'keystroke', 'hardware', 'automation', 'cross-device', 'websockets', 'paste', 'ide', 'anti-autoindent', 'macos', 'windows', 'tool'],
      sourceName: 'StudentPaste Production Utility',
      sourceUrl: portfolioData.projects.find(p => p.id === 'studentpaste')?.liveDemo || 'https://studentpaste.app',
      githubUrl: portfolioData.projects.find(p => p.id === 'studentpaste')?.github || 'https://github.com/Sairohith-sde/studentpaste',
      summary: 'StudentPaste is a cross-device clipboard synchronizer and OS hardware keystroke typing emulator with an anti-auto-indentation shield for seamless cross-platform workflow execution.',
      content: `StudentPaste (Cross-Device Keystroke Automator):
- Instantly synchronizes text and code snippets across mobile and desktop.
- Types snippets using OS hardware keystroke simulation with configurable microsecond delays.
- Features an Anti-AutoIndent shield to prevent restrictive IDE auto-formatting errors.
- Native runners engineered for macOS and Windows.
- Tech Stack: TypeScript, Python, WebSockets, OS Automation.
- Live Website: https://studentpaste.app
- GitHub: https://github.com/Sairohith-sde/studentpaste`
    },
    {
      id: 'skills',
      title: 'Technical Skills & Architecture Stack',
      category: 'skills',
      keywords: ['skills', 'tech stack', 'languages', 'python', 'c++', 'javascript', 'typescript', 'sql', 'fastapi', 'node.js', 'express', 'mongodb', 'react', 'next.js', 'tailwind', 'gemini', 'agents', 'ollama', 'docker', 'git'],
      sourceName: 'Verified Skills Profile',
      sourceUrl: '#skills',
      summary: 'Categorized technical toolsets across languages, autonomous AI/LLM engineering, and modern full-stack developer tools.',
      content: `Sai Rohith's Technical Skillsets:
- Core Languages: Python (Primary), C++ (Core Systems), JavaScript (ES6+), TypeScript, SQL, HTML5/CSS3.
- AI / ML & LLMs: Google GenAI (Gemini SDK), Autonomous Multi-Agent Architectures, Ollama (Local LLMs), Pydantic Validation, Prompt-to-Workflow Synthesis, Spec-Driven Development.
- Full-Stack & Real-Time: FastAPI, Node.js, Express.js, RESTful Architecture, Server-Sent Events (SSE), Socket.IO / WebSockets, JWT Auth & RBAC.
- Databases & Frontend: MongoDB (Mongoose), React 19, Next.js 14/15, Tailwind CSS, Git/GitHub, Vercel, Render.`
    },
    {
      id: 'education',
      title: 'Academic Background @ VIT-AP University',
      category: 'education',
      keywords: ['education', 'degree', 'university', 'vit', 'vit-ap', 'college', 'b.tech', 'cse', 'computer science', 'coursework', 'algorithms', 'dbms', 'networks', 'amaravati', 'student'],
      sourceName: 'VIT-AP Academic Record',
      sourceUrl: '#about',
      summary: 'B.Tech in Computer Science and Engineering student at VIT-AP University (2024–2028), Amaravati, India.',
      content: `Academic Background:
- Institution: VIT-AP University, Amaravati, India.
- Degree: B.Tech in Computer Science and Engineering (2024 – 2028).
- Key Computer Science Coursework:
  * Data Structures & Algorithms
  * Database Management Systems
  * Computer Networks & Communications
  * Cloud Computing
  * Python Programming
  * Object-Oriented Programming (OOP)`
    },
    {
      id: 'contact_hire',
      title: 'Contact Information, Availability & Resume',
      category: 'contact',
      keywords: ['contact', 'email', 'hire', 'interview', 'reach out', 'internship', 'full-time', 'job', 'resume', 'linkedin', 'github', 'location', 'available', 'status'],
      sourceName: 'Contact & Resume Details',
      sourceUrl: '#contact',
      resumeUrl: portfolioData.personal.resumePath,
      summary: 'Direct contact info for Sai Rohith, availability for SDE & AI internships/full-time roles, and resume download.',
      content: `Contact & Availability Details:
- Full Name: Sai Rohith (Sai Rohith Pothuganti)
- Status: Actively open to Software Development Engineering (SDE) and AI/ML Engineering roles & internships.
- Email: rohithsai523@gmail.com
- GitHub: https://github.com/Sairohith-sde
- LinkedIn: https://www.linkedin.com/in/sairohith-pothuganti-709402309/
- Location: Amaravati, India
- Resume Download: ${portfolioData.personal.resumePath}`
    }
  ];

  return documents;
}

// 2. Tokenize and clean text
function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9_\-\.\s]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length > 1);
}

// 3. RAG Retrieval Engine
export function retrieveContext(query, documents, topK = 3) {
  const queryTokens = tokenize(query);
  if (queryTokens.length === 0) {
    return [];
  }

  const scoredDocs = documents.map(doc => {
    let score = 0;
    const docText = `${doc.title} ${doc.summary} ${doc.content} ${doc.keywords.join(' ')}`.toLowerCase();
    const docTokens = tokenize(docText);

    // Keyword match scoring
    queryTokens.forEach(qToken => {
      // Direct keyword match
      if (doc.keywords.some(k => k.includes(qToken) || qToken.includes(k))) {
        score += 8;
      }
      // Exact title match
      if (doc.title.toLowerCase().includes(qToken)) {
        score += 5;
      }
      // Body occurrence
      const occurrences = docTokens.filter(dt => dt === qToken).length;
      score += Math.min(occurrences * 2, 6);
    });

    return { ...doc, score };
  });

  // Sort descending by relevance score
  scoredDocs.sort((a, b) => b.score - a.score);

  // Return top matching documents with positive score
  const matches = scoredDocs.filter(d => d.score > 0).slice(0, topK);
  return matches.length > 0 ? matches : [documents.find(d => d.id === 'agentflow') || documents[0]];
}

// 4. Grounded Response Generator
export function generateRagResponse(query, retrievedDocs) {
  const q = query.toLowerCase();

  // Intent 1: Greetings / Introductions
  if (/^(hi|hello|hey|greetings|who are you|what can you do)/i.test(q.trim())) {
    return {
      text: `Hello! I am **Sai Rohith's AI Portfolio Assistant** powered by retrieval-augmented generation (RAG).\n\nI have indexed Sai's verified engineering projects, technical toolsets, architecture specs, academic background at VIT-AP, and contact information. How can I help you evaluate his profile today?`,
      sources: retrievedDocs.slice(0, 2).map(d => ({ title: d.title, url: d.sourceUrl }))
    };
  }

  // Intent 1.5: Agentic Solutions / Freelance Services
  if (q.includes('solution') || q.includes('freelance') || q.includes('service') || q.includes('automate') || q.includes('start a project') || (q.includes('build') && q.includes('can you'))) {
    return {
      text: `### **Agentic Solutions I Build**\n\n- **Agentic Workflows**: Autonomous multi-agent pipelines connecting Gmail, Slack, Discord, Sheets, and custom tools with self-healing execution.\n- **Voice & RAG Assistants**: Low-latency voice twins and grounded AI chatbots trained on your docs, FAQs, and internal knowledge.\n- **Custom Web & MVP Builds**: Production-ready Next.js & FastAPI apps shipped end-to-end for founders and startups.\n\nReady to scope a workflow? Reach out at \`rohithsai523@gmail.com\` or jump to [Contact](#contact).`,
      sources: [
        { title: 'Agentflow AI', url: 'https://agentflow-client.vercel.app/' },
        { title: 'VocalRohith AI', url: 'https://vocalrohithai.vercel.app/' },
      ]
    };
  }

  // Intent 2: Projects Overview
  if (q.includes('project') && (q.includes('top') || q.includes('best') || q.includes('all') || q.includes('show') || q.includes('list'))) {
    return {
      text: `Here are Sai Rohith's **5 verified engineering projects**:\n\n1. **[VocalRohith AI](https://vocalrohithai.vercel.app/)** *(Flagship · Voice AI)* — Low-latency voice-first AI digital twin with WhisperFlow audio cleanup, Bi-Gram RAG, Gemini reasoning, and Edge Neural TTS.\n2. **[Agentflow AI](https://agentflow-client.vercel.app/)** — Autonomous 5-agent cooperative workflow automation platform with React Flow canvas and AES-256 vault.\n3. **[GreenOps Code Auditor](https://greenops-code-auditor-eight.vercel.app/)** *(Idea2Impact 2026 Nominee)* — AST static analysis platform computing Big-O algorithmic complexity and Carbon Penalty Scores via FastAPI & Gemini.\n4. **[Sahayak AI](https://sahayak-portal-nhm.vercel.app/login)** — India NHM 2026 clinical decision-support portal with offline Ollama fallback and real-time SSE escalations.\n5. **[StudentPaste](https://studentpaste.app)** — Cross-device hardware keystroke simulation and anti-autoindentation clipboard bridge.`,
      sources: retrievedDocs.map(d => ({ title: d.title, url: d.sourceUrl }))
    };
  }

  // Intent 2.5: Specific Project - VocalRohith AI
  if (q.includes('vocalrohith') || q.includes('voice') || q.includes('tts') || q.includes('whisperflow') || q.includes('digital twin') || q.includes('barge-in') || q.includes('audio')) {
    return {
      text: `### **VocalRohith AI** — Interactive Voice Digital Twin & Knowledge Agent\n\n- **Voice-First Pipeline**: Browser Web Speech API with DSP noise suppression, acoustic echo cancellation, and AGC.\n- **WhisperFlow Cleanup**: Strips conversational fillers (uh, um, like) and stutters before retrieval.\n- **Bi-Gram TF-IDF RAG**: Retrieves grounded portfolio facts with sublinear TF-IDF indexing and cascading multi-model Gemini reasoning.\n- **Real-Time Audio UX**: HTML5 Canvas equalizer waveform, instant barge-in interruption, and in-memory Microsoft Edge Neural TTS streaming (< 400ms).\n- **Tech Stack**: FastAPI, Python, Google GenAI, RAG, Edge-TTS, Web Speech API, Scikit-Learn.\n\n**Live App**: [vocalrohithai.vercel.app](https://vocalrohithai.vercel.app/)\n**GitHub**: [github.com/Sairohith-sde/voice_faq_bot](https://github.com/Sairohith-sde/voice_faq_bot)`,
      sources: [{ title: 'VocalRohith AI System Spec', url: 'https://vocalrohithai.vercel.app/' }]
    };
  }

  // Intent 3: Specific Project - Agentflow
  if (q.includes('agentflow') || q.includes('multi-agent') || q.includes('5-agent') || (q.includes('agent') && !q.includes('greenops'))) {
    return {
      text: `### **Agentflow AI** — Autonomous Multi-Agent Automation Platform\n\n- **Architecture**: Features an autonomous **5-Agent Cooperative Execution Loop** (Planner, Generator, Validator, Executor, and Monitor with automated self-healing).\n- **Visual Builder**: Interactive **React Flow** drag-and-drop canvas for composing complex trigger-action pipelines.\n- **Security**: Built-in **AES-256 Encrypted Credential Vault** for safely managing OAuth credentials (Slack, Gmail, Discord, Sheets).\n- **Real-Time Engine**: Step-by-step live event streaming over **Socket.IO** and background task processing with **Redis BullMQ**.\n- **Tech Stack**: Next.js 15, React 19, Node.js, Express, MongoDB, Socket.IO, Redis, React Flow.\n\n**Live App**: [agentflow-client.vercel.app](https://agentflow-client.vercel.app/)\n**GitHub**: [github.com/Sairohith-sde/Agentflow_AI](https://github.com/Sairohith-sde/Agentflow_AI)`,
      sources: [{ title: 'Agentflow AI Specification', url: 'https://agentflow-client.vercel.app/' }]
    };
  }

  // Intent 4: Specific Project - GreenOps Code Auditor
  if (q.includes('greenops') || q.includes('carbon') || q.includes('big-o') || q.includes('complexity') || q.includes('auditor') || q.includes('idea2impact')) {
    return {
      text: `### **GreenOps Code Auditor** — AI Algorithmic Eco-Efficiency Analyzer\n*(Idea2Impact 2026 Nominee)*\n\n- **Static AST Parsing**: Ingests and deterministically parses Python, Java, C, and C++ source code.\n- **Complexity & Thermal Modeling**: Computes theoretical Big-O complexity from O(1) to O(N³) and evaluates CPU thermal energy waste before cloud deployment.\n- **Carbon Penalty Score**: Computes a 0–100 heuristic eco-efficiency score and suggests automated algorithmic refactoring.\n- **Robust Schema Layer**: FastAPI powered by Google Gemini 2.5 Flash API with strict **Pydantic** JSON schema validation.\n\n**Live App**: [greenops-code-auditor-eight.vercel.app](https://greenops-code-auditor-eight.vercel.app/)\n**GitHub**: [github.com/Sairohith-sde/greenops-code-auditor](https://github.com/Sairohith-sde/greenops-code-auditor)`,
      sources: [{ title: 'GreenOps Code Auditor Spec', url: 'https://greenops-code-auditor-eight.vercel.app/' }]
    };
  }

  // Intent 5: Specific Project - Sahayak AI
  if (q.includes('sahayak') || q.includes('clinical') || q.includes('medical') || q.includes('healthcare') || q.includes('nhm') || q.includes('doctor')) {
    return {
      text: `### **Sahayak AI** — NHM 2026 Clinical Decision-Support Portal\n\n- **National Health Mission Compliance**: Engineered under India NHM 2026 directives for rural frontline health workers (ASHA/ANM) and PHC Medical Officers.\n- **Dual-Engine AI Pipeline**: Cloud Gemini API for primary inference with automated local **Ollama LLM fallback** when health sub-centers operate offline.\n- **Voice-First Ingestion**: Transcribes unstructured voice observations into structured, non-prescriptive medical reports.\n- **Real-Time Escalations**: Server-Sent Events (SSE) live escalation tracing with JWT role-based security.\n\n**Live App**: [sahayak-portal-nhm.vercel.app/login](https://sahayak-portal-nhm.vercel.app/login)\n**GitHub**: [github.com/Sairohith-sde/sahayak-ai](https://github.com/Sairohith-sde/sahayak-ai)`,
      sources: [{ title: 'Sahayak AI Portal Spec', url: 'https://sahayak-portal-nhm.vercel.app/login' }]
    };
  }

  // Intent 6: Specific Project - StudentPaste
  if (q.includes('studentpaste') || q.includes('keystroke') || q.includes('clipboard') || q.includes('anti-indent') || q.includes('typing')) {
    return {
      text: `### **StudentPaste** — Cross-Device Clipboard & Keystroke Automator\n\n- **Hardware Keystroke Simulation**: Emulates native OS keystrokes with configurable microsecond intervals, typing text hands-free into restrictive desktop environments.\n- **Anti-AutoIndent Shield**: Neutralizes aggressive IDE auto-indentation and formatting blocks.\n- **Cross-Platform**: Real-time WebSocket synchronization across mobile, macOS, and Windows.\n\n**Live Website**: [studentpaste.app](https://studentpaste.app)\n**GitHub**: [github.com/Sairohith-sde/studentpaste](https://github.com/Sairohith-sde/studentpaste)`,
      sources: [{ title: 'StudentPaste Production Utility', url: 'https://studentpaste.app' }]
    };
  }

  // Intent 7: Skills / Tech Stack
  if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('language') || q.includes('python') || q.includes('c++') || q.includes('react') || q.includes('know')) {
    return {
      text: `Sai Rohith's **Verified Technical Stack**:\n\n- **Programming Languages**: Python (Primary), C++ (Systems/DSA), JavaScript (ES6+), TypeScript, SQL, HTML5/CSS3.\n- **AI / LLMs & Agents**: Google GenAI (Gemini SDK), Autonomous Multi-Agent Architectures, Ollama (Local LLMs), Pydantic JSON Validation, Spec-Driven Development.\n- **Full-Stack & Real-Time**: FastAPI, Node.js & Express.js, REST API Architecture, Server-Sent Events (SSE), Socket.IO / WebSockets, JWT Authentication.\n- **Databases & Frontend**: MongoDB (Mongoose), React 19, Next.js 14/15, Tailwind CSS, Git/GitHub, Vercel, Render.`,
      sources: [{ title: 'Technical Expertise Matrix', url: '#skills' }]
    };
  }

  // Intent 8: Education / University
  if (q.includes('education') || q.includes('university') || q.includes('college') || q.includes('degree') || q.includes('vit') || q.includes('study') || q.includes('gpa')) {
    return {
      text: `### **Academic Background**\n\n- **Institution**: VIT-AP University, Amaravati, India\n- **Degree**: B.Tech in Computer Science and Engineering (2024 – 2028)\n- **Core Coursework**: Data Structures & Algorithms, Database Management Systems, Computer Networks & Communications, Cloud Computing, Object-Oriented Programming (OOP), Python Programming.`,
      sources: [{ title: 'VIT-AP Academic Record', url: '#about' }]
    };
  }

  // Intent 9: Contact / Hiring / Interview / Resume
  if (q.includes('contact') || q.includes('hire') || q.includes('email') || q.includes('interview') || q.includes('resume') || q.includes('reach') || q.includes('available')) {
    return {
      text: `### **Work With Sai Rohith**\n\n- **Services**: Autonomous Agentic Workflows, Voice & RAG AI Assistants, and Custom Full-Stack Builds for founders & teams.\n- **Availability**: Open to select freelance AI projects and high-impact engineering roles.\n- **Direct Email**: \`rohithsai523@gmail.com\`\n- **GitHub**: [github.com/Sairohith-sde](https://github.com/Sairohith-sde)\n- **LinkedIn**: [linkedin.com/in/sairohith-pothuganti-709402309](https://www.linkedin.com/in/sairohith-pothuganti-709402309/)\n- **Resume**: Download directly from the top bar or [here](${portfolioData.personal.resumePath}).`,
      sources: [{ title: 'Direct Contact & Resume', url: '#contact' }]
    };
  }

  // General Grounded Synthesis from Retrieved Context Chunks
  const primaryDoc = retrievedDocs[0];
  return {
    text: `Based on Sai Rohith's verified engineering portfolio:\n\n**${primaryDoc.title}**\n${primaryDoc.summary}\n\n${primaryDoc.content}\n\nFeel free to ask for deeper technical breakdowns, architecture details, or live demo links!`,
    sources: retrievedDocs.slice(0, 2).map(d => ({ title: d.title, url: d.sourceUrl }))
  };
}