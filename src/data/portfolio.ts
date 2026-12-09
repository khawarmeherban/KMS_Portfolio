/**
 * Single source of truth for all portfolio content (bio, projects, experience,
 * skills, education, certifications, awards, community, referees, and contact config).
 * No third-party runtime libraries — uses Vite's import.meta.env.BASE_URL for asset paths.
 */
import { sanitizeHttpsUrl } from '../utils/url';

export interface SocialLinks {
  github: string;
  githubRepos: string;
  linkedin: string;
  facebook: string;
  instagram: string;
  email: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category:
  | 'AI & Computer Vision'
  | 'AI & Sustainability'
  | 'Generative AI & RAG'
  | 'Deep Learning'
  | 'EdTech Platform'
  | 'E-Commerce'
  | 'Web & AI Prototype';
  description: string;
  technologies: string[];
  accentFrom: string;
  accentTo: string;
  liveUrl?: string;
  githubUrl?: string;
  statusLabel: string;
  caseStudy: {
    overview: string;
    problem: string;
    architecture: string[];
    highlights: string[];
  };
}

export interface SkillCategory {
  id: string;
  label: string;
  summary: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  type: 'Work Experience' | 'Education & Teaching' | 'Technical Training' | 'Completed Training';
  summary: string;
  highlights: string[];
  programUrl?: string;
  programLabel?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  focusTags: string[];
  icon: 'brain' | 'layers' | 'sparkles' | 'database' | 'webhook' | 'workflow' | 'cpu';
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  certificateUrl?: string;
}

export interface AwardItem {
  title: string;
  organization: string;
  period: string;
  certificateUrl?: string;
}

export interface ResearchInterestItem {
  id: string;
  title: string;
  shortLabel: string;
  primary: boolean;
  icon: 'brain' | 'ml' | 'dl' | 'genai' | 'llm' | 'cv' | 'engineering' | 'multimodal' | 'impact';
  topics: string[];
}

const withBase = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const PORTFOLIO_CONFIG = {
  brand: {
    fullName: 'Khawar Meherban Shah',
    monogram: 'KMS',
    headlineRoles: 'AI Engineer | Full-Stack Developer | Software Engineer',
    identities: [
      'AI Engineer / AI Developer',
      'Full-Stack Developer',
      'Generative AI & LLM Enthusiast',
      'Software Engineer',
      'STEM & Robotics Educator',
    ],
    primaryTagline: 'Building Intelligent Solutions. Engineering Digital Experiences.',
    secondaryTagline: 'Where AI, Engineering & Creativity Connect.',
    heroStatement:
      'Transforming ideas into intelligent digital products through software engineering, AI, and creative problem-solving.',
    location: 'Rawalpindi, Pakistan',
    languages: ['Shina (Native)', 'Urdu (Fluent)', 'English (Fluent)'],
    portraits: {
      studio: withBase('images/profile-studio.jpg'),
    },
  },

  links: {
    github: 'https://github.com/khawarmeherban',
    githubRepos: 'https://github.com/khawarmeherban?tab=repositories',
    linkedin: 'https://www.linkedin.com/in/khawar-shah/',
    facebook: 'https://www.facebook.com/khawar.shah.6/',
    instagram: 'https://www.instagram.com/itx.xkms/',
    email: import.meta.env.VITE_CONTACT_EMAIL || 'khawarmeherban@gmail.com',
    resumeUrl: import.meta.env.VITE_RESUME_URL || withBase('resume/Khawar_Meherban_Shah_CV.pdf'),
  } as SocialLinks & { resumeUrl: string },

  contact: {
    endpoint: sanitizeHttpsUrl(import.meta.env.VITE_CONTACT_ENDPOINT),
    web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '',
    heading: "Have an Idea? Let's Build Something Intelligent.",
    subheading:
      'Open to AI engineering collaborations, full-stack product development, research opportunities, and STEM education initiatives.',
  },

  navigation: [
    { id: 'hero', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ],

  about: {
    paragraphs: [
      'I am a Software Engineering graduate from Karakoram International University with three years of frontend development experience and practical project work in Artificial Intelligence, Computer Vision, and Full-Stack Development.',
      'My journey combines software development, applied machine learning experimentation, STEM & robotics education for learners aged 5–16, and continuous technical growth.',
      'I enjoy transforming complex problems into practical digital solutions — from real-time sign-language recognition and sustainability analytics to LLM-powered document assistants and full-stack web platforms.',
      'My research and engineering interests include Computer Vision, Multimodal AI, Generative AI, Large Language Models, Retrieval-Augmented Generation (RAG), AI for accessibility and education, and intelligent automation.',
    ],
    milestones: [
      {
        year: '2020–2023',
        title: 'Software Engineering & Frontend Systems',
        detail:
          'Delivered 15+ web applications with Vue.js and React.js at Pine Technologies while completing BSc Software Engineering at Karakoram International University.',
      },
      {
        year: '2024–2025',
        title: 'Applied AI, Computer Vision & Community Mentorship',
        detail:
          'Completed NAVTTC AI training (Grade A+), built real-time CV & ML systems, and began mentoring students through the Aga Khan Social Welfare Board Udaan Initiative.',
      },
      {
        year: '2025–Present',
        title: 'Full-Time FDE Training, Generative AI & STEM Education',
        detail:
          'Currently enrolled full-time in the 3-month RapidDev × Edversity Forward Deployed Engineer (FDE) AI programme alongside Generative AI/RAG engineering and STEM & robotics education.',
      },
    ],
    focusAreas: [
      'Computer Vision & Multimodal AI',
      'Generative AI & LLMs',
      'Retrieval-Augmented Generation (RAG)',
      'Full-Stack Engineering',
      'AI for Accessibility & Education',
      'Intelligent Automation',
    ],
  },

  skillCategories: [
    {
      id: 'programming',
      label: 'Programming',
      summary: 'Core languages for AI engineering, backend logic, and modern web systems.',
      skills: ['Python', 'JavaScript', 'TypeScript', 'PHP', 'SQL'],
    },
    {
      id: 'frontend',
      label: 'Frontend',
      summary: 'Component-driven interfaces with responsive architecture and crisp interaction.',
      skills: [
        'HTML5',
        'CSS3',
        'React.js',
        'Vue.js',
        'Next.js',
        'Tailwind CSS',
        'Streamlit',
        'Recharts',
        'Electron.js',
      ],
    },
    {
      id: 'backend',
      label: 'Backend',
      summary: 'Structured APIs, relational data modeling, and reliable service integration.',
      skills: [
        'FastAPI',
        'Flask',
        'REST APIs',
        'PostgreSQL',
        'SQLModel',
        'Alembic',
        'Pydantic',
        'Firebase',
        'Sanity CMS',
      ],
    },
    {
      id: 'ai',
      label: 'Artificial Intelligence',
      summary: 'Applied machine learning, computer vision, data analytics, and generative AI pipelines.',
      skills: [
        'Machine Learning',
        'Generative AI',
        'LLMs',
        'Prompt Engineering',
        'RAG',
        'Gemini API',
        'Qwen (DashScope)',
        'OpenCV',
        'MediaPipe',
        'YOLOv10',
        'TensorFlow / Keras',
        'Scikit-learn',
        'Pandas',
        'NumPy',
        'Matplotlib',
        'Seaborn',
      ],
    },
    {
      id: 'tools',
      label: 'Tools & Technologies',
      summary: 'Version control, analytics, containerization exposure, and embedded prototyping.',
      skills: ['Git', 'GitHub', 'Docker', 'Anaconda', 'Arduino', 'Power BI', 'VS Code', 'Jira', 'APIs'],
    },
    {
      id: 'design',
      label: 'Design',
      summary: 'Human-centered layouts focused on clarity, hierarchy, and accessibility.',
      skills: ['Responsive UI', 'UX Principles', 'Modern Web Design'],
    },
    {
      id: 'content',
      label: 'Content Creation & Media',
      summary: 'Educational storytelling, YouTube production, and clear technical communication.',
      skills: [
        'YouTube',
        'Content Creation',
        'Video Editing',
        'Scriptwriting',
        'Technical Storytelling',
        'Thumbnail Design',
        'Educational Content',
        'Public Speaking',
      ],
    },
  ] as SkillCategory[],

  marqueeTech: [
    'Python',
    'TypeScript',
    'React.js',
    'Next.js',
    'Vue.js',
    'FastAPI',
    'Flask',
    'PostgreSQL',
    'Gemini API',
    'LLMs & RAG',
    'OpenCV',
    'MediaPipe',
    'YOLOv10',
    'TensorFlow / Keras',
    'Scikit-learn',
    'Docker',
    'Tailwind CSS',
    'Arduino',
  ],

  projects: [
    {
      id: 'alphahand',
      title: 'AlphaHand',
      subtitle: 'Real-Time American Sign Language Recognition',
      category: 'AI & Computer Vision',
      description:
        'Webcam-based ASL alphabet recognition system extracting 21 hand landmarks via MediaPipe Hands, backed by a Flask ML API with temporal smoothing, sentence building, text-to-speech, Gemini-assisted correction, Roman Urdu translation, and a learning mode.',
      technologies: [
        'Python',
        'Flask',
        'MediaPipe',
        'OpenCV',
        'Scikit-learn',
        'React',
        'Tailwind CSS',
        'Gemini API',
      ],
      accentFrom: '#4D8DFF',
      accentTo: '#38BDF8',
      liveUrl: 'https://alphahand.netlify.app/',
      githubUrl: 'https://github.com/khawarmeherban/asl-alphabet-detector',
      statusLabel: 'Live Demo Available',
      caseStudy: {
        overview:
          'AlphaHand bridges communication gaps by translating live ASL hand gestures into readable sentences, spoken audio, and Roman Urdu translations directly from a webcam.',
        problem:
          'Isolated frame-by-frame sign classifiers suffer from jitter, inconsistent lighting, and raw character streams that are hard to read without linguistic refinement.',
        architecture: [
          'MediaPipe Hands and OpenCV extract 21 spatial hand landmarks with custom feature engineering.',
          'Compared Random Forest, Extra Trees, and RBF-SVM classifiers on a held-out split; Flask API serves ranked predictions with confidence scores.',
          'Temporal smoothing stabilizes predictions while Gemini API powers sentence correction, Roman Urdu translation, and interactive learning mode.',
        ],
        highlights: [
          'Real-time webcam inference with confidence-ranked predictions and temporal smoothing.',
          'Built-in sentence builder, text-to-speech output, Roman Urdu translation, and learning mode.',
          'Live frontend deployed on Netlify with full open-source code on GitHub.',
        ],
      },
    },
    {
      id: 'sustainai-tracker',
      title: 'SustainAI Tracker',
      subtitle: 'AI Sustainability Analytics & Forecasting for Industries',
      category: 'AI & Sustainability',
      description:
        'Full-stack sustainability analytics dashboard for energy, carbon, and waste metrics across steel, concrete, and textile datasets — featuring 3–30-day linear-regression forecasting, z-score anomaly detection, scenario simulation, and a Gemini data assistant.',
      technologies: ['Python', 'Flask', 'Pandas', 'NumPy', 'Scikit-learn', 'Gemini', 'React', 'Vite'],
      accentFrom: '#10B981',
      accentTo: '#4D8DFF',
      githubUrl: 'https://github.com/khawarmeherban/AI-Sustainability-Tracker-for-Industries',
      statusLabel: 'Applied ML & Analytics',
      caseStudy: {
        overview:
          'SustainAI Tracker converts industrial energy, carbon, and waste datasets into interactive analytics, short-term forecasts, sustainability scores, and AI-guided optimization insights.',
        problem:
          'Industrial sustainability reporting often relies on static spreadsheets that miss consumption anomalies and fail to simulate reduction scenarios.',
        architecture: [
          'Pandas and NumPy process steel, concrete, and textile datasets for standardized sustainability scoring.',
          'Scikit-learn powers 3–30-day linear-regression forecasting alongside z-score anomaly detection.',
          'React + Vite dashboard paired with Flask API and a Gemini-powered natural-language data assistant.',
        ],
        highlights: [
          'Cross-industry benchmarking across steel, concrete, and textile operational profiles.',
          'Interactive what-if scenario simulation and automated anomaly alerts.',
          'Combines deterministic statistical modeling with conversational Gemini explanations.',
        ],
      },
    },
    {
      id: 'kms-cv-chatbot',
      title: 'KMS CV Chatbot',
      subtitle: 'LLM Question Answering Over Uploaded Documents',
      category: 'Generative AI & RAG',
      description:
        'Document Q&A assistant that parses uploaded PDF, DOCX, and TXT files, chunks and ranks text by keyword overlap, and grounds Qwen (via Alibaba Cloud DashScope) responses strictly in retrieved document context.',
      technologies: ['Python', 'Streamlit', 'Qwen (DashScope)', 'pypdf', 'python-docx', 'RAG'],
      accentFrom: '#8B5CF6',
      accentTo: '#4D8DFF',
      githubUrl: 'https://github.com/khawarmeherban/KMS_CV_Chatbot',
      statusLabel: 'Generative AI & Document Q&A',
      caseStudy: {
        overview:
          'KMS CV Chatbot turns static CVs and documents into an interactive question-answering experience, enabling fast exploration of qualifications, projects, and technical experience.',
        problem:
          'Reviewing lengthy PDFs or CVs manually is time-consuming, while ungrounded LLMs risk fabricating facts not present in the source document.',
        architecture: [
          'Document ingestion pipeline parses PDF, DOCX, and TXT uploads via pypdf and python-docx.',
          'Chunking and keyword-overlap ranking select the most relevant passages per user query.',
          'Grounded prompting routes selected context to Qwen via Alibaba Cloud DashScope inside a Streamlit UI.',
        ],
        highlights: [
          'Supports multi-format document uploads (PDF, DOCX, TXT).',
          'Strict grounding prompt keeps answers faithful to uploaded resume/document content.',
          'Clean, reproducible Python & Streamlit codebase on GitHub.',
        ],
      },
    },
    {
      id: 'face-attendance',
      title: 'Face-Recognition Attendance System',
      subtitle: 'Real-Time YOLOv10 Classroom Attendance Pipeline',
      category: 'AI & Computer Vision',
      description:
        'Real-time face-detection and automated attendance logging pipeline built with YOLOv10 and OpenCV — benchmarked at 5 FPS and tested with a class of 19 students with automated Excel reporting.',
      technologies: ['Python', 'YOLOv10', 'OpenCV', 'Excel'],
      accentFrom: '#38BDF8',
      accentTo: '#6366F1',
      githubUrl: 'https://github.com/khawarmeherban',
      statusLabel: 'Computer Vision Prototype',
      caseStudy: {
        overview:
          'Automates classroom attendance capture through real-time computer vision, reducing manual roll-call overhead and exporting structured attendance sheets automatically.',
        problem:
          'Manual classroom attendance is slow and error-prone, while heavy recognition pipelines often struggle to run smoothly on standard classroom hardware.',
        architecture: [
          'YOLOv10 and OpenCV perform live face detection at 5 FPS on standard webcam streams.',
          'Student identity matching logs timestamped attendance records automatically.',
          'Exports clean, ready-to-use Excel attendance reports per session.',
        ],
        highlights: [
          'Tested in a real classroom setting with 19 students.',
          'Automated Excel report generation with zero manual transcription.',
          'Lightweight Python + OpenCV pipeline designed for accessible hardware.',
        ],
      },
    },
    {
      id: 'handwritten-digit-cnn',
      title: 'Handwritten Digit Recognition (CNN)',
      subtitle: 'Interactive MNIST Deep Learning Classifier',
      category: 'Deep Learning',
      description:
        'Trained a Convolutional Neural Network on MNIST using TensorFlow/Keras with two convolution–max-pooling blocks and a 128-unit dense layer, paired with an interactive Tkinter drawing canvas for live digit prediction.',
      technologies: ['Python', 'TensorFlow / Keras', 'NumPy', 'Matplotlib', 'Tkinter'],
      accentFrom: '#00707c',
      accentTo: '#52c7cf',
      githubUrl: 'https://github.com/khawarmeherban/handwritten-digit-recognition',
      statusLabel: 'Deep Learning App',
      caseStudy: {
        overview:
          'Provides an interactive desktop drawing canvas that feeds hand-drawn digits directly into a trained CNN for real-time classification.',
        problem:
          'Understanding CNN behavior is easier when users can sketch digits directly and observe live predictions rather than evaluating static test batches.',
        architecture: [
          'Two convolution–max-pooling blocks followed by a 128-unit dense layer and softmax output trained with Adam on MNIST.',
          'Pillow and NumPy preprocess canvas strokes into normalized 28×28 grayscale tensors.',
          'Tkinter GUI renders the interactive drawing pad and predicted digit probabilities.',
        ],
        highlights: [
          'End-to-end training and desktop inference workflow in Python.',
          'Interactive drawing canvas for immediate visual testing.',
          'Clean open-source repository on GitHub.',
        ],
      },
    },
    {
      id: 'virtual-ai-painter',
      title: 'Virtual AI Painter',
      subtitle: 'Gesture-Based Real-Time Drawing Application',
      category: 'AI & Computer Vision',
      description:
        'Modular computer-vision drawing studio powered by OpenCV and MediaPipe Hand Landmarker that maps live hand gestures to hover, draw, and erase modes with line interpolation, alpha-blended NumPy canvas, and FPS monitoring.',
      technologies: ['Python', 'OpenCV', 'MediaPipe', 'NumPy'],
      accentFrom: '#00707c',
      accentTo: '#f2a93b',
      githubUrl: 'https://github.com/khawarmeherban/Virtual-AI-Painter---Full-Featured-Gesture',
      statusLabel: 'Computer Vision Studio',
      caseStudy: {
        overview:
          'Turns any standard webcam into a touchless air-drawing canvas controlled entirely through hand gestures.',
        problem:
          'Raw finger-tip tracking produces jagged strokes and accidental marks when users move their hand between UI controls.',
        architecture: [
          'Modular architecture separating hand tracker, canvas manager, gesture state machine, UI manager, and performance tracker.',
          'Gesture state machine cleanly switches between hover, draw, and erase modes.',
          'Line interpolation and persistent NumPy canvas alpha-blended smoothly over the webcam feed.',
        ],
        highlights: [
          'Smooth interpolated strokes with real-time FPS telemetry.',
          'Touchless mode switching for color selection, drawing, and erasing.',
          'Full modular Python source available on GitHub.',
        ],
      },
    },
    {
      id: 'hand-gesture-control',
      title: 'Hand Gesture System Control',
      subtitle: 'Touchless Volume & Brightness Controller',
      category: 'AI & Computer Vision',
      description:
        'Real-time hand-tracking utility that maps finger-distance geometry to Windows system audio volume and screen brightness using OpenCV, MediaPipe, and Pycaw.',
      technologies: ['Python', 'OpenCV', 'MediaPipe', 'NumPy', 'Pycaw'],
      accentFrom: '#52c7cf',
      accentTo: '#00707c',
      githubUrl: 'https://github.com/khawarmeherban/hand-gesture-control',
      statusLabel: 'CV Interaction Prototype',
      caseStudy: {
        overview:
          'Prototypes natural human-computer interaction by letting users adjust system volume and screen brightness with simple pinch gestures.',
        problem:
          'Bridging webcam landmark detection with OS-level hardware controls requires smooth distance normalization and noise filtering.',
        architecture: [
          'MediaPipe extracts real-time hand landmarks from OpenCV video streams.',
          'Thumb-to-index Euclidean distance maps smoothly onto normalized audio and display brightness ranges.',
          'Integrates Pycaw, screen-brightness-control, and pyttsx3 for responsive system feedback.',
        ],
        highlights: [
          'Real-time touchless control of both audio volume and screen brightness.',
          'Lightweight Python prototype runnable on standard laptop webcams.',
          'Open-source Jupyter/Python implementation on GitHub.',
        ],
      },
    },
    {
      id: 'mental-health-support',
      title: 'AI Mental Health Support Platform',
      subtitle: 'Supportive Chat, Mood Tracking & Safety Triage Prototype',
      category: 'Web & AI Prototype',
      description:
        'Supportive web-chat prototype built with React and Firebase featuring user authentication, Firestore persistence, mood tracking, rule-based emotion classification (0–100 stress score), and crisis-resource safety referrals.',
      technologies: ['React.js', 'Vite', 'Tailwind CSS', 'Firebase', 'JavaScript'],
      accentFrom: '#00707c',
      accentTo: '#f2a93b',
      githubUrl: 'https://github.com/khawarmeherban/AI-powered-mental-health-support-web-platform',
      statusLabel: 'Web Prototype',
      caseStudy: {
        overview:
          'Combines mood journaling, supportive check-in chat, and deterministic safety guardrails in a responsive React + Firebase web application.',
        problem:
          'Mental-health web prototypes must prioritize predictable crisis-resource referrals and transparent state handling rather than unguarded generative text.',
        architecture: [
          'React 18 + Vite frontend with Firebase Authentication and Firestore persistence.',
          'Rule-based emotion classifier using keyword lexicons across four emotions with a 0–100 stress indicator.',
          'Risk-keyword detector surfaces immediate crisis-resource referrals alongside template-based supportive responses.',
        ],
        highlights: [
          'Full user authentication, mood history tracking, and personal dashboard.',
          'Transparent, deterministic safety-first crisis messaging design.',
          'Open-source codebase on GitHub.',
        ],
      },
    },
    {
      id: 'dar-ul-ilm',
      title: 'Dar-ul-Ilm Institute',
      subtitle: 'Modern Educational Web Platform',
      category: 'EdTech Platform',
      description:
        'A structured, modern educational web platform engineered with Next.js and TypeScript to present academic programs, institutional identity, and student resources cleanly.',
      technologies: ['Next.js', 'TypeScript', 'React.js', 'Tailwind CSS', 'Responsive UI'],
      accentFrom: '#4D8DFF',
      accentTo: '#8B5CF6',
      liveUrl: 'https://www.darulilmofficial.com/',
      githubUrl: 'https://github.com/khawarmeherban?tab=repositories',
      statusLabel: 'Live Platform',
      caseStudy: {
        overview:
          'Dar-ul-Ilm Institute provides an accessible, fast-loading digital presence for an educational institution with clear information architecture across desktop and mobile.',
        problem:
          'Educational institutions often rely on outdated, slow websites that make program discovery and mobile navigation frustrating for students and parents.',
        architecture: [
          'Next.js and TypeScript deliver type-safe, SEO-friendly page architecture.',
          'Modular UI components ensure consistent visual hierarchy across program and info pages.',
          'Mobile-first responsive design supports broad accessibility on everyday devices.',
        ],
        highlights: [
          'Clean editorial presentation tailored for academic clarity.',
          'Strongly typed component and content structure in TypeScript.',
          'Optimized performance and intuitive navigation flow.',
        ],
      },
    },
    {
      id: 'novamart',
      title: 'NovaMart',
      subtitle: 'Multi-Vendor E-Commerce Marketplace',
      category: 'E-Commerce',
      description:
        'A multi-vendor e-commerce marketplace engineered with product catalog management, seller workflows, structured categories, order processing, and COD-oriented business logic.',
      technologies: ['React.js', 'REST APIs', 'PostgreSQL', 'Tailwind CSS', 'Full-Stack'],
      accentFrom: '#6366F1',
      accentTo: '#EC4899',
      githubUrl: 'https://github.com/khawarmeherban',
      statusLabel: 'Marketplace Architecture',
      caseStudy: {
        overview:
          'NovaMart models a real-world multi-vendor retail ecosystem tailored for Cash-on-Delivery (COD) regional commerce, connecting multiple sellers and buyers under one storefront.',
        problem:
          'Standard single-vendor templates lack seller isolation, structured category management, and COD order-verification flows required in emerging e-commerce markets.',
        architecture: [
          'Multi-vendor domain model supporting seller onboarding, inventory, and category trees.',
          'Order lifecycle management designed specifically around COD fulfillment workflows.',
          'Responsive storefront and management views with clean state separation.',
        ],
        highlights: [
          'Dedicated seller product management and category organization.',
          'End-to-end cart, checkout, and COD order tracking structure.',
          'Scalable architecture ready for multi-merchant operations.',
        ],
      },
    },
  ] as ProjectItem[],

  experiences: [
    {
      id: 'pine-technologies',
      organization: 'Pine Technologies Pvt Ltd',
      role: 'Frontend Developer (Gilgit, Pakistan)',
      period: '2020 – 2023',
      type: 'Work Experience',
      summary:
        'Progressed from front-end intern to contracted developer, delivering 15+ production web applications within Agile teams.',
      highlights: [
        'Delivered 15+ web applications with Vue.js, React.js, PHP, HTML, and CSS.',
        'Integrated REST APIs and collaborated across Agile engineering workflows.',
        'Progressed from front-end internship to a contracted developer role.',
        'Served as internal instructor for a six-month HTML/CSS/JavaScript training cohort.',
      ],
    },
    {
      id: 'bellmedex',
      organization: 'Bellmedex',
      role: 'Medical Billing Executive',
      period: 'October 2024 – June 2026',
      type: 'Work Experience',
      summary:
        'Managed structured healthcare revenue cycle operations with strong attention to compliance, accuracy, and operational workflows.',
      highlights: [
        'Revenue cycle management across healthcare billing pipelines.',
        'Claims processing and accounts receivable follow-up.',
        'Verification of benefits (VOB) and payer coordination.',
        'Denial management and structured healthcare billing workflows.',
      ],
    },
    {
      id: 'learnobots',
      organization: 'LearnOBots',
      role: 'Tech Fellow — STEM, AI & Robotics Educator (Islamabad, Pakistan)',
      period: 'April 2025 – June 2026',
      type: 'Education & Teaching',
      summary:
        'Served as a Tech Fellow under the MoFE&PT × Federal Directorate of Education (FDE) × LearnOBots initiative, delivering hands-on STEAM, AI, prompt-engineering, coding, and robotics education via the LearnOSTEAM platform for learners aged 5–16.',
      highlights: [
        'Delivered structured AI, STEAM, coding, and Arduino-based robotics modules (Grade 1 to Matric) using the LearnOSTEAM platform and hardware kits.',
        'Guided learners through practical prompt engineering, microcontroller prototyping, and troubleshooting circuits, sensors, and code.',
        'Tracked student progress and assessments via LearnOSTEAM while collaborating with school faculty to integrate STEAM modules into school timetables.',
        'Supervised and mentored student teams for the STEM Exhibition Competition (Federal Directorate of Education × LearnOBots).',
      ],
      programUrl: 'https://school.learnosteam.com/',
      programLabel: 'Explore LearnOSTEAM platform',
    },
    {
      id: 'edversity',
      organization: 'RapidDev × Edversity',
      role: 'Forward Deployed Engineer (FDE) — Full-Time 3-Month Training',
      period: '12-Week Full-Time · In Progress',
      type: 'Technical Training',
      summary:
        'Currently enrolled full-time in the 12-week RapidDev × Edversity Forward Deployed Engineer (FDE) programme focused on shipping production-grade full-stack and AI systems directly for real customer workflows.',
      highlights: [
        'Phase 1 (Weeks 1–4): Python, OOP, mypy, Pydantic, pytest, FastAPI REST APIs, PostgreSQL / SQLModel / Alembic, and live API deployment.',
        'Phase 2 (Weeks 5–8): Frontend API integration (Tailwind CSS, JS), AI coding agents (Plan–Implement–Verify workflow), LLM APIs, and RAG pipelines.',
        'Phase 3 (Weeks 9–12): Customer problem scoping, multi-agent workflow automation, Docker, CI/CD, auth, and production reliability (Ruff, mypy).',
        'Capstone Standard: End-to-end live automated business workflow deployed to a public URL with architecture docs, logging, and evaluation.',
      ],
      programUrl: 'https://fde-program.edversity.ai/',
      programLabel: 'View official FDE curriculum',
    },
    {
      id: 'alibaba-cloud',
      organization: 'Alibaba Cloud AI × Bano Qabil',
      role: 'AI & Generative AI Training',
      period: '2026',
      type: 'Completed Training',
      summary:
        'Completed structured 2–3 month AI training covering LLM fundamentals, generative AI, prompt engineering, RAG concepts, and Alibaba Cloud AI tools.',
      highlights: [
        'Hands-on exposure to Qwen models, DashScope API, and Alibaba Cloud Model Studio.',
        'Covered LLM fundamentals, prompt engineering, and Retrieval-Augmented Generation concepts.',
      ],
    },
    {
      id: 'navttc-ai',
      organization: 'NAVTTC · Corvit Networks, Rawalpindi',
      role: 'Artificial Intelligence (ML, Deep Learning & Communication) — Grade A+',
      period: 'Dec 2024 – Feb 2025',
      type: 'Completed Training',
      summary:
        'Completed intensive national AI training with Grade A+, covering machine learning, deep learning foundations, and practical computer-vision dataset and model development.',
      highlights: [
        'Achieved Grade A+ across Machine Learning, Deep Learning, and Technical Communication.',
        'Built practical computer-vision datasets and neural network prototypes.',
      ],
    },
  ] as ExperienceItem[],

  education: {
    degree: 'BSc Software Engineering',
    institution: 'Karakoram International University (KIU), Gilgit, Pakistan',
    cgpa: '3.03 / 4.00',
    percentage: '66.07% · 134 Credit Hours',
    graduationYear: '2018 – 2022 (Result Declared Oct 2023)',
    attestation: 'HEC Attested Degree & Transcript',
    thesis: {
      title: 'GB Online Complaint Reporting System',
      description:
        'A web platform for submitting and tracking public complaints in Gilgit-Baltistan featuring role-based citizen, police, operator, and administrator portals, Firebase authentication, case assignment, status tracking, document upload, and analytics.',
      supervisor: 'Sajid Hussain',
    },
    focus: [
      'Artificial Intelligence, Big Data Analytics & Fundamentals of Data Mining',
      'Data Structures & Algorithms, Database Systems & Data Warehousing',
      'Cloud Computing, Software Engineering & Human-Computer Interaction',
      'Calculus, Linear Algebra, Probability & Statistics, Discrete Structures & Operational Research',
    ],
    priorEducation: [
      {
        qualification: 'Higher Secondary Certificate (Pre-Engineering)',
        institution: "St. Patrick's College, Karachi · BIE Karachi",
        period: '2015 – 2017',
        attestation: 'IBCC Attested',
      },
      {
        qualification: 'Secondary School Certificate (Science)',
        institution: 'Genius Academy, Karachi · BSE Karachi',
        period: '2015',
        grade: 'Grade A (626 / 850)',
        attestation: 'IBCC Attested',
      },
    ],
    references: [
      {
        name: 'Dr. Aftab Ahmed Khan, PhD (TU Munich)',
        role: 'Associate Professor, Dept. of Computer Sciences, Karakoram International University',
        context: 'Course instructor & academic supervisor during BSc Software Engineering',
        email: 'aftab.ahmed@kiu.edu.pk',
      },
      {
        name: 'Dr. Inam Ullah Khan',
        role: 'Senior Member, IEEE · Associate Professor, Lincoln University College, Malaysia',
        context: 'Instructor & mentor on the NAVTTC / Corvit Artificial Intelligence course',
        email: 'inamullahkhan05@gmail.com',
      },
    ],
    certifications: [
      {
        title: 'Start Writing Prompts like a Pro',
        issuer: 'Google · Coursera',
        date: 'Nov 2026',
        certificateUrl: withBase('certificates/google-start-writing-prompts.pdf'),
      },
      {
        title: 'Crash Course on Python',
        issuer: 'Google · Coursera',
        date: 'Oct 2026',
        certificateUrl: withBase('certificates/google-crash-course-python.pdf'),
      },
      {
        title: 'Artificial Intelligence (ML, Deep Learning & Communication) — Grade A+',
        issuer: 'NAVTTC · Corvit Networks',
        date: 'Mar 2025',
        certificateUrl: withBase('certificates/navttc-ai-grade-a-plus.pdf'),
      },
      {
        title: 'STEAM, Computer Science & Entrepreneurship Training',
        issuer: 'LearnOBots × IST',
        date: '2025',
        certificateUrl: withBase('certificates/learnobots-steam-cs-training.pdf'),
      },
      {
        title: 'Python Essentials 2',
        issuer: 'Cisco Networking Academy & OpenEDG',
        date: 'Feb 2025',
        certificateUrl: withBase('certificates/cisco-python-essentials-2.pdf'),
      },
      {
        title: 'Introduction to Data Science',
        issuer: 'Cisco Networking Academy',
        date: 'Feb 2025',
        certificateUrl: withBase('certificates/cisco-intro-data-science.pdf'),
      },
      {
        title: 'English for IT 1',
        issuer: 'Cisco Networking Academy & OpenEDG',
        date: 'Feb 2025',
        certificateUrl: withBase('certificates/cisco-english-for-it-1.pdf'),
      },
      {
        title: 'Programming for Everybody (Python)',
        issuer: 'University of Michigan · Coursera',
        date: 'Aug 2023',
      },
      {
        title: 'Freelancers Skills Workshop',
        issuer: 'PSEB · Tech Destination Pakistan',
        date: '2022',
        certificateUrl: withBase('certificates/pseb-freelancers-workshop-2022.pdf'),
      },
    ] as CertificationItem[],
    awards: [
      {
        title: 'OMLAS Champion',
        organization: 'One Million Leaders Asia Fellowship Programme',
        period: 'Nov – Dec 2025',
        certificateUrl: withBase('certificates/omlas-champion-2025.jpg'),
      },
      {
        title: 'Member (No. 504337)',
        organization: 'International Association of Engineers (IAENG) — AI & CS Societies',
        period: 'Since Jan 2025',
        certificateUrl: withBase('certificates/iaeng-membership-504337.pdf'),
      },
      {
        title: 'Microsoft Imagine Cup 2020',
        organization: 'National Participant — Team KIU, Pakistan',
        period: '2020',
        certificateUrl: withBase('certificates/microsoft-imagine-cup-2020.pdf'),
      },
      {
        title: 'Certificate of Appreciation — Summer Fiesta 2025',
        organization: 'Islamabad Model College for Girls F-7/4 — Web Development & AI Automation',
        period: 'Jul 2025',
        certificateUrl: withBase('certificates/imcg-summer-fiesta-2025.pdf'),
      },
      {
        title: 'Community Scout',
        organization: 'Ismaili Scouts, Karachi — Youth Leadership & Community Service',
        period: '2012 – 2018',
        certificateUrl: withBase('certificates/clifton-scouts-citation-2012.pdf'),
      },
    ] as AwardItem[],
  },

  researchInterests: {
    heading: 'Research Interests & Technical Exploration',
    mscTarget: 'Prospective MSc Applicant — Computer Science, Artificial Intelligence & Data Science',
    intro:
      'My research interests lie in Artificial Intelligence, Machine Learning, Deep Learning, and Generative AI, with a particular focus on Large Language Models, Retrieval-Augmented Generation, AI agents, and intelligent systems. I am particularly interested in exploring how emerging AI technologies can address real-world challenges through research, experimentation, and practical engineering.',
    researchQuestions: [
      {
        id: 'rq-vision',
        domain: 'Computer Vision & Accessibility',
        question:
          'How can lightweight landmark-based and real-time computer vision models achieve robust sign-language and gesture recognition under variable lighting and accessible edge hardware?',
      },
      {
        id: 'rq-rag',
        domain: 'Grounded LLMs & RAG',
        question:
          'How can retrieval strategies, context ranking, and systematic evaluation minimize hallucination and strengthen factual grounding in domain-specific LLM assistants?',
      },
      {
        id: 'rq-human-ai',
        domain: 'Human-Centered & Applied AI',
        question:
          'How can predictive ML models and agentic workflows be architected for reliability, interpretability, and practical impact in education and industrial sustainability?',
      },
    ],
    methodology: [
      {
        title: 'Empirical Model Evaluation',
        detail: 'Held-out validation splits and comparative benchmarking across classical ML and neural baselines.',
      },
      {
        title: 'Feature & Data Engineering',
        detail: 'Geometric landmark normalization, temporal smoothing, chunking strategies, and anomaly scoring.',
      },
      {
        title: 'Reproducible Systems',
        detail: 'Clean, open-source Python implementations with modular APIs, version control, and testable pipelines.',
      },
      {
        title: 'Mathematical Foundations',
        detail: 'Undergraduate grounding in Linear Algebra, Probability & Statistics, Calculus, and Discrete Structures.',
      },
    ],
    note: 'Presented as prospective graduate research interests and technical exploration for MS in Computer Science admissions and research supervision — not published academic papers.',
    items: [
      {
        id: 'ai',
        title: 'Artificial Intelligence (AI)',
        shortLabel: 'AI Systems',
        primary: true,
        icon: 'brain',
        topics: [
          'Artificial Intelligence and intelligent systems.',
          'AI applications for real-world problems.',
          'AI-driven automation and intelligent decision-making.',
          'Human-centered AI and responsible AI.',
        ],
      },
      {
        id: 'ml',
        title: 'Machine Learning (ML)',
        shortLabel: 'Machine Learning',
        primary: true,
        icon: 'ml',
        topics: [
          'Supervised and unsupervised learning.',
          'Predictive modeling and classification.',
          'Feature engineering and model optimization.',
          'Practical applications of machine learning.',
        ],
      },
      {
        id: 'dl',
        title: 'Deep Learning',
        shortLabel: 'Deep Learning',
        primary: true,
        icon: 'dl',
        topics: [
          'Artificial Neural Networks.',
          'Convolutional Neural Networks (CNNs).',
          'Deep learning architectures.',
          'Computer vision and image recognition.',
          'Representation learning.',
        ],
      },
      {
        id: 'genai',
        title: 'Generative AI',
        shortLabel: 'Generative AI',
        primary: true,
        icon: 'genai',
        topics: [
          'Generative AI applications and architectures.',
          'AI-powered content generation.',
          'Retrieval-Augmented Generation (RAG).',
          'AI agents and agentic workflows.',
          'LLM-powered applications.',
        ],
      },
      {
        id: 'llm',
        title: 'Large Language Models (LLMs)',
        shortLabel: 'LLMs & RAG',
        primary: true,
        icon: 'llm',
        topics: [
          'Large Language Model architectures and applications.',
          'Transformer architecture and attention mechanisms.',
          'Prompt engineering and context management.',
          'Fine-tuning and model adaptation.',
          'RAG pipelines and vector databases.',
          'LLM evaluation, optimization, and practical deployment.',
        ],
      },
      {
        id: 'cv',
        title: 'Computer Vision',
        shortLabel: 'Computer Vision',
        primary: false,
        icon: 'cv',
        topics: [
          'Image processing and recognition.',
          'Object detection and classification.',
          'Real-time computer vision applications.',
          'Vision-based intelligent systems.',
        ],
      },
      {
        id: 'engineering',
        title: 'AI Engineering & Research',
        shortLabel: 'AI Engineering',
        primary: false,
        icon: 'engineering',
        topics: [
          'Building and deploying AI-powered applications.',
          'Designing scalable AI systems.',
          'Model integration and API-based AI solutions.',
          'Exploring emerging AI research and technologies.',
          'Bridging theoretical AI concepts with practical engineering.',
        ],
      },
      {
        id: 'multimodal',
        title: 'Multimodal AI & HCI',
        shortLabel: 'Multimodal & HCI',
        primary: false,
        icon: 'multimodal',
        topics: [
          'Combining vision, language, and speech signals in unified workflows.',
          'Real-time gesture and sign-language recognition interfaces.',
          'Cross-modal reasoning and assistive interaction design.',
          'Designing intuitive, low-latency human-AI experiences.',
        ],
      },
      {
        id: 'impact',
        title: 'AI for Accessibility, Education & Sustainability',
        shortLabel: 'AI for Impact',
        primary: false,
        icon: 'impact',
        topics: [
          'Assistive AI technologies for inclusive communication and accessibility.',
          'Personalized STEM learning, educational tools, and AI literacy.',
          'Applied ML for sustainability analytics, forecasting, and anomaly detection.',
          'Ethical, transparent, and equitable deployment of AI for social impact.',
        ],
      },
    ] as ResearchInterestItem[],
  },

  community: {
    heading: 'Voluntary Service & Community Leadership',
    intro:
      'Alongside software engineering and artificial intelligence, voluntary service has shaped my sense of discipline, teamwork, and social responsibility — from early scouting in Karachi to community facilitation and mentoring underprivileged students today.',
    organization: 'Aga Khan Social Welfare Board',
    initiative: 'Udaan — Education Portfolio, Social Welfare Board · Rawalpindi',
    period: '2024 – Present',
    role: 'Volunteer Mentor',
    summary:
      'Through Udaan, we organize Sunday learning camps for underprivileged students who have limited access to quality educational resources. Our objective is to support their academic development, build confidence, strengthen essential skills, and introduce them to modern technology and emerging opportunities while supporting fellow volunteer mentors.',
    udaanPillars: [
      {
        id: 'academic',
        title: 'Academic Development',
        items: [
          'Helping students with their academic subjects and foundational mathematics.',
          'Supporting their understanding of difficult concepts with patient guidance.',
          'Encouraging independent learning and structured problem-solving.',
        ],
      },
      {
        id: 'stem',
        title: 'STEM & Technical Skills',
        items: [
          'Introducing students to STEM education and practical learning activities.',
          'Teaching foundational technology concepts and digital literacy skills.',
          'Introducing AI and emerging technologies where appropriate for learners.',
        ],
      },
      {
        id: 'soft-skills',
        title: 'Soft Skills & Personal Development',
        items: [
          'Building communication and presentation skills in a supportive setting.',
          'Encouraging teamwork, collaboration, and critical thinking.',
          'Fostering personal confidence and constructive self-expression.',
        ],
      },
      {
        id: 'thematic',
        title: 'Thematic Learning',
        items: [
          'Participating in thematic learning sessions across diverse real-world topics.',
          'Encouraging creativity, awareness, and practical understanding.',
          'Supporting interactive, activity-based group learning and volunteer mentors.',
        ],
      },
    ],
    volunteeringTimeline: [
      {
        id: 'rawalpindi-jk',
        organization: 'Jamatkhana Volunteer — Rawalpindi',
        role: 'Community Volunteer',
        location: 'Rawalpindi, Pakistan',
        period: '2023 – 2025',
        themeNote:
          'Demonstrated trust, responsibility, discipline, teamwork, and steady commitment to serving the community.',
        values: ['Trust', 'Responsibility', 'Discipline', 'Teamwork'],
        responsibilities: [
          'Supporting community security and safety arrangements.',
          'Helping facilitate community members during Jamatkhana gatherings.',
          'Assisting with organized entry, movement, and general arrangements.',
          'Supporting the volunteer team in maintaining a safe and welcoming environment.',
          'Contributing to the smooth functioning of regular community activities.',
        ],
      },
      {
        id: 'ismaili-scouts',
        organization: 'Ismaili Scouts — Clifton, Karachi',
        role: 'Ismaili Scout & Community Volunteer',
        location: 'Clifton, Karachi, Pakistan',
        period: '2012 – 2018',
        themeNote:
          'An early foundation in teamwork, discipline, leadership, responsibility, and hands-on community service.',
        values: ['Teamwork', 'Discipline', 'Leadership', 'Community Service'],
        responsibilities: [
          'Providing voluntary services inside the Jamatkhana and assisting community members during their visits.',
          'Managing vehicle parking and helping maintain organized parking arrangements.',
          'Providing water and refreshments to community members.',
          'Managing footwear arrangements, including collecting, organizing, and returning shoes.',
          'Supporting Jamatkhana operations to help ensure a smooth experience for attendees.',
          'Participating in Scout camps, training activities, and community development programs.',
        ],
        campsAndActivities: [
          'Attended the 5th AKYSBP Scouts & Guides Camporee in Hunza (September 2017).',
          'Attended the Snow National Hiking in 2016.',
          'Received the Clifton Scouts Group Citation (June 2012) and participated in multiple Scout training camps.',
        ],
      },
    ],
    communityCertificates: [
      {
        title: 'Youth Weekend Camp, 2023',
        issuer: 'Aga Khan Youth & Sports Board for Ishkoman Puniyal · Sherqilla',
        date: 'Oct 2023',
        certificateUrl: withBase('certificates/youth-weekend-camp-2023.pdf'),
      },
      {
        title: 'Quest Youth Camp (QYC)',
        issuer: 'ITREB — Gilgit · Shah Karim Hostel',
        date: 'Jul 2019',
        certificateUrl: withBase('certificates/itreb-quest-youth-camp-2019.pdf'),
      },
      {
        title: '5th AKYSBP Scouts & Guides Camporee',
        issuer: 'Aga Khan Youth & Sports Board for Pakistan · Hunza',
        date: 'Sep 2017',
        certificateUrl: withBase('certificates/akysbp-hunza-camporee-2017.pdf'),
      },
      {
        title: 'Clifton Scouts Group Citation',
        issuer: 'Shia Imami Ismaili Clifton Scouts Group · Karachi',
        date: 'Jun 2012',
        certificateUrl: withBase('certificates/clifton-scouts-citation-2012.pdf'),
      },
    ] as CertificationItem[],
    contributions: [
      'Supporting educational development for learners in the community.',
      'Mentoring underprivileged students toward stronger academic confidence.',
      'Providing mathematics and foundational academic support.',
      'Building practical technical and digital literacy skills.',
      'Raising awareness of STEM fields and emerging technologies.',
      'Supporting volunteer mentors and collaborative learning activities.',
    ],
  },

  services: [
    {
      id: 'ai-apps',
      title: 'AI Application Development',
      description:
        'Designing and engineering end-to-end software applications powered by machine learning, computer vision, and intelligent decision pipelines.',
      focusTags: ['Python', 'Computer Vision', 'Applied ML'],
      icon: 'brain',
    },
    {
      id: 'fullstack',
      title: 'Full-Stack Web Development',
      description:
        'Building responsive, maintainable web platforms with modern frontend frameworks, structured backend APIs, and relational databases.',
      focusTags: ['React / Next.js', 'FastAPI / Flask', 'PostgreSQL'],
      icon: 'layers',
    },
    {
      id: 'genai',
      title: 'Generative AI Solutions',
      description:
        'Developing practical Generative AI prototypes and assistants with thoughtful prompt engineering and grounded user experiences.',
      focusTags: ['Gemini API', 'Qwen / DashScope', 'Prompt Engineering'],
      icon: 'sparkles',
    },
    {
      id: 'llm-rag',
      title: 'LLM & RAG Applications',
      description:
        'Creating Retrieval-Augmented Generation workflows that connect Large Language Models to structured documents and domain knowledge.',
      focusTags: ['LLMs', 'Document Chunking', 'Grounded Q&A'],
      icon: 'database',
    },
    {
      id: 'api-dev',
      title: 'API Development & Integration',
      description:
        'Architecting clean REST APIs, integrating third-party AI and data services, and ensuring reliable frontend-to-backend communication.',
      focusTags: ['FastAPI', 'REST APIs', 'SQLModel'],
      icon: 'webhook',
    },
    {
      id: 'automation',
      title: 'Automation & Intelligent Workflows',
      description:
        'Streamlining repetitive operational and analytical processes through Python scripting, data pipelines, and AI-assisted tooling.',
      focusTags: ['Python', 'Data Pipelines', 'Analytics'],
      icon: 'workflow',
    },
    {
      id: 'stem-edu',
      title: 'STEM & Robotics Education',
      description:
        'Guiding students through project-based learning in robotics, Arduino fundamentals, coding literacy, and responsible AI concepts.',
      focusTags: ['Arduino', 'Robotics', 'Project-Based Learning'],
      icon: 'cpu',
    },
  ] as ServiceItem[],
};
