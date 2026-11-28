
export const profile = {
  name: 'Rishith Suresh',
  shortName: 'rishith.',
  role: 'CS & Engineering (CGPA 8.80) · LRDE DRDO Intern · ARVR HUB President',
  tagline: 'Working on Radar Applications, Multimodal AI, and Full-Stack Systems.',
  photo: '/photo.jpg',
  intro:
    'I am a B.E. Computer Science & Engineering student at B.M.S. Institute of Technology and Management, Bengaluru (CGPA 8.80), Radar Application Intern at LRDE · DRDO, and President of ARVR HUB BMSIT. From Unisys Windows auto-remediation and ICRET ’26 medical imaging research to full-stack AI apps, I enjoy building across theory and shipping code.',
  location: 'Bengaluru, India',

  email: 'rishithsuresh10@gmail.com',
  phone: '+91 7892379634',
  github: 'https://github.com/RishithSuresh',
  linkedin: 'https://www.linkedin.com/in/rishith-suresh-10173nh/',

  cv: '/cv.pdf'
};

export const projects = [
  {
    slug: 'multimodal-deepfake-detection',
    number: '01',
    category: 'AI / ML · RESEARCH',
    title: 'Multimodal Deepfake Detection',
    summary:
      'Audio-visual fusion pipeline investigating cross-dataset generalisation across FaceForensics++, DF40, Celeb-DF, and SDFDC.',
    description:
      'An AI research project exploring multimodal deepfake detection across complementary audio and visual signals. Combines face-region feature extraction, temporal video sampling, acoustic embeddings, and feature-level fusion to identify manipulated media across unseen generators.',
    highlights: ['Audio-visual fusion', '4 benchmark datasets', 'ROC-AUC evaluation'],
    deployed: '',
    tags: ['Python', 'Deep Learning', 'Computer Vision', 'Audio Processing', 'Research'],
    image:
      'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1400&q=85',
    featured: true,
    sections: [
      {
        title: 'The problem',
        body:
          'Deepfake technology evolves rapidly, making single-modality detectors vulnerable when synthetic voice or facial reenactment artefacts only stand out in another stream.'
      },
      {
        title: 'Methodology & fusion pipeline',
        body:
          'Explores synchronized video-frame sampling, aligned face-region processing, acoustic feature extraction, and feature-level cross-modal fusion.'
      },
      {
        title: 'Cross-dataset evaluation',
        body:
          'Benchmarked across FaceForensics++, DF40, Celeb-DF, and SDFDC tracking accuracy, precision, recall, F1-score, ROC-AUC, and confusion matrices.'
      }
    ],
    links: [],
    github: 'https://github.com/RishithSuresh'
  },

  {
    slug: 'rule-based-auto-remediation',
    number: '02',
    category: 'ENTERPRISE SYSTEMS · UNISYS',
    title: 'Rule-Based Auto Remediation',
    summary:
      'Windows Event Viewer remediation system created with Unisys to automate recovery for service failures, firewall rules & errors.',
    description:
      'Student researcher project with Unisys creating a rule-based remediation system for Windows Event Viewer to automate solutions across application errors, service failures, firewall issues, security events, and system-level incidents.',
    highlights: ['Unisys Student Researcher', 'Windows Event Viewer', 'Automated rule engine'],
    deployed: '',
    tags: ['Python', 'Windows Event Viewer', 'PowerShell', 'SQLite', 'Automation'],
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=85',
    featured: true,
    sections: [
      {
        title: 'Event-driven remediation',
        body:
          'Correlates Windows Event Viewer logs across application errors, service crashes, firewall events, and security warnings against deterministic rule definitions.'
      },
      {
        title: 'Unisys research collaboration',
        body:
          'Developed structured recovery workflows and auditable diagnostic logging during a seven-month campus research collaboration with Unisys India.'
      }
    ],
    links: [],
    github: 'https://github.com/RishithSuresh'
  },

  {
    slug: 'lexifix-ai',
    number: '03',
    category: 'AI / NLP · TRANSFORMERS',
    title: 'LexiFix AI',
    summary:
      'Explainable spelling & grammar intelligence platform benchmarking deterministic multi-signal NLP against Seq2Seq Transformers.',
    description:
      'An explainable NLP studio comparing a sub-millisecond multi-signal deterministic correction engine against CUDA-accelerated Seq2Seq Transformers (T5-base, Flan-T5, and GEC-T5) with transparent candidate rankings and WER/CER evaluation.',
    highlights: ['Sub-ms NLP baseline', 'T5 / Flan-T5 models', '24 passing tests'],
    deployed: '',
    tags: ['Python', 'PyTorch', 'Transformers', 'Levenshtein', 'REST API'],
    image:
      'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1400&q=85',
    featured: true,
    sections: [
      {
        title: 'Transparent NLP vs. black-box correction',
        body:
          'Rather than hiding how edits are chosen, LexiFix AI exposes candidate rankings across Damerau-Levenshtein edit distance, American Soundex phonetic codes, QWERTY key proximity, and contextual bigram probabilities.'
      },
      {
        title: 'Transformer benchmarking',
        body:
          'Includes automated CLI and REST benchmarking comparing deterministic heuristics directly against `t5-base-grammar-correction`, `gec-t5_small`, and `flan-t5-small` on Precision, Recall, F1, CER, and WER.'
      },
      {
        title: 'Validation & quality',
        body:
          'Backed by a 24-test automated validation suite covering phonological edge cases, batch evaluation pipelines, and deterministic-vs-neural latency profiling.'
      }
    ],
    links: [],
    github: 'https://github.com/RishithSuresh/LexiFix-AI'
  },

  {
    slug: 'musiclens',
    number: '04',
    category: 'AUDIO AI · FLUTTER + FASTAPI',
    title: 'MusicLens',
    summary:
      'Interactive music analysis & procedural composition studio extracting 40+ audio features with 35% lower generation latency.',
    description:
      'An interactive visual music analyzer and AI compositor built with FastAPI and Flutter. Extracts 40+ spectral, temporal, and harmonic features per track, generates 10,000+ unique procedural motifs via caching & rule heuristics, and cuts composition latency by 35% via async pipelining.',
    highlights: ['40+ audio features', '10,000+ motifs · -35% latency', 'Analyze & Compose UI'],
    deployed: 'https://music-lens-red.vercel.app/',
    tags: ['Flutter', 'Dart', 'FastAPI', 'Python', 'Async DSP'],
    image:
      'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1400&q=85',
    featured: true,
    sections: [
      {
        title: '40+ spectral & harmonic features',
        body:
          'The audio-analysis pipeline extracts 40+ spectral, temporal, and harmonic descriptors per uploaded track for conditioning and interactive piano-roll visualization.'
      },
      {
        title: '35% faster procedural composition',
        body:
          'Combines rule-based heuristics and motif caching (10,000+ unique motifs) with async processing and batching, cutting end-to-end composition latency by 35% alongside bundled MP3/MIDI export.'
      },
      {
        title: 'Cross-platform Flutter glass UI',
        body:
          'Delivers Analyze and Compose modes cleanly in Flutter Web, deployed live for direct audio exploration.'
      }
    ],
    links: [{ label: 'Launch MusicLens', url: 'https://music-lens-red.vercel.app/' }],
    github: 'https://github.com/RishithSuresh/MusicLens'
  },

  {
    slug: 'neruvo',
    number: '05',
    category: '3D WEB · COMPUTATIONAL MODELING',
    title: 'Neruvo — Brain Visualizer',
    summary:
      'Interactive 3D visualization of human brain region activation driven by emotional stimuli and intensity telemetry.',
    description:
      'A full-stack computational neuroscience visualization app built with React Three Fiber and Three.js. Lets users trigger emotional states, adjust stimulus intensity, inspect glowing 3D brain regions in real time, and review intensity trends via Chart.js.',
    highlights: ['React Three Fiber 3D', 'Live emotion mapping', 'Chart.js telemetry'],
    deployed: 'https://neruvo-xmqr.vercel.app',
    tags: ['React Three Fiber', 'Three.js', 'React', 'Node.js', 'Chart.js'],
    image:
      'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=1400&q=85',
    featured: true,
    sections: [
      {
        title: 'Interactive 3D neural scene',
        body:
          'Renders an inspectable 3D brain anatomy model with dynamic activation overlays, labeled anatomical regions, smooth camera orbiting, and keyboard shortcuts for rapid stimulus switching.'
      },
      {
        title: 'Stimulus & analytics dashboard',
        body:
          'Pairs real-time stimulus intensity sliders with an Express REST backend logging session history and Chart.js visualizations tracking activation frequency and intensity patterns.'
      }
    ],
    links: [{ label: 'Explore 3D Brain', url: 'https://neruvo-xmqr.vercel.app' }],
    github: 'https://github.com/RishithSuresh/Neruvo'
  },

  {
    slug: 'pitchpulse',
    number: '06',
    category: 'TYPESCRIPT · LIVE UTILITY',
    title: 'PitchPulse (KickSplit)',
    summary:
      'Mobile-first football matchday organizer with weighted skill balancing, Fisher-Yates draws, and built-in match timer.',
    description:
      'A snappy TypeScript + React web app designed right for pitch-side match setup. Supports bulk player entry, decimal 0.0–10.0 skill weighting, fair Fisher-Yates draws, captain assignment, preset match countdown timers, and local match history.',
    highlights: ['0.0–10.0 skill balance', 'Match timer presets', 'Zero-backend local sync'],
    deployed: 'https://chaos11.vercel.app',
    tags: ['TypeScript', 'React', 'Vite', 'Fisher-Yates', 'PWA-Ready'],
    image:
      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1400&q=85',
    featured: true,
    sections: [
      {
        title: 'Fair pitch-side splits',
        body:
          'Uses unbiased Fisher-Yates randomization combined with optional 0.0–10.0 player ratings and unassigned player reporting to form balanced squads in seconds.'
      },
      {
        title: 'Matchday ergonomics',
        body:
          'Includes bulk roster pasting, captain selection, live match countdown presets, local persistence across refreshes, and one-tap copy/native share for team sheets.'
      }
    ],
    links: [{ label: 'Open PitchPulse', url: 'https://chaos11.vercel.app' }],
    github: 'https://github.com/RishithSuresh/PitchPulse'
  },

  {
    slug: 'studyflow',
    number: '07',
    category: 'FULL STACK · POSTGRESQL',
    title: 'StudyFlow',
    summary:
      'Multi-user study workspace syncing mock paper analytics and mistake logs across Express, Better Auth, and Neon PostgreSQL.',
    description:
      'A multi-user academic workspace built for tracking mock papers, structured mistake logs, and study progress. Combines session-isolated Express APIs, Better Auth authentication, Neon PostgreSQL JSONB persistence, and local IndexedDB paper storage.',
    highlights: ['Better Auth sessions', 'Neon PostgreSQL', 'IndexedDB papers'],
    deployed: 'https://studyflow35.vercel.app',
    tags: ['JavaScript', 'Express', 'Better Auth', 'Neon PostgreSQL'],
    image:
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1400&q=85',
    featured: false,
    sections: [
      {
        title: 'Architecture & storage split',
        body:
          'StudyFlow cleanly separates heavy exam PDFs from synchronized workspace telemetry: paper binaries stay instant in browser IndexedDB, while mistake logs and paper metadata sync safely across devices via `/api/workspace` backed by Neon PostgreSQL.'
      },
      {
        title: 'Multi-user isolation',
        body:
          'Authentication, sign-in, and cookie-scoped sessions are managed by Better Auth under `/api/auth/*`, ensuring every workspace read and mutation filters strictly by the authenticated user ID.'
      },
      {
        title: 'Engineering choices',
        body:
          'Leverages PostgreSQL `user_settings.settings` JSONB alongside user-namespaced LocalStorage caching so the interface loads immediately while treating the protected API as the single source of truth.'
      }
    ],
    links: [{ label: 'Live Workspace', url: 'https://studyflow35.vercel.app' }],
    github: 'https://github.com/RishithSuresh/StudyFlow'
  },

  {
    slug: 'dietingdisk',
    number: '08',
    category: 'DESKTOP SYSTEMS · PYTHON',
    title: 'DietingDisk',
    summary:
      'Read-only Windows storage auditor featuring SQLite WAL indexing, interactive drill-down treemaps, and explainable advice.',
    description:
      'A strictly non-destructive Windows disk auditor built with Python, FastAPI, SQLite, and pywebview. Inventories drives, renders one-level-at-a-time treemaps, and classifies files with explicit confidence reasoning without ever altering user data.',
    highlights: ['Strictly read-only', 'One-level treemap', 'SQLite WAL + pywebview'],
    deployed: '',
    tags: ['Python', 'FastAPI', 'SQLite WAL', 'pywebview'],
    image:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=85',
    featured: false,
    sections: [
      {
        title: 'Safety-first architecture',
        body:
          'Zero code paths delete, move, or rename scanned files. Game directories, databases, model checkpoints, and documents are conservatively protected with explainable rule classifications.'
      },
      {
        title: 'Scalable treemap exploration',
        body:
          'Queries SQLite metadata one directory depth at a time to keep memory lean across multi-terabyte drives, paired with searchable inventories and CSV export.'
      }
    ],
    links: [],
    github: 'https://github.com/RishithSuresh/DietingDisk'
  },

  {
    slug: 'grass-roots',
    number: '09',
    category: 'FULL STACK · SOLIDITY + SQL',
    title: 'Grass-Roots (Farm to Fork)',
    summary:
      '16-page transparent produce pricing platform with 15+ relational tables, Solidity smart-contract payments & JWT security.',
    description:
      'A full-stack produce tracking marketplace featuring 16 pages, 8 REST API routes, 15+ relational tables managing 100+ crop listings, Solidity blockchain payments, dual-role JWT authentication, bcrypt password hashing, rate limiting, and CORS security.',
    highlights: ['16 pages · 8 REST APIs', 'Solidity smart contracts', 'JWT + bcrypt security'],
    deployed: '',
    tags: ['HTML/CSS/JS', 'Solidity', 'SQL', 'JWT & bcrypt'],
    image:
      'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1400&q=85',
    featured: false,
    sections: [
      {
        title: 'Full-stack marketplace & Solidity',
        body:
          'Built 16 interactive views, 8 REST endpoints, and a normalized 15+ table database connecting farmers and retailers across 100+ tracked listings with Solidity-backed transactions.'
      },
      {
        title: 'Defense-in-depth auth',
        body:
          'Secured dual farmer/retailer workflows with JWT role verification, bcrypt encryption, CORS hardening, rate limiting, and strict input validation.'
      }
    ],
    links: [],
    github: 'https://github.com/RishithSuresh/Grass-Roots'
  },

  {
    slug: 'sign-language-recognition',
    number: '10',
    category: 'COMPUTER VISION · CNN + ML',
    title: 'Sign Language Recognition',
    summary:
      'End-to-end real-time ASL recognition benchmarking CNN (~94–96% accuracy) against RF, SVM, and KNN in a Streamlit webcam UI.',
    description:
      'A complete ASL gesture recognition pipeline combining synthetic-data support, HOG feature extraction, CNN deep learning (~94–96% expected accuracy) vs. RF/SVM/KNN baselines (~84–89%), confusion matrices, and a live webcam Streamlit interface with FPS telemetry.',
    highlights: ['CNN ~94–96% accuracy', 'RF / SVM / KNN (~84–89%)', 'Real-time Streamlit UI'],
    deployed: '',
    tags: ['Python', 'TensorFlow', 'CNN & HOG', 'Streamlit'],
    image:
      'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1400&q=85',
    featured: false,
    sections: [
      {
        title: 'Modular CV & evaluation pipeline',
        body:
          'Covers dataset loading, augmentation, HOG feature extraction, multi-model orchestration, and per-class evaluation with training curves and confusion matrices.'
      },
      {
        title: 'Real-time Streamlit inference',
        body:
          'Streams live webcam frames with live model switching, confidence percentages, FPS readouts, and instant screenshot capture.'
      }
    ],
    links: [],
    github: 'https://github.com/RishithSuresh/Sign-Language-Recognition-System'
  },

  {
    slug: 'threat-analyzer',
    number: '11',
    category: 'FINTECH SECURITY · WEB',
    title: 'Threat Analyzer (AML)',
    summary:
      'Processed 300 banking transactions across 6 REST APIs and 3 configurable rules ($100K threshold & 24h alerts).',
    description:
      'AI-powered anti-money-laundering risk profiling platform analyzing 300 transactions to flag structuring, layering, and spider-graph flows using 6 REST APIs (uploads, alerts, patterns, CSV exports) and 3 configurable rules including $100K and 24-hour velocity thresholds.',
    highlights: ['300 tx analyzed', '6 REST API endpoints', '$100K & 24h AML rules'],
    deployed: '',
    tags: ['JavaScript', 'REST APIs', 'AML Rules', 'Risk Scoring'],
    image:
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1400&q=85',
    featured: false,
    sections: [
      {
        title: 'Rule-based AML profiling',
        body:
          'Evaluates structuring, $100K single-transfer spikes, and 24-hour burst frequencies across 300 financial transactions with exportable CSV intelligence summaries.'
      }
    ],
    links: [],
    github: 'https://github.com/RishithSuresh/Threat-Analyzer'
  },

  {
    slug: 'risklens',
    number: '12',
    category: 'DATA SCIENCE · CAPSTONE',
    title: 'RiskLens — Credit Default ML',
    summary:
      'Imbalanced classification study evaluating Histogram Gradient Boosting across UCI credit default telemetry.',
    description:
      'An IDRA capstone machine-learning study profiling 22.12% imbalanced credit default risk on the UCI Taiwan dataset, identifying repayment history (PAY_0) signals and optimizing precision-recall tradeoffs.',
    highlights: ['HistGradientBoosting', 'Imbalanced ML', 'IDRA Capstone'],
    deployed: '',
    tags: ['Python', 'Scikit-Learn', 'Jupyter', 'Model Evaluation'],
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85',
    featured: false,
    sections: [
      {
        title: 'Modeling & threshold analysis',
        body:
          'Benchmarked tree ensembles against baselines on imbalanced default classification, generating correlation, confusion matrix, and threshold trade-off curves.'
      }
    ],
    links: [],
    github: 'https://github.com/RishithSuresh/RiskLens'
  }
];

export const primaryResearch = {
  eyebrow: 'Primary Investigation',
  title: 'Multimodal Deepfake Detection',
  venue: 'Cross-Dataset Audio-Visual Fusion Study · Ongoing',
  summary:
    'Exploring how spatial facial artefacts, temporal frame sampling, and acoustic embeddings converge to detect synthetic media across FaceForensics++, DF40, Celeb-DF, and SDFDC, focusing on cross-dataset ROC-AUC generalization.',
  highlights: ['Audio + Visual Fusion', '4 Benchmark Datasets', 'Cross-Dataset ROC-AUC'],
  ctaLabel: 'Explore the case study',
  url: '/projects/multimodal-deepfake-detection'
};

export const researchPapers = [
  {
    title: 'Deep Kernel Learning for Diabetic Retinopathy Detection Using Retinal Fundus Images',
    venue: '17th International Conference on Recent Engineering and Technology (ICRET 2026)',
    summary:
      'Presented clinical medical imaging research investigating hybrid deep kernel representations on retinal fundus scans at SVIT × Samarkand State University.',
    status: 'PRESENTED · MAY 2026',
    ctaLabel: 'View certificate',
    url: '/certificates/icret-2026-deep-kernel.jpeg'
  },
  {
    title: 'Rule-Based Auto Remediation for Known Issues',
    venue: 'Unisys India Campus Research Collaboration',
    summary:
      'Structured Windows Event Viewer telemetry paired with deterministic signature rules and automated PowerShell recovery workflows during a 7-month collaboration.',
    status: 'RECOGNIZED · 2026',
    ctaLabel: 'Explore case study',
    url: '/projects/rule-based-auto-remediation'
  },
  {
    title: 'Explainable Multi-Signal NLP vs. Seq2Seq Transformers',
    venue: 'Comparative Grammar & Spelling Evaluation · LexiFix AI',
    summary:
      'Benchmarked sub-millisecond deterministic signals (Damerau-Levenshtein, Soundex, QWERTY proximity, bigrams) against T5-base and Flan-T5 on CER, WER, and F1.',
    status: 'BENCHMARK · 24 TESTS',
    ctaLabel: 'Explore case study',
    url: '/projects/lexifix-ai'
  }
];

export const certifications = [
  {
    id: 'unisys-auto-remediation',
    title: 'Rule-Based Auto Remediation for Known Issues',
    issuer: 'Unisys India',
    date: 'Dec 2025 — Jul 2026',
    category: 'Recognition',
    preview: '/certificates/unisys-auto-remediation.jpeg',
    file: '/certificates/unisys-auto-remediation.jpeg',
    verifyUrl: '',
    credential: '',
    detail:
      'Certificate of Recognition awarded by Unisys India for campus research and engineering on Windows rule-based auto remediation workflows.'
  },
  {
    id: 'icret-2026-deep-kernel',
    title: 'Deep Kernel Learning for Diabetic Retinopathy Detection',
    issuer: 'SVIT × Samarkand State University (ICRET 2026)',
    date: 'May 2026',
    category: 'Research',
    preview: '/certificates/icret-2026-deep-kernel.jpeg',
    file: '/certificates/icret-2026-deep-kernel.jpeg',
    verifyUrl: '',
    credential: '',
    detail:
      'Certificate of Presentation at the 17th International Conference on Recent Engineering and Technology (ICRET 2026) for presenting research using retinal fundus images.'
  },
  {
    id: 'infosys-cuda-10',
    title: 'Learning CUDA 10 Programming',
    issuer: 'Infosys Springboard',
    date: 'Nov 2026',
    category: 'AI & Systems',
    preview: '/certificates/previews/infosys-cuda-10.png',
    file: '/certificates/infosys-cuda-10.pdf',
    verifyUrl: 'https://verify.onwingspan.com',
    credential: 'Infosys Verified',
    detail:
      'Course completion certificate covering GPU parallel computing and CUDA 10 programming fundamentals.'
  },
  {
    id: 'idra-data-science-ai',
    title: 'Data Science & AI Training & Internship Program',
    issuer: 'India Data Research Academy (IDRA)',
    date: 'Jul — Sep 2026',
    category: 'AI & Systems',
    preview: '/certificates/idra-data-science-ai.jpeg',
    file: '/certificates/idra-data-science-ai.jpeg',
    verifyUrl: 'https://www.idra.co.in/verify.html?id=IDRA-2026-898126',
    credential: 'IDRA-2026-898126',
    detail:
      'Completed intensive data science & AI sessions, practical deliverables, and a supervised capstone project.'
  },
  {
    id: 'nptel-organizational-behaviour',
    title: 'Organizational Behaviour (Elite — 81%)',
    issuer: 'NPTEL · IIT Hyderabad (SWAYAM)',
    date: 'Jul — Oct 2026',
    category: 'Coursework',
    preview: '/certificates/previews/nptel-organizational-behaviour.png',
    file: '/certificates/nptel-organizational-behaviour.pdf',
    verifyUrl: '',
    credential: 'NPTEL26MG113S852104944',
    detail:
      '12-week IIT Hyderabad NPTEL certification achieving Elite distinction with a consolidated score of 81%.'
  },
  {
    id: 'coursera-prompt-engineering',
    title: 'Prompt Engineering for ChatGPT',
    issuer: 'Vanderbilt University · Coursera',
    date: 'Dec 2024',
    category: 'AI & Systems',
    preview: '/certificates/previews/coursera-prompt-engineering.png',
    file: '/certificates/coursera-prompt-engineering.pdf',
    verifyUrl: 'https://coursera.org/verify/TX256PIXCBSU',
    credential: 'TX256PIXCBSU',
    detail:
      'Authorized by Vanderbilt University covering structured prompt patterns, reasoning workflows, and LLM systems design.'
  },
  {
    id: 'cisco-pcap-python',
    title: 'PCAP: Programming Essentials in Python',
    issuer: 'Cisco Networking Academy · OpenEDG',
    date: 'Jun 2024',
    category: 'Coursework',
    preview: '/certificates/previews/cisco-pcap-python.png',
    file: '/certificates/cisco-pcap-python.pdf',
    verifyUrl: '',
    credential: 'OpenEDG / NetAcad',
    detail:
      'Statement of Achievement covering Python syntax, algorithms, modules, file I/O, and object-oriented programming.'
  },
  {
    id: 'cyseck-ctf-volunteer',
    title: 'CySecK Cybersecurity Bootcamp & CTF Volunteer',
    issuer: 'CySecK · K-Tech CoE & BMSIT&M',
    date: 'Feb 2026',
    category: 'Recognition',
    preview: '/certificates/cyseck-ctf-volunteer.jpeg',
    file: '/certificates/cyseck-ctf-volunteer.jpeg',
    verifyUrl: '',
    credential: '',
    detail:
      'Certificate of Appreciation for serving as a volunteer during the 2-day Women-Only Cybersecurity Bootcamp & CTF competition.'
  },
  {
    id: 'incseption-hackathon-3rd',
    title: '3rd Place — <InCSEption> 8-Hour Hackathon',
    issuer: 'Dept. of CSE & IEEE CS · BMSIT&M',
    date: 'BMSIT&M',
    category: 'Competitions',
    preview: '/certificates/incseption-hackathon-3rd.jpeg',
    file: '/certificates/incseption-hackathon-3rd.jpeg',
    verifyUrl: '',
    credential: 'Team Quantum Leapers',
    detail:
      'Secured 3rd position with team Quantum Leapers in the 8-hour internal hackathon hosted by CSE & IEEE Computer Society.'
  },
  {
    id: 'empirex-ecell-3rd',
    title: '3rd Place — EmpireX Pitch & Presentation Challenge',
    issuer: 'E-Cell · BMSIT&M',
    date: 'Mar 2026',
    category: 'Competitions',
    preview: '/certificates/empirex-ecell-3rd.jpeg',
    file: '/certificates/empirex-ecell-3rd.jpeg',
    verifyUrl: '',
    credential: 'Team CashOverflow',
    detail:
      'Secured 3rd place with Team CashOverflow in EmpireX, focused on product strategy, creativity, and pitching.'
  },
  {
    id: 'anveshana-arvr-award',
    title: 'Best Entertainment Award — ARVR Club Showcase',
    issuer: 'IIC-BICEP · ANVESHANA’25, BMSIT&M',
    date: 'Mar 2025',
    category: 'Recognition',
    preview: '/certificates/anveshana-arvr-award.jpeg',
    file: '/certificates/anveshana-arvr-award.jpeg',
    verifyUrl: '',
    credential: 'ARVR Club',
    detail:
      'Certificate of Achievement awarded to the ARVR Club for winning Best Entertainment at the ANVESHANA’25 Club Showcase.'
  },
  {
    id: 'skillnation-powerbi-advanced',
    title: 'Basic to Advanced Microsoft Power BI',
    issuer: 'Skill Nation',
    date: 'Masterclass',
    category: 'AI & Systems',
    preview: '/certificates/previews/skillnation-powerbi-advanced.png',
    file: '/certificates/skillnation-powerbi-advanced.pdf',
    verifyUrl: '',
    credential: '2D0FACE5901D-2D0FA779EE29-2D01B4FA3A06',
    detail:
      'Completed the Advanced Masterclass on business intelligence modeling, DAX, and interactive analytics with Microsoft Power BI.'
  },
  {
    id: 'skillnation-powerbi-ai-dashboards',
    title: 'AI Dashboards using Microsoft Power BI',
    issuer: 'Skill Nation',
    date: 'Nov 2024',
    category: 'AI & Systems',
    preview: '/certificates/previews/skillnation-powerbi-ai-dashboards.png',
    file: '/certificates/skillnation-powerbi-ai-dashboards.pdf',
    verifyUrl: '',
    credential: '',
    detail:
      'Certified workshop focused on building AI-assisted decision dashboards and visual storytelling in Power BI.'
  },
  {
    id: 'access-denied-digital-forensics',
    title: 'Trail of Data: Digital Forensics in Action²',
    issuer: 'Access Denied Club · BMSIT&M',
    date: 'Dec 2024',
    category: 'Coursework',
    preview: '/certificates/access-denied-digital-forensics.jpeg',
    file: '/certificates/access-denied-digital-forensics.jpeg',
    verifyUrl: '',
    credential: '',
    detail:
      'Hands-on seminar covering core principles, investigation workflows, and practices in digital forensics.'
  }
];

export const experience = [
  {
    period: 'Sept 2026 — Dec 2026',
    role: 'Intern (Radar Application)',
    organization: 'LRDE · DRDO',
    detail:
      'Working on Radar Applications at the Electronics and Radar Development Establishment (LRDE), DRDO in Bengaluru.'
  },
  {
    period: 'Jul 2026 — Sep 2026',
    role: 'Data Science & AI Trainee',
    organization: 'India Data Research Academy (IDRA)',
    detail:
      'Completed structured Data Science & AI training and supervised capstone modeling on imbalanced risk analytics.'
  },
  {
    period: 'Jan 2026 — Jul 2026',
    role: 'Student Researcher',
    organization: 'UNISYS India',
    detail:
      'Created a rule-based remediation system for Windows Event Viewer to automate solutions for application errors, service failures, firewall issues, security events, and system-related incidents.'
  },
  {
    period: 'Apr 2025 — Present',
    role: 'President',
    organization: 'ARVR HUB · BMSIT',
    detail:
      'Coordinated workshops and training sessions to elevate AR/VR expertise within college, showcased club technology at Anveshana, and mentored students in VR gaming tools.'
  },
  {
    period: 'Nov 2024 — Apr 2025',
    role: 'Chief Secretary',
    organization: 'ARVR HUB · BMSIT',
    detail:
      'Coordinated and organized all club event documentation and collaborated with IEEE AESS to organise the mARtian AESSence Event.'
  },
  {
    period: 'Sept 2023 — Present',
    role: 'B.E. Computer Science & Engineering · CGPA 8.80',
    organization: 'BMS Institute of Technology and Management, Bengaluru',
    detail:
      'Pursuing undergraduate CSE (following Class 12 — 89.7% and Class 10 — 93% at St. Mary’s International School, Chikmagaluru) while leading technical research and student initiatives.'
  }
];

export const skills = [
  {
    group: 'Languages & Databases',
    items: [
      'Python',
      'C',
      'Java',
      'Solidity',
      'SQL',
      'MongoDB'
    ]
  },
  {
    group: 'AI, ML & Libraries',
    items: [
      'PyTorch',
      'TensorFlow',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'NLP & Computer Vision'
    ]
  },
  {
    group: 'Full-Stack & Mobile',
    items: [
      'HTML / CSS / JS',
      'React',
      'Node.js',
      'Express.js',
      'Flutter',
      'FastAPI'
    ]
  },
  {
    group: 'Design, 3D & Engineering Tools',
    items: [
      'Blender',
      'Unity',
      'Figma',
      'Power BI',
      'Jupyter Notebook',
      'Android Studio',
      'Arduino IDE'
    ]
  }
];

export const getGithubUsername = (value = '') => {
  const cleaned = value.trim().replace(/\/+$/, '')
  if (!cleaned) return ''
  return cleaned.includes('github.com/') ? cleaned.split('github.com/').pop().split('/')[0] : cleaned
}

export const getGithubUrl = (value = '') => {
  const cleaned = value.trim()
  if (!cleaned) return 'https://github.com'
  return /^https?:\/\//i.test(cleaned) ? cleaned : `https://github.com/${cleaned}`
}

export const terminalCommands = {
  help:
    'Available commands: about, projects, research, skills, experience, whoami, github, contact, theme, clear',

  whoami:
    `${profile.name} — ${profile.role} · ${profile.location}`,

  about:
    'Rishith Suresh — B.E. CSE (2023–2027, CGPA 8.80) at BMSIT&M, Bengaluru. Radar Application Intern at LRDE · DRDO, ARVR HUB President, former IDRA & Unisys India student researcher.',

  projects:
    'Featured projects: Grass-Roots, MusicLens, Threat Analyzer, Sign Language Recognition, Multimodal Deepfake Detection, and Rule-Based Auto Remediation (plus StudyFlow & DietingDisk).',

  research:
    'Research highlights: Multimodal Deepfake Detection, ICRET 2026 Deep Kernel Learning paper, Unisys Auto-Remediation research, and LexiFix AI NLP benchmarks.',

  skills:
    'Explore the Skills section for my programming languages, AI/ML frameworks, web/app technologies, and 3D/embedded tools.',

  experience:
    'Experience: Radar Application Intern at LRDE · DRDO (Sept–Dec 2026); Data Science & AI Trainee at IDRA; Student Researcher at Unisys India; ARVR HUB President & Chief Secretary; B.E. CSE at BMSIT&M (CGPA 8.80).',

  github:
    `GitHub profile: ${getGithubUrl(profile.github)}`,

  contact:
    `Email: ${profile.email} · Phone: ${profile.phone} · Based in ${profile.location}`,

  clear: ''
};
