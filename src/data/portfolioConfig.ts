/**
 * Centralized Portfolio Configuration
 * Update contact links, resume file, certificates, projects, or education here
 * without modifying individual React components.
 */

export interface SkillItem {
  name: string;
  level?: string;
  detail: string;
  iconKey:
    | 'code'
    | 'terminal'
    | 'coffee'
    | 'globe'
    | 'palette'
    | 'braces'
    | 'brain'
    | 'cpu'
    | 'layers'
    | 'boxes'
    | 'barChart'
    | 'eye'
    | 'laptop'
    | 'gitBranch'
    | 'notebook'
    | 'sparkles';
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ProjectLink {
  label: string;
  url: string;
  type: 'live' | 'backend' | 'github';
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  shortTag: string;
  status: 'Ongoing Development' | 'Completed';
  summary: string;
  statusNote?: string;
  features: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  links: ProjectLink[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  /** Leave undefined if completion date is not verified. */
  completionDate?: string;
  /** Optional individual Google Drive link or external URL. Falls back to certificateFolderUrl. */
  url?: string;
  /** Optional local PDF/image placed inside public/certificates/ for in-modal viewing. */
  localFile?: string;
  /** Accent style for thumbnail card. */
  monogram: string;
  topics: string[];
}

export interface AchievementItem {
  id: string;
  event: string;
  institution: string;
  team: string;
  format: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  meta: string;
  current?: boolean;
}

export const portfolioConfig = {
  personal: {
    greeting: "HELLO, I'M KAVIN",
    fullName: 'Kavin M',
    brandMark: 'KAVIN',
    brandSub: 'AI & DS',
    mainHeading: 'AI & DATA SCIENCE STUDENT',
    secondaryHeading: 'Aspiring AI Engineer | Machine Learning Enthusiast | Developer',
    heroDescription:
      'Passionate about building intelligent solutions using Artificial Intelligence, Machine Learning and modern software technologies.',
    location: 'Vijayamangalam, Tiruppur, Tamil Nadu, India',
    shortLocation: 'Tiruppur, India',
    careerGoal: 'AI Engineer',
    availabilityLabel: 'Open to AI/ML Internships',
    portraitPath: '/images/profile.png',
    portraitAlt: 'Portrait photograph of Kavin M, AI & Data Science engineering student',
  },

  contact: {
    email: 'kavin7639745487@gmail.com',
    phoneDisplay: '7639745487',
    phoneHref: 'tel:+917639745487',
    mailtoHref: 'mailto:kavin7639745487@gmail.com',
    githubUrl: 'https://github.com/Kavin2915-kn',
    githubHandle: 'github.com/Kavin2915-kn',
    linkedinUrl: 'https://www.linkedin.com/in/kavin-kn/',
    linkedinHandle: 'linkedin.com/in/kavin-kn',
    /**
     * Optional: Add a real Formspree / EmailJS endpoint later to enable server-side form delivery.
     * While empty, the contact form honestly prepares a validated mailto draft without pretending to send.
     */
    formEndpoint: '',
  },

  resume: {
    /** Place the actual PDF at public/files/resume.pdf */
    localPdfPath: '/files/resume.pdf',
    downloadFilename: 'Kavin_M_AI_Data_Science_Resume.pdf',
    /**
     * External Google Drive link provided by user.
     * Note: Replace with a specific shareable file URL so recruiters can access it directly.
     */
    driveUrl: 'https://drive.google.com/drive/u/0/home',
    lastSourceLabel: 'PDF Resume — Kavin M',
    isAvailable: true,
  },

  about: {
    title: 'About Me',
    lead:
      'I am an Artificial Intelligence and Data Science engineering student at Sasurie College of Engineering, Vijayamangalam, Tiruppur. I am passionate about Artificial Intelligence, Machine Learning, Deep Learning and software development. I enjoy building practical projects and continuously improving my technical skills.',
    objective:
      'Currently in my second year, I am seeking an AI/ML internship or entry-level software opportunity where I can contribute to real-world systems, deepen my foundations in computer vision and deep learning, and grow alongside an experienced engineering team.',
    highlights: [
      {
        label: 'Academic Focus',
        value: 'B.Tech AI & Data Science',
        detail: 'Sasurie College of Engineering, Vijayamangalam, Tiruppur',
      },
      {
        label: 'Technical Interests',
        value: 'ML, Deep Learning & Vision',
        detail: 'Medical image analysis, practical AI pipelines & clean web UIs',
      },
      {
        label: 'Career Goal',
        value: 'AI Engineer',
        detail: 'Building reliable, measurable, real-world intelligent software',
      },
    ],
  },

  skillGroups: [
    {
      id: 'programming',
      index: '01',
      title: 'Programming',
      subtitle: 'Core languages & web fundamentals',
      items: [
        { name: 'Python', level: 'Beginner', detail: 'AI scripting & data workflows', iconKey: 'terminal' },
        { name: 'C', level: 'Beginner', detail: 'Structured programming basics', iconKey: 'code' },
        { name: 'Java', level: 'Beginner', detail: 'Object-oriented fundamentals', iconKey: 'coffee' },
        { name: 'HTML', detail: 'Semantic document structure', iconKey: 'globe' },
        { name: 'CSS', detail: 'Responsive styling & layout', iconKey: 'palette' },
        { name: 'JavaScript', detail: 'Interactive web functionality', iconKey: 'braces' },
      ],
    },
    {
      id: 'ai-tech',
      index: '02',
      title: 'AI & Technology',
      subtitle: 'Intelligence, modeling & computer vision',
      items: [
        { name: 'Artificial Intelligence', detail: 'Foundational concepts & applications', iconKey: 'brain' },
        { name: 'Machine Learning', detail: 'Core modeling fundamentals', iconKey: 'cpu' },
        { name: 'Deep Learning', detail: 'Neural network architectures', iconKey: 'layers' },
        { name: 'TensorFlow / Keras', detail: 'Model building & prototyping', iconKey: 'boxes' },
        { name: 'Data Science', detail: 'Data preparation & analysis', iconKey: 'barChart' },
        { name: 'Computer Vision', detail: 'Image validation & enhancement', iconKey: 'eye' },
      ],
    },
    {
      id: 'tools',
      index: '03',
      title: 'Tools & Workspace',
      subtitle: 'Development & collaboration environment',
      items: [
        { name: 'VS Code', detail: 'Primary code editor', iconKey: 'laptop' },
        { name: 'GitHub', detail: 'Version control & repositories', iconKey: 'gitBranch' },
        { name: 'Jupyter Notebook', detail: 'Interactive ML experimentation', iconKey: 'notebook' },
        { name: 'Antigravity', detail: 'AI-assisted engineering workflow', iconKey: 'sparkles' },
      ],
    },
  ] as SkillGroup[],

  projects: [
    {
      id: 'retinai',
      index: '01',
      name: 'RetinAI – AI-Powered Diabetic Retinopathy Detection',
      shortTag: 'Medical AI · Computer Vision',
      status: 'Ongoing Development',
      summary:
        'An AI-powered retinal image analysis project designed to validate retinal fundus images, process image quality, and detect Diabetic Retinopathy with five-level severity classification.',
      statusNote:
        'Actively in development: core architecture, frontend deployment, and backend service are being built and refined iteratively; features are under continuous validation.',
      features: [
        'Retinal fundus image validation workflow',
        'Image preprocessing and quality enhancement pipeline',
        'CLAHE contrast-limited adaptive histogram enhancement',
        'Diabetic Retinopathy detection model design',
        'Five-level severity classification target',
        'Deep learning-based analysis backend',
      ],
      technologies: ['Python', 'Deep Learning', 'TensorFlow', 'Keras'],
      image: '/images/retinai-cover.png',
      imageAlt: '3D optical glass lens visualizing abstract retinal vessel structures for RetinAI',
      links: [
        { label: 'Live Demo', url: 'https://retin-ai-ochre.vercel.app', type: 'live' },
        { label: 'Backend', url: 'https://retinai-backend-78qy.onrender.com', type: 'backend' },
        { label: 'GitHub', url: 'https://github.com/Kavin2915-kn', type: 'github' },
      ],
    },
    {
      id: 'calculator',
      index: '02',
      name: 'Calculator Web Application',
      shortTag: 'Frontend Web App',
      status: 'Completed',
      summary:
        'A simple and user-friendly calculator web application developed to perform basic arithmetic calculations with a clean, responsive interface.',
      features: [
        'Clean, distraction-free user interface',
        'Basic arithmetic calculation operations',
        'Responsive layout for desktop and mobile browsers',
        'Built with vanilla web standards for fast loading',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript'],
      image: '/images/calculator-cover.png',
      imageAlt: 'Minimalist white and red 3D calculator render representing the Calculator Web Application',
      links: [
        {
          label: 'Live Demo',
          url: 'https://kavin7639745487-byte.github.io/kavin-calculator/',
          type: 'live',
        },
        { label: 'GitHub Repository', url: 'https://github.com/Kavin2915-kn', type: 'github' },
      ],
    },
    {
      id: 'authflow',
      index: '03',
      name: 'Login Page – Full-Stack Authentication System',
      shortTag: 'Full-Stack Security · Authentication',
      status: 'Completed',
      summary:
        'A secure full-stack authentication platform featuring JWT-based login, Argon2 password hashing, protected dashboards, and email-based password recovery.',
      features: [
        'User registration and login',
        'Secure password hashing using Argon2',
        'JWT-based authentication',
        'Protected user dashboard',
        'Forgot and reset password via email',
        'Password reset token expiration',
        'Single-use password reset token validation',
        'PostgreSQL database integration',
        'Production CORS configuration',
        'Responsive user interface',
      ],
      technologies: [
        'React.js',
        'Vite',
        'Tailwind CSS',
        'Python',
        'FastAPI',
        'Neon PostgreSQL',
        'SQLAlchemy (Async)',
        'JWT',
        'Argon2',
        'SMTP (Gmail)',
        'Vercel',
        'Render',
      ],
      image: '/images/authflow-cover.png',
      imageAlt: 'Minimalist frosted-glass and crimson 3D security shield render representing Login Page – Full-Stack Authentication System',
      links: [
        {
          label: 'Live Demo',
          url: 'https://login-page-rose-nu.vercel.app/',
          type: 'live',
        },
        {
          label: 'GitHub Repository',
          url: 'https://github.com/Kavin2915-kn/login-page',
          type: 'github',
        },
      ],
    },
  ] as ProjectItem[],

  certificatesFolderUrl:
    'https://drive.google.com/drive/u/0/folders/119-sr_Na9-pEFhX9ht9lfX6wm4MxfTWi',

  certifications: [
    {
      id: 'google-ai',
      title: 'AI Fundamentals, AI for Research & Insights, AI for Brainstorming & Planning',
      issuer: 'Google',
      category: 'Artificial Intelligence',
      monogram: 'G',
      topics: ['AI Fundamentals', 'AI for Research & Insights', 'AI for Brainstorming & Planning'],
      // Add individual Drive link or localFile (e.g. '/certificates/google-ai.pdf') when uploaded
    },
    {
      id: 'microsoft-cv',
      title: 'Build a Computer Vision App with Azure Cognitive Services',
      issuer: 'Microsoft',
      category: 'Computer Vision & Cloud',
      monogram: 'M',
      topics: ['Computer Vision', 'Azure Cognitive Services'],
    },
    {
      id: 'ibm-se',
      title: 'Introduction to Software Engineering',
      issuer: 'IBM',
      category: 'Software Engineering',
      monogram: 'IBM',
      topics: ['Software Engineering Foundations', 'Development Lifecycle'],
    },
  ] as CertificateItem[],

  achievements: [
    {
      id: 'erode-hackathon',
      event: '24-Hour Hackathon Participant',
      institution: 'Erode Sengunthar College',
      team: 'Team THE CODEX',
      format: '24-Hour Hackathon',
    },
    {
      id: 'rathinam-hackathon',
      event: '24-Hour Hackathon Participant',
      institution: 'Rathinam College, Coimbatore',
      team: 'Team THE CODEX',
      format: '24-Hour Hackathon',
    },
    {
      id: 'nehru-hackathon',
      event: '24-Hour Hackathon Participant',
      institution: 'Nehru Institute of Information Technology and Management',
      team: 'Team THE CODEX',
      format: '24-Hour Hackathon',
    },
  ] as AchievementItem[],

  education: [
    {
      id: 'college',
      degree: 'B.Tech, Artificial Intelligence and Data Science',
      institution: 'Sasurie College of Engineering',
      location: 'Vijayamangalam, Tiruppur, Tamil Nadu',
      period: 'Expected 2029',
      meta: 'Currently in 2nd Year',
      current: true,
    },
    {
      id: 'hsc',
      degree: 'Higher Secondary Certificate (Class XII)',
      institution: 'Government Higher Secondary School',
      location: 'Perumanallur, Tiruppur',
      period: '2025',
      meta: 'Marks: 80.3%',
    },
    {
      id: 'sslc',
      degree: 'Secondary School Leaving Certificate (Class X)',
      institution: 'Government High School',
      location: 'Guruvayurappan Nagar, Tiruppur',
      period: '2023',
      meta: 'Marks: 71%',
    },
  ] as EducationItem[],

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],
};
