/*
  content.js
  ----------
  All visible text, links, labels and image paths live in this single file.
  Edit values here to update the site without touching layout components.
*/

// Basic site metadata
export const siteInfo = {
  pageTitle: 'Suyash Ghunake — AI Engineer',
  name: 'Suyash Ghunake',
  role: 'AI Engineer',
};

// Navigation links (centred in the top bar)
export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

// Right-side button and accessibility labels for the navbar
export const navContent = {
  ctaButton: {
    label: 'Get Started',
    href: '#contact',
  },
  navAriaLabel: 'Main navigation',
  openMenuAriaLabel: 'Open navigation menu',
  closeMenuAriaLabel: 'Close navigation menu',
};

// Home section content
export const homeContent = {
  headline: 'Software Engineer',
  name: 'Suyash Ghunake',
  subtitle: 'Smarter Systems',
  description: 'I build RAG, search and LLM applications with reliable backends.',
  ctaButton: {
    label: 'View Projects',
    href: '#projects',
  },
  portrait: {
    // Replace with your transparent-background black-and-white photo (PNG or WebP)
    src: '/images/suyash-portrait-cropped.png',
    alt: 'Black-and-white portrait of Suyash Ghunake',
  },
  // icon values correspond to the simple inline line icons in Home.jsx
  focusItems: [
    {
      id: 'rag',
      label: 'RAG & Retrieval',
      icon: 'search',
    },
    {
      id: 'llm',
      label: 'LLM Applications',
      icon: 'layers',
    },
    {
      id: 'fastapi',
      label: 'FastAPI Backends',
      icon: 'server',
    },
  ],
};

// About section content (editable here without touching About.jsx)
export const aboutContent = {
  id: 'about',
  title: 'About',
  backgroundImage: {
    src: '/images/backgroundtitles.png',
    alt: 'Minimal sage frosted glass layers background',
  },
  intro:
    'I am an AI engineer focused on practical retrieval, search and LLM systems built on clean, dependable FastAPI backends. I care about measurable accuracy, low latency and simple architecture teams can maintain.',
  numbers: [
    { value: '10+', label: 'AI Systems Shipped' },
    { value: '3+', label: 'Years Building Backends' },
    { value: '99.9%', label: 'Target API Reliability' },
  ],
  timeline: [
    {
      period: '2024 — Present',
      role: 'AI Engineer',
      detail: 'Designing RAG pipelines, hybrid search workflows and production LLM APIs.',
    },
    {
      period: '2022 — 2024',
      role: 'Backend & ML Developer',
      detail: 'Built data ingestion pipelines, evaluation harnesses and FastAPI services.',
    },
    {
      period: '2021 — 2022',
      role: 'Software Developer',
      detail: 'Shipped full-stack web features, REST APIs and clean database schemas.',
    },
  ],
  buttons: [
    { label: 'View Projects', href: '#projects', variant: 'solid' },
    { label: 'Get in Touch', href: '#contact', variant: 'outline' },
  ],
};

// Skills section content (editable here without touching Skills.jsx)
export const skillsContent = {
  id: 'skills',
  title: 'SKILLS',
  subtitle: 'What I use to build AI systems.',
  backgroundImage: {
    src: '/images/skills-bg.jpg',
    alt: 'Abstract sage and forest green flowing wave background',
  },
  cards: [
    {
      id: 'genai-rag',
      title: 'Generative AI & RAG',
      featured: true,
      items: [
        'RAG Systems',
        'LangChain',
        'OpenAI API',
        'Claude API',
        'Hugging Face',
        'Prompt Engineering',
        'ChromaDB',
        'Pinecone',
        'Interactive Chatbots',
      ],
    },
    {
      id: 'information-retrieval',
      title: 'Information Retrieval',
      items: [
        'BM25',
        'Dense Vector Search',
        'Hybrid Search',
        'Reciprocal Rank Fusion',
        'Cross-Encoder Reranking',
        'Sentence-Transformers',
      ],
    },
    {
      id: 'ml-nlp',
      title: 'Machine Learning & NLP',
      items: [
        'Scikit-learn',
        'Embeddings',
        'Cosine Similarity',
        'Text Classification',
        'NLP Pipelines',
      ],
    },
    {
      id: 'computer-vision',
      title: 'Computer Vision',
      items: [
        'PyTorch',
        'OpenCV',
        'CNN',
        'Transfer Learning',
        'ResNet',
        'EfficientNet',
      ],
    },
    {
      id: 'model-evaluation',
      title: 'Model Evaluation',
      items: [
        'nDCG',
        'MRR',
        'Recall@5',
        'Precision@10',
      ],
    },
    {
      id: 'backend-data',
      title: 'Backend & Data',
      items: [
        'Python',
        'FastAPI',
        'REST APIs',
        'ETL Pipelines',
        'MySQL',
        'Query Optimisation',
        'PHP (Laravel)',
      ],
    },
    {
      id: 'frontend-tools',
      title: 'Frontend & Tools',
      items: [
        'React.js',
        'Next.js',
        'JavaScript',
        'Git',
        'Docker (basic)',
        'AWS (basic)',
        'Postman',
      ],
    },
  ],
};

// Projects section content.
// Add or delete a block inside `items` and the list + numbering update automatically.
// Leave any field empty ('', or []) to hide that field or button automatically.
//
// Copy-paste example for a new project:
// {
//   title: 'Project Name',
//   description: 'Short one or two sentence summary of what it does.',
//   tags: ['Python', 'FastAPI', 'React'],
//   results: ['Metric 1', 'Metric 2'],
//   image: '/images/my-project.png',
//   github: 'https://github.com/username/repo',
//   demo: 'https://example.com',
// },
export const projectsContent = {
  id: 'projects',
  title: 'PROJECTS',
  resultsLabel: 'Key Results',
  githubButtonLabel: 'GitHub',
  demoButtonLabel: 'Live Demo',
  items: [
    {
      title: 'MatchSense AI',
      description:
        'Explainable candidate-job matching system combining hybrid retrieval and reranking, tested on 8,200 job postings.',
      tags: ['Python', 'Hybrid Search', 'Sentence-Transformers', 'FastAPI'],
      results: ['Recall@5 0.94', 'MRR 0.91', 'nDCG@10 0.88'],
      image: '',
      github: '',
      demo: '',
    },
    {
      title: 'Gym AI Chat Coach',
      description:
        'RAG-powered fitness chatbot with session memory for context-aware workout and nutrition guidance.',
      tags: ['RAG Systems', 'LangChain', 'ChromaDB', 'FastAPI'],
      results: [],
      image: '',
      github: '',
      demo: '',
    },
    {
      title: 'Emotion Detection AI',
      description:
        'Computer vision model trained to recognise 7 facial emotions from images and video frames.',
      tags: ['PyTorch', 'OpenCV', 'CNN', 'Transfer Learning'],
      results: ['7 facial emotions'],
      image: '',
      github: '',
      demo: '',
    },
    {
      title: 'Plant Disease Detection',
      description:
        'Image classification pipeline for identifying plant leaf conditions across 15+ disease categories.',
      tags: ['PyTorch', 'ResNet', 'EfficientNet', 'OpenCV'],
      results: ['15+ disease categories'],
      image: '',
      github: '',
      demo: '',
    },
    {
      title: 'AI Document Summarizer',
      description:
        'Summarises uploaded PDFs with configurable prompt templates for concise, structured takeaways.',
      tags: ['Python', 'OpenAI API', 'Prompt Engineering', 'NLP Pipelines'],
      results: [],
      image: '',
      github: '',
      demo: '',
    },
    {
      title: 'AI Career Match',
      description:
        'Recommends and ranks relevant career paths by semantic similarity between user profiles and role descriptions.',
      tags: ['Embeddings', 'Cosine Similarity', 'Scikit-learn', 'Python'],
      results: [],
      image: '',
      github: '',
      demo: '',
    },
  ],
};

// Experience section content (newest first).
// Add or delete a block inside `items` and the timeline updates automatically.
//
// Copy-paste example for a new entry:
// {
//   dates: 'Month Year – Month Year',
//   location: 'City',
//   role: 'Job Title',
//   company: 'Company Name',
//   points: [
//     'Short outcome-focused bullet point.',
//   ],
//   tags: ['Python', 'FastAPI'],
// },
export const experienceContent = {
  id: 'experience',
  title: 'EXPERIENCE',
  items: [
    {
      dates: 'Sep 2024 – Jul 2026',
      location: 'Kolhapur',
      role: 'Junior Software Developer',
      company: 'Seaquid Technology Pvt. Ltd.',
      points: [
        'Built 112 REST API endpoints for a multi-tenant analytics platform serving 5+ enterprise clients.',
        'Cut P95 API latency from 2.5s to 1.5s and average query time by 35%.',
        'Saved 25+ hours a week by automating ETL and CRM sync workflows.',
      ],
      tags: ['PHP', 'Laravel', 'Python', 'MySQL', 'REST APIs'],
    },
    {
      dates: 'Feb 2024 – Apr 2024',
      location: 'Pune',
      role: 'Software Developer Intern',
      company: 'Magna Seating',
      points: [
        'Built a Python/SQL ETL pipeline for daily quality data.',
        'Cut Excel report generation from 3+ hours to under 10 minutes.',
      ],
      tags: ['Python', 'SQL', 'VBA'],
    },
  ],
};

// Contact section content.
// Replace `formspreeId` with your real Formspree form ID (from https://formspree.io).
// Place your resume PDF in public/resume.pdf (or update `resumeUrl` below).
export const contactContent = {
  id: 'contact',
  title: "LET'S TALK",
  subtitle: 'Have a project or a role in mind? Send me a message.',
  emailLabel: 'Email',
  email: 'ghunakesuyash2002@gmail.com',
  copyButtonLabel: 'Copy',
  copiedButtonLabel: 'Copied',
  copyFailedLabel: 'Copy failed',
  linksLabel: 'Connect',
  links: [
    { label: 'LinkedIn', href: 'https://linkedin.com/in/suyash-ghunake' },
    { label: 'GitHub', href: 'https://github.com/suyashghunake' },
  ],
  resumeLabel: 'Download Resume',
  resumeUrl: '/resume.pdf',
  // Replace with your Formspree ID (for example: 'mwpeabcd')
  formspreeId: 'YOUR_FORMSPREE_ID',
  form: {
    nameLabel: 'Name',
    namePlaceholder: 'Your name',
    emailLabel: 'Email',
    emailPlaceholder: 'you@example.com',
    messageLabel: 'Message',
    messagePlaceholder: 'Tell me about your project or role...',
    submitButtonLabel: 'Send',
    sendingButtonLabel: 'Sending...',
    statusSending: 'Sending your message...',
    statusSent: 'Sent! Thank you — I will get back to you soon.',
    statusFailed: 'Failed to send message. Please try again or email me directly.',
    statusNotConfigured:
      'Failed to send: add your Formspree ID in src/content.js, or email me directly.',
    errors: {
      nameRequired: 'Please enter your name.',
      emailRequired: 'Please enter your email address.',
      emailInvalid: 'Please enter a valid email address.',
      messageRequired: 'Please enter a message.',
    },
  },
  footer: {
    copyright: '© 2026 Suyash Ghunake',
    backToTopLabel: 'Back to top',
    backToTopHref: '#home',
  },
};
