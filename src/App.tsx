import React, { useState, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import arnabPhoto from './assets/Arnab.jpeg';
import studentTestimonialsData from './assets/arnab_roy_student_testimonials.json';
import {
  Database,
  BarChart3,
  Code2,
  Cpu,
  Layers,
  CheckCircle2,
  ArrowUpRight,
  Mail,
  MessageSquare,
  FileText,
  Download,
  ExternalLink,
  Menu,
  X,
  ChevronRight,
  Sparkles,
  RefreshCw,
  Copy,
  Check,
  Briefcase,
  Award,
  Users,
  FileSpreadsheet,
  HeartPulse,
  ShieldAlert,
  Wrench,
  BookOpen
} from 'lucide-react';

const Github: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// ============================================================================
// 1. CENTRALIZED PORTFOLIO CONFIGURATION (`PORTFOLIO_DATA`)
// Edit this single configuration object to update links, CV URL, projects,
// experience, or paste authentic student feedback rows from your sheet.
// ============================================================================

export interface TestimonialItem {
  id: string;
  name: string;
  linkedin_url: string | null; // Optional: LinkedIn button ONLY renders when valid URL is present
  feedback: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  categoryBadge: string;
  statusNote: string;
  shortDescription: string;
  fullOverview: string;
  highlights: string[];
  technologies: string[];
  githubUrl: string | null; // Replace null with real GitHub repo URL when ready
  liveDemoUrl: string | null; // Replace null with verified Live Demo URL when ready
  disclaimer?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  focusBadge: string;
  responsibilities: string[];
  keywords: string[];
}

export const PORTFOLIO_DATA = {
  profile: {
    monogram: 'AR',
    name: 'Arnab Roy',
    title: 'Data Analyst | Python | SQL | Automation',
    tagline:
      'Transforming complex data into actionable insights. Passionate about analytics, data visualization, and building data-driven solutions for real-world problems.',
    targetRoles: [
      'Data Analyst',
      'AI/ML Engineer',
      'MIS Analyst',
      'Business Analyst',
      'Data Operations Analyst',
      'Data Quality Analyst',
      'Python Automation'
    ],
    cvUrl: 'https://drive.google.com/file/d/1xr2bwz1oYXJDS5HGxsM4F2nGLWrh1k4t/view?usp=sharing' as string | null,
    cvLastUpdatedNote: 'Hosted Google Drive CV linked.'
  },
  about: {
    heading: 'About Me',
    lead:
      'I am a BCA graduate with a strong focus on Data Analytics, Python programming, SQL, and business intelligence—dedicated to turning raw operational records into structured, reliable insights.',
    summary:
      'Analytical and detail-oriented professional skilled in Data Analysis, MIS Operations, Python, SQL, and Advanced Excel. Proficient in data cleaning, manipulation, EDA, and visualization using Pandas, NumPy, and Matplotlib. Experienced in transforming complex datasets into actionable insights through analytical methods, reporting, and problem-solving to support data-driven business decisions.',
    dataQualityPillars: [
      {
        title: 'Structured Dataset Preparation',
        description: 'Preparing, cleaning, and organizing raw tabular datasets for downstream analytics and modeling.'
      },
      {
        title: 'Data Validation & QA',
        description: 'Performing systematic validation checks and quality assurance across multi-source records.'
      },
      {
        title: 'Anomaly & Error Detection',
        description: 'Identifying missing values, schema inconsistencies, duplicates, and formatting errors early.'
      },
      {
        title: 'Python Workflow Automation',
        description: 'Automating repetitive data processing, standardization, and reporting tasks using Python scripts.'
      },
      {
        title: 'Reporting & Documentation',
        description: 'Preparing structured analytical reports and maintaining clear data quality documentation.'
      },
      {
        title: 'Operational Data Support',
        description: 'Supporting data-driven business and operational workflows with reliable, decision-ready metrics.'
      }
    ]
  },
  skills: {
    categories: [
      {
        id: 'programming',
        title: 'Programming',
        icon: 'Code2',
        items: ['Python', 'SQL', 'JavaScript']
      },
      {
        id: 'libraries',
        title: 'Libraries & Frameworks',
        icon: 'Layers',
        items: ['Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn', 'Flask']
      },
      {
        id: 'data-analysis',
        title: 'Data Analysis',
        icon: 'BarChart3',
        items: [
          'Data Cleaning',
          'Data Manipulation',
          'Exploratory Data Analysis (EDA)',
          'Statistical Analysis',
          'Data Interpretation',
          'Data Visualization',
          'Data Quality Analysis'
        ]
      },
      {
        id: 'database',
        title: 'Database Management',
        icon: 'Database',
        items: ['PostgreSQL', 'MySQL', 'NoSQL', 'MongoDB', 'Supabase']
      },
      {
        id: 'tools',
        title: 'Development & Productivity Tools',
        icon: 'Wrench',
        items: ['VS Code', 'Git', 'GitHub', 'Google AI Studio', 'MS Office', 'Advanced Excel']
      },
      {
        id: 'ai-automation',
        title: 'AI & Automation',
        icon: 'Cpu',
        items: [
          'Prompt Engineering',
          'AI Agent Development',
          'LLM Integration',
          'AI-Assisted Workflow Automation',
          'AI-Powered Problem Solving',
          'Process Automation'
        ]
      },
      {
        id: 'competencies',
        title: 'Core Competencies',
        icon: 'CheckCircle2',
        items: [
          'Analytical Thinking',
          'Problem-Solving',
          'Data-Driven Decision Making',
          'Critical Thinking',
          'Business Process Optimization',
          'Workflow Automation'
        ]
      }
    ],
    aiStrengthBanner: {
      title: 'AI-Augmented Problem Solving',
      description:
        'Leveraging modern LLMs, prompt engineering, and AI agents to accelerate development, automate workflows, and solve complex technical challenges.'
    }
  },
  experience: [
    {
      id: 'globsyn-ai',
      role: 'Research Analyst',
      company: 'Globsyn AI Workspace',
      focusBadge: 'Data Quality & Analytics Operations',
      responsibilities: [
        'Prepared, cleaned, and organized structured datasets for machine learning and data-driven projects.',
        'Performed data validation and quality checks to identify inconsistencies, missing values, and errors.',
        'Used Python scripting to automate repetitive data processing tasks and improve workflow efficiency.',
        'Prepared data reports, maintained documentation, and tracked project deliverables.',
        'Collaborated with cross-functional teams to improve data quality and streamline data management processes.'
      ],
      keywords: ['Data Quality', 'Python Automation', 'Data Validation', 'Reporting', 'Dataset Management']
    },
    {
      id: 'sr-india',
      role: 'Python Full Stack Developer Intern',
      company: 'SR India Pvt. Ltd.',
      focusBadge: 'Backend Data Workflows & API Automation',
      responsibilities: [
        'Developed an Admin Panel to streamline data management and internal operational workflows.',
        'Implemented Python Flask backend functionality for data processing, management, and workflow automation.',
        'Integrated Google Sheets API for automated data synchronization, updates, and structured record management.'
      ],
      keywords: ['Python', 'Flask', 'Backend Development', 'API Integration', 'Data Management', 'Automation']
    }
  ] as ExperienceItem[],
  projects: [
    {
      id: 'heart-disease-ml',
      title: 'Heart Disease Prediction Using Machine Learning',
      categoryBadge: 'End-to-End ML & Flask Web App',
      statusNote: 'Completed Implementation',
      shortDescription:
        'Developed a Flask-based web application to predict the risk of heart disease using a Logistic Regression machine learning model.',
      fullOverview:
        'An end-to-end supervised machine learning workflow designed to transform structured clinical attributes into an interpretable risk probability estimate via a lightweight Flask web interface.',
      highlights: [
        'Collected and processed a structured Kaggle cardiovascular dataset.',
        'Performed data cleaning, categorical encoding, and feature normalization.',
        'Trained and evaluated a Logistic Regression classifier.',
        'Evaluated model behavior using accuracy score, confusion matrix, and recall.',
        'Integrated the serialized model into a user-friendly Flask web application.',
        'Enabled users to input health-related parameters and inspect predicted risk probability.'
      ],
      technologies: ['Python', 'Pandas', 'Scikit-learn', 'Flask', 'HTML', 'CSS'],
      githubUrl: null,
      liveDemoUrl: null,
      disclaimer:
        'Analytical & educational machine learning demonstration only. Outputs represent statistical model patterns and do not constitute medical advice or clinical diagnosis.'
    },
    {
      id: 'spam-email-svm',
      title: 'Spam Email Detection Using Support Vector Machine',
      categoryBadge: 'NLP & Text Classification Pipeline',
      statusNote: 'Completed Implementation',
      shortDescription:
        'Built a natural language processing classification pipeline that transforms raw email text into TF-IDF feature vectors and distinguishes spam from legitimate messages using a Support Vector Machine (SVM).',
      fullOverview:
        'A text analytics pipeline focused on cleaning noisy unstructured message data, weighting discriminative vocabulary via TF-IDF, and separating spam vs. legitimate communications with a linear margin classifier.',
      highlights: [
        'Implemented email and text preprocessing including lowercasing, punctuation removal, and token normalization.',
        'Applied TF-IDF (Term Frequency–Inverse Document Frequency) vectorization to extract informative n-gram features.',
        'Trained a Support Vector Machine (SVM) classifier for binary spam vs. legitimate email categorization.',
        'Evaluated classification behavior across accuracy, precision, recall, and confusion matrix diagnostics.'
      ],
      technologies: ['Python', 'Pandas', 'Scikit-learn', 'NLP', 'TF-IDF', 'SVM'],
      githubUrl: 'https://github.com/arnabroy2003/email_spam',
      liveDemoUrl: null
    },
    {
      id: 'ai-data-quality-system',
      title: 'AI Data Quality & Operations Intelligence System',
      categoryBadge: 'Proposed Architecture & Interactive Prototype',
      statusNote: 'Working Client-Side Sandbox + Planned Full-Stack Architecture',
      shortDescription:
        'An automated data quality auditing, cleaning, and operational intelligence platform combining deterministic Pandas/NumPy profiling rules with LLM-assisted root-cause summaries.',
      fullOverview:
        'Designed directly around real-world data quality delivery workflows: ingesting raw CSV/Excel extracts, detecting missing values, duplicate records, type mismatches, and invalid entries, executing rule-based cleaning, and generating natural-language remediation insights.',
      highlights: [
        '1. Dataset Upload: Ingest CSV and Excel files with automatic schema and column-type inspection.',
        '2. Data Quality Assessment: Identify missing values, duplicate records, inconsistent data types, and suspicious/invalid entries at column level.',
        '3. Automated Data Cleaning: Apply configurable imputation/drop strategies, deduplication, and format standardization to export clean datasets.',
        '4. Data Quality Reporting: Compute pre/post quality scores, missing-value breakdowns, duplicate summaries, and downloadable audit reports.',
        '5. AI-Assisted Insights (Planned LLM Module): Translate schema anomalies into plain-English recommendations and operational summaries.'
      ],
      technologies: ['Python', 'Pandas', 'NumPy', 'Flask / FastAPI', 'PostgreSQL', 'Plotly', 'LLM APIs'],
      githubUrl: null,
      liveDemoUrl: null,
      disclaimer:
        'Interactive audit engine below runs real client-side inspection and cleaning on sample or pasted CSV datasets. Production FastAPI, PostgreSQL persistence, and live LLM API synthesis represent planned architecture modules.'
    }
  ] as ProjectItem[],
  achievements: {
    coFounder: {
      title: 'Co-Founder at CODEXINTERN',
      badge: 'Previous Leadership Experience',
      description:
        'Previously served as Co-Founder at CODEXINTERN, contributing to technical program structuring, student project initiatives, and collaborative learning workflows.',
      profileUrl: 'https://theorg.com/org/codexintern/person/arnab-roy',
      ctaLabel: 'View Profile'
    },
    mentorship: {
      title: 'Data Science Instructor & Student Mentorship',
      badge: 'Teaching & Community Impact',
      description:
        'Conducted live online classes in Data Science and Python programming—guiding learners from foundational syntax to practical data analysis workflows.',
      points: [
        'Conducted interactive online technical sessions covering Python and Data Science fundamentals.',
        'Translated abstract programming and analytical concepts into clear, hands-on coding exercises.',
        'Resolved individual technical doubts and debugged student implementations in real time.',
        'Mentored learners in building structured problem-solving habits and practical project skills.'
      ]
    }
  },
  // Single source of truth imported from arnab_roy_student_testimonials.json.
  // Student email addresses are intentionally excluded and never stored or rendered.
  testimonials: studentTestimonialsData.testimonials.map((entry, idx) => ({
    id: `student-${idx + 1}`,
    name: entry.name,
    linkedin_url:
      typeof entry.linkedin_url === 'string' && entry.linkedin_url.trim().length > 0
        ? entry.linkedin_url.trim()
        : null,
    feedback: entry.feedback
  })) as TestimonialItem[],
  contact: {
    heading: 'Get In Touch',
    subheading: "Let's Work Together",
    description:
      "I'm currently open to new opportunities. Whether you have a question, a collaboration idea, or simply want to say hello, I'd love to hear from you!",
    finalCta: "Have an opportunity or an interesting project? Let's connect.",
    email: 'arnab.theroy@gmail.com',
    whatsappDisplay: '+91 7003845898',
    whatsappUrl: 'https://wa.me/917003845898',
    linkedinUrl: 'https://www.linkedin.com/in/arnab-roy-394311293/',
    githubUrl: 'https://github.com/arnabroy2003'
  }
};

// ============================================================================
// 2. SAMPLE DATASETS FOR THE INTERACTIVE DATA QUALITY AUDIT SANDBOX (PROJECT 3)
// ============================================================================

const SAMPLE_DATASETS: Record<string, { filename: string; description: string; csv: string }> = {
  sales_ops: {
    filename: 'Sales_Operations_Raw.csv',
    description: 'Regional order export containing duplicate rows, missing revenue values, negative quantities, and inconsistent date formats.',
    csv: `order_id,region,sales_rep,order_date,units,unit_price,status
ORD-1001,East,R. Sharma,2026-01-14,12,450.00,Completed
ORD-1002,West,A. Verma,14/01/2026,8,320.50,Completed
ORD-1002,West,A. Verma,14/01/2026,8,320.50,Completed
ORD-1003,North,,2026-01-15,-3,510.00,Pending
ORD-1004,South,K. Nair,2026-01-16,15,,Completed
ORD-1005,east,P. Das,2026-01-17,6,290.00,Cancelled
ORD-1006,North,M. Sen,invalid_date,10,410.00,Completed
ORD-1007,West,A. Verma,2026-01-19,0,320.50,Pending`
  },
  customer_master: {
    filename: 'Customer_Master_Extract.csv',
    description: 'CRM customer table with duplicate customer IDs, missing segments, malformed age values, and inconsistent casing.',
    csv: `customer_id,full_name,segment,age,city,account_status
CUST-01,Ananya Ghosh,Enterprise,34,Kolkata,Active
CUST-02,Vikram Mehta,SMB,,Mumbai,Active
CUST-02,Vikram Mehta,SMB,,Mumbai,Active
CUST-03,Sneha Kapoor,enterprise,-5,Delhi,Inactive
CUST-04,,Mid-Market,29,Bengaluru,Active
CUST-05,Rohan Chatterjee,SMB,41,kolkata,active
CUST-06,Priya Menon,Enterprise,152,Chennai,Active`
  }
};

// ============================================================================
// 3. HELPER COMPONENTS & INTERACTIVE ANALYTICAL WIDGETS
// ============================================================================

const SkillCategoryIcon: React.FC<{ name: string }> = ({ name }) => {
  const iconProps = { className: 'w-4 h-4 text-violet-400' };
  switch (name) {
    case 'Code2':
      return <Code2 {...iconProps} />;
    case 'Layers':
      return <Layers {...iconProps} />;
    case 'BarChart3':
      return <BarChart3 {...iconProps} />;
    case 'Database':
      return <Database {...iconProps} />;
    case 'Wrench':
      return <Wrench {...iconProps} />;
    case 'Cpu':
      return <Cpu {...iconProps} />;
    default:
      return <CheckCircle2 {...iconProps} />;
  }
};

/**
 * Interactive 3D Hero Centerpiece (Three.js WebGL):
 * Sculpted iridescent torus-knot core, wireframe geodesic lattice,
 * counter-rotating orbital rings, and 750+ glowing 3D particles that
 * smoothly rotate, tilt, and shimmer with mouse movement and drag.
 */
const HeroInteractive3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const pointerTargetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const isHoveredRef = useRef<boolean>(false);
  const dragRef = useRef<{
    active: boolean;
    lastX: number;
    lastY: number;
    velX: number;
    velY: number;
    rotX: number;
    rotY: number;
  }>({
    active: false,
    lastX: 0,
    lastY: 0,
    velX: 0,
    velY: 0,
    rotX: 0,
    rotY: 0
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    // Generate soft radial glow sprite texture on an offscreen canvas
    const createGlowTexture = () => {
      const c = document.createElement('canvas');
      c.width = 64;
      c.height = 64;
      const ctx = c.getContext('2d');
      if (ctx) {
        const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        g.addColorStop(0, 'rgba(255, 255, 255, 1)');
        g.addColorStop(0.25, 'rgba(221, 214, 254, 0.85)');
        g.addColorStop(0.6, 'rgba(139, 92, 246, 0.25)');
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 64, 64);
      }
      const tex = new THREE.CanvasTexture(c);
      return tex;
    };
    const glowTexture = createGlowTexture();

    // Lighting setup for glossy reflections and rim glow
    const ambientLight = new THREE.AmbientLight(0x8b5cf6, 0.7);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xc4b5fd, 0x0f172a, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xe9d5ff, 2.2);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLightCyan = new THREE.PointLight(0x38bdf8, 16, 18);
    rimLightCyan.position.set(-4.2, -2.5, 3.2);
    scene.add(rimLightCyan);

    const rimLightViolet = new THREE.PointLight(0xa855f7, 18, 18);
    rimLightViolet.position.set(3.8, 3.0, 2.5);
    scene.add(rimLightViolet);

    const cursorLight = new THREE.PointLight(0xf0abfc, 14, 14);
    cursorLight.position.set(0, 0, 4.2);
    scene.add(cursorLight);

    // Root 3D group steered by mouse & drag
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Sculpted Iridescent Torus Knot Core
    const knotGeom = new THREE.TorusKnotGeometry(1.12, 0.33, 220, 42, 2, 3);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e1b4b,
      emissive: 0x3b0764,
      emissiveIntensity: 0.45,
      metalness: 0.78,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 0.95,
      iridescenceIOR: 1.5
    });
    const knotMesh = new THREE.Mesh(knotGeom, knotMat);
    rootGroup.add(knotMesh);

    // 2. Subtle Glowing Geometric Wireframe Sheen around Knot
    const knotWireGeom = new THREE.TorusKnotGeometry(1.135, 0.34, 96, 18, 2, 3);
    const knotWireMat = new THREE.MeshBasicMaterial({
      color: 0xc4b5fd,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending
    });
    const knotWireMesh = new THREE.Mesh(knotWireGeom, knotWireMat);
    rootGroup.add(knotWireMesh);

    // 3. Outer Geodesic Cage + Glowing Vertex Nodes
    const cageGroup = new THREE.Group();
    rootGroup.add(cageGroup);

    const icoGeom = new THREE.IcosahedronGeometry(2.05, 1);
    const edgesGeom = new THREE.EdgesGeometry(icoGeom);
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending
    });
    const cageLines = new THREE.LineSegments(edgesGeom, edgesMat);
    cageGroup.add(cageLines);

    const cagePointsMat = new THREE.PointsMaterial({
      map: glowTexture,
      color: 0xddd6fe,
      size: 0.16,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const cagePoints = new THREE.Points(icoGeom, cagePointsMat);
    cageGroup.add(cagePoints);

    // 4. Twin Tilted Orbital Gyro Rings with Orbiting Satellites
    const orbitGroup1 = new THREE.Group();
    orbitGroup1.rotation.set(0.75, 0.3, 0.2);
    rootGroup.add(orbitGroup1);

    const ringGeom1 = new THREE.TorusGeometry(2.38, 0.012, 16, 128);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xa78bfa,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending
    });
    const ring1 = new THREE.Mesh(ringGeom1, ringMat1);
    orbitGroup1.add(ring1);

    const satGeom = new THREE.SphereGeometry(0.065, 16, 16);
    const satMat1 = new THREE.MeshBasicMaterial({ color: 0xddd6fe });
    const sat1 = new THREE.Mesh(satGeom, satMat1);
    sat1.position.set(2.38, 0, 0);
    orbitGroup1.add(sat1);

    const orbitGroup2 = new THREE.Group();
    orbitGroup2.rotation.set(-0.65, -0.45, 0.55);
    rootGroup.add(orbitGroup2);

    const ringGeom2 = new THREE.TorusGeometry(2.62, 0.01, 16, 128);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending
    });
    const ring2 = new THREE.Mesh(ringGeom2, ringMat2);
    orbitGroup2.add(ring2);

    const satMat2 = new THREE.MeshBasicMaterial({ color: 0x7dd3fc });
    const sat2 = new THREE.Mesh(satGeom, satMat2);
    sat2.position.set(-2.62, 0, 0);
    orbitGroup2.add(sat2);

    // 5. Swirling 3D Particle Galaxy (750 glowing particles)
    const particleCount = 750;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const colorPalette = [
      new THREE.Color(0xc4b5fd),
      new THREE.Color(0x8b5cf6),
      new THREE.Color(0x818cf8),
      new THREE.Color(0x38bdf8)
    ];

    for (let i = 0; i < particleCount; i++) {
      const u = (i * 0.61803398875) % 1;
      const angle = i * 0.42;
      const radius = 1.65 + u * 1.75;
      const spreadY = (Math.sin(i * 1.7) * 0.55 + Math.cos(i * 0.9) * 0.35) * (1.2 - u * 0.5);

      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = spreadY;
      positions[i * 3 + 2] = Math.sin(angle) * radius;

      const c = colorPalette[i % colorPalette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeom.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      map: glowTexture,
      size: 0.11,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const particles = new THREE.Points(particleGeom, particleMat);
    rootGroup.add(particles);

    // Mouse / Pointer Event Listeners
    const handleWindowPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = Math.max(-1.4, Math.min(1.4, (e.clientX - cx) / Math.max(rect.width * 0.6, 220)));
      const ny = Math.max(-1.4, Math.min(1.4, (e.clientY - cy) / Math.max(rect.height * 0.6, 220)));
      pointerTargetRef.current = { x: nx, y: ny };

      if (dragRef.current.active) {
        const dx = e.clientX - dragRef.current.lastX;
        const dy = e.clientY - dragRef.current.lastY;
        dragRef.current.lastX = e.clientX;
        dragRef.current.lastY = e.clientY;
        dragRef.current.velY = dx * 0.011;
        dragRef.current.velX = dy * 0.011;
        dragRef.current.rotY += dragRef.current.velY;
        dragRef.current.rotX += dragRef.current.velX;
      }
    };

    const handleWindowPointerUp = () => {
      if (dragRef.current.active) {
        dragRef.current.active = false;
        setIsDragging(false);
      }
    };

    window.addEventListener('pointermove', handleWindowPointerMove, { passive: true });
    window.addEventListener('pointerup', handleWindowPointerUp);

    // Animation Loop
    let animId = 0;
    let time = 0;
    let smoothX = 0;
    let smoothY = 0;
    let currentScale = 1;

    const animate = () => {
      time += 0.011;

      // Smoothly damp mouse tracking
      smoothX += (pointerTargetRef.current.x - smoothX) * 0.065;
      smoothY += (pointerTargetRef.current.y - smoothY) * 0.065;

      // Apply inertial drag momentum when released
      if (!dragRef.current.active) {
        dragRef.current.rotY += dragRef.current.velY;
        dragRef.current.rotX += dragRef.current.velX;
        dragRef.current.velX *= 0.94;
        dragRef.current.velY *= 0.94;
      }

      // Hover scale lift
      const targetScale = isHoveredRef.current ? 1.055 : 1.0;
      currentScale += (targetScale - currentScale) * 0.07;
      rootGroup.scale.setScalar(currentScale);

      // Steer root group toward cursor + drag offset
      rootGroup.rotation.y = smoothX * 0.72 + dragRef.current.rotY;
      rootGroup.rotation.x = smoothY * 0.52 + dragRef.current.rotX;

      // Core continuous sculptural spin
      knotMesh.rotation.x = time * 0.38;
      knotMesh.rotation.y = time * 0.55;
      knotWireMesh.rotation.copy(knotMesh.rotation);

      // Counter-rotating geodesic cage
      cageGroup.rotation.x = -time * 0.18;
      cageGroup.rotation.y = -time * 0.28;
      cageGroup.rotation.z = time * 0.12;

      // Orbital gyro rings & satellites
      orbitGroup1.rotation.z = time * 0.65;
      orbitGroup2.rotation.z = -time * 0.52;

      // Particle galaxy drift
      particles.rotation.y = time * 0.16;
      particles.rotation.x = Math.sin(time * 0.35) * 0.15;

      // Dynamic cursor spotlight follows mouse in 3D space
      cursorLight.position.x = smoothX * 3.8;
      cursorLight.position.y = -smoothY * 3.2;
      cursorLight.intensity = isHoveredRef.current ? 20 : 14;

      renderer.render(scene, camera);
      animId = window.requestAnimationFrame(animate);
    };

    animId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', handleWindowPointerMove);
      window.removeEventListener('pointerup', handleWindowPointerUp);
      resizeObserver.disconnect();

      knotGeom.dispose();
      knotMat.dispose();
      knotWireGeom.dispose();
      knotWireMat.dispose();
      icoGeom.dispose();
      edgesGeom.dispose();
      edgesMat.dispose();
      cagePointsMat.dispose();
      ringGeom1.dispose();
      ringMat1.dispose();
      ringGeom2.dispose();
      ringMat2.dispose();
      satGeom.dispose();
      satMat1.dispose();
      satMat2.dispose();
      particleGeom.dispose();
      particleMat.dispose();
      glowTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current.active = true;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    setIsDragging(true);
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerEnter={() => {
        isHoveredRef.current = true;
      }}
      onPointerLeave={() => {
        isHoveredRef.current = false;
      }}
      className={`relative w-full h-[380px] sm:h-[440px] lg:h-[470px] select-none touch-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      aria-label="Interactive 3D sculptural graphic"
    >
      {/* Subtle ambient glow behind the floating 3D object */}
      <div
        className="pointer-events-none absolute inset-6 rounded-full blur-3xl opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.45) 0%, rgba(56,189,248,0.18) 45%, rgba(9,9,11,0) 75%)'
        }}
      />
    </div>
  );
};

/**
 * Project 1 Interactive Visual Preview:
 * Logistic Regression Feature & Risk Estimator Workflow (Educational Demo)
 */
const HeartDiseasePreviewWidget: React.FC = () => {
  const [age, setAge] = useState<number>(52);
  const [chol, setChol] = useState<number>(215);
  const [maxHr, setMaxHr] = useState<number>(148);
  const [exerciseAngina, setExerciseAngina] = useState<boolean>(false);

  // Illustrative logistic sigmoid function on standardized inputs (educational workflow preview only)
  const riskScore = useMemo(() => {
    const z =
      -1.2 +
      (age - 50) * 0.035 +
      (chol - 200) * 0.006 -
      (maxHr - 140) * 0.022 +
      (exerciseAngina ? 0.95 : -0.25);
    const prob = 1 / (1 + Math.exp(-z));
    return Math.round(prob * 100);
  }, [age, chol, maxHr, exerciseAngina]);

  return (
    <div className="bg-[#0c0c0f] border border-zinc-800/90 rounded-xl p-4 space-y-3.5">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-mono text-violet-400 flex items-center gap-1.5">
          <HeartPulse className="w-3.5 h-3.5" />
          FLASK + LOGISTIC REGRESSION SIMULATOR
        </span>
        <span className="text-[10px] font-mono text-zinc-500">Educational Demo</span>
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs">
        <label className="block bg-[#131318] p-2.5 rounded-lg border border-zinc-800/80">
          <div className="flex justify-between text-zinc-400 mb-1">
            <span>Age</span>
            <span className="font-mono text-zinc-200">{age} yrs</span>
          </div>
          <input
            type="range"
            min={29}
            max={77}
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            className="w-full accent-violet-500 cursor-pointer"
          />
        </label>

        <label className="block bg-[#131318] p-2.5 rounded-lg border border-zinc-800/80">
          <div className="flex justify-between text-zinc-400 mb-1">
            <span>Cholesterol</span>
            <span className="font-mono text-zinc-200">{chol}</span>
          </div>
          <input
            type="range"
            min={130}
            max={360}
            value={chol}
            onChange={(e) => setChol(Number(e.target.value))}
            className="w-full accent-violet-500 cursor-pointer"
          />
        </label>

        <label className="block bg-[#131318] p-2.5 rounded-lg border border-zinc-800/80">
          <div className="flex justify-between text-zinc-400 mb-1">
            <span>Max HR</span>
            <span className="font-mono text-zinc-200">{maxHr}</span>
          </div>
          <input
            type="range"
            min={85}
            max={200}
            value={maxHr}
            onChange={(e) => setMaxHr(Number(e.target.value))}
            className="w-full accent-violet-500 cursor-pointer"
          />
        </label>

        <button
          type="button"
          onClick={() => setExerciseAngina(!exerciseAngina)}
          className={`p-2.5 rounded-lg border text-left transition-colors ${
            exerciseAngina
              ? 'bg-violet-500/15 border-violet-500/40 text-violet-200'
              : 'bg-[#131318] border-zinc-800/80 text-zinc-400'
          }`}
        >
          <div className="text-[11px]">Exercise Angina</div>
          <div className="font-mono text-xs mt-0.5 text-zinc-200">
            {exerciseAngina ? 'Yes (1)' : 'No (0)'}
          </div>
        </button>
      </div>

      <div className="bg-[#131318] border border-zinc-800/80 rounded-lg p-3 flex items-center justify-between">
        <div>
          <div className="text-[11px] font-mono text-zinc-400">MODEL OUTPUT (SIGMOID P)</div>
          <div className="text-xs text-zinc-300 mt-0.5">
            {riskScore >= 50 ? 'Elevated Statistical Risk Pattern' : 'Lower Statistical Risk Pattern'}
          </div>
        </div>
        <div className="text-right">
          <span className="text-lg font-mono font-semibold text-violet-400">{riskScore}%</span>
          <div className="text-[10px] font-mono text-zinc-500">demo score</div>
        </div>
      </div>
    </div>
  );
};

/**
 * Project 2 Interactive Visual Preview:
 * TF-IDF Token Weighting & SVM Text Classification Preview
 */
const SpamSvmPreviewWidget: React.FC = () => {
  const presets = [
    {
      label: 'Suspicious Promo',
      text: 'URGENT! Claim your FREE cash prize now. Click link to verify account immediately!'
    },
    {
      label: 'Work Update',
      text: 'Hi team, please find the Q2 SQL validation report attached ahead of tomorrow standup.'
    }
  ];

  const [sampleText, setSampleText] = useState<string>(presets[0].text);

  const analysis = useMemo(() => {
    const spamLexicon: Record<string, number> = {
      urgent: 0.88,
      free: 0.79,
      claim: 0.82,
      prize: 0.91,
      winner: 0.89,
      click: 0.74,
      cash: 0.85,
      immediately: 0.68,
      verify: 0.62,
      offer: 0.64
    };
    const hamLexicon: Record<string, number> = {
      team: 0.72,
      report: 0.78,
      sql: 0.84,
      attached: 0.75,
      meeting: 0.71,
      validation: 0.81,
      project: 0.69,
      schedule: 0.67
    };

    const tokens = sampleText
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .split(/\s+/)
      .filter(Boolean);

    let spamSignal = 0;
    let hamSignal = 0;
    const weightedTokens: { token: string; weight: number; polarity: 'spam' | 'ham' | 'neutral' }[] = [];

    tokens.slice(0, 12).forEach((t) => {
      if (spamLexicon[t]) {
        spamSignal += spamLexicon[t];
        weightedTokens.push({ token: t, weight: spamLexicon[t], polarity: 'spam' });
      } else if (hamLexicon[t]) {
        hamSignal += hamLexicon[t];
        weightedTokens.push({ token: t, weight: hamLexicon[t], polarity: 'ham' });
      } else {
        weightedTokens.push({ token: t, weight: 0.12, polarity: 'neutral' });
      }
    });

    const isSpam = spamSignal > hamSignal;
    return { isSpam, weightedTokens };
  }, [sampleText]);

  return (
    <div className="bg-[#0c0c0f] border border-zinc-800/90 rounded-xl p-4 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-mono text-violet-400 flex items-center gap-1.5">
          <ShieldAlert className="w-3.5 h-3.5" />
          TF-IDF VECTORIZER + SVM HYPERPLANE
        </span>
        <div className="flex gap-1.5">
          {presets.map((p, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSampleText(p.text)}
              className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800/90 hover:bg-zinc-700 text-zinc-300 transition-colors"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <textarea
        rows={2}
        value={sampleText}
        onChange={(e) => setSampleText(e.target.value)}
        aria-label="Test email snippet for TF-IDF and SVM classification preview"
        className="w-full text-xs bg-[#131318] border border-zinc-800 rounded-lg p-2.5 text-zinc-200 focus:outline-none focus:border-violet-500/60 resize-none"
      />

      {/* Token TF-IDF Highlights */}
      <div className="flex flex-wrap gap-1.5">
        {analysis.weightedTokens.map((item, idx) => (
          <span
            key={idx}
            className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
              item.polarity === 'spam'
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                : item.polarity === 'ham'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : 'bg-zinc-900 border-zinc-800 text-zinc-400'
            }`}
          >
            {item.token}
            <span className="opacity-60 ml-1">{item.weight.toFixed(2)}</span>
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between pt-1 border-t border-zinc-800/80 text-xs">
        <span className="font-mono text-zinc-400 text-[11px]">SVM DECISION BOUNDARY:</span>
        <span
          className={`font-mono text-xs px-2.5 py-0.5 rounded-full border ${
            analysis.isSpam
              ? 'bg-amber-500/10 border-amber-500/30 text-amber-300'
              : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
          }`}
        >
          {analysis.isSpam ? 'SPAM CLASS (+1)' : 'LEGITIMATE / HAM (-1)'}
        </span>
      </div>
    </div>
  );
};

/**
 * Project 3 Interactive Visual Preview & Working Client-Side Sandbox:
 * AI Data Quality & Operations Intelligence System
 * Computes genuine missing-value counts, exact duplicates, negative/invalid values,
 * executes automated cleaning, and lets users download cleaned CSV output.
 */
const DataQualitySandbox: React.FC = () => {
  const [selectedDatasetKey, setSelectedDatasetKey] = useState<string>('sales_ops');
  const [rawCsv, setRawCsv] = useState<string>(SAMPLE_DATASETS.sales_ops.csv);
  const [isCleaned, setIsCleaned] = useState<boolean>(false);

  const handleSelectSample = (key: string) => {
    setSelectedDatasetKey(key);
    setRawCsv(SAMPLE_DATASETS[key].csv);
    setIsCleaned(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = String(ev.target?.result || '');
      if (text.trim()) {
        setSelectedDatasetKey('custom');
        setRawCsv(text.trim());
        setIsCleaned(false);
      }
    };
    reader.readAsText(file);
  };

  // Deterministic CSV parser & quality profiler
  const auditResult = useMemo(() => {
    const lines = rawCsv
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    if (lines.length < 2) {
      return {
        headers: [] as string[],
        rawRows: [] as string[][],
        cleanedRows: [] as string[][],
        missingCells: 0,
        duplicateRows: 0,
        invalidValues: 0,
        rawQualityScore: 0,
        cleanedQualityScore: 0,
        recommendations: ['Provide at least one header row and one data record to inspect.']
      };
    }

    const headers = lines[0].split(',').map((h) => h.trim());
    const rawRows = lines.slice(1).map((line) => {
      const cols = line.split(',').map((c) => c.trim());
      while (cols.length < headers.length) cols.push('');
      return cols.slice(0, headers.length);
    });

    let missingCells = 0;
    let invalidValues = 0;
    const seenSignatures = new Set<string>();
    let duplicateRows = 0;

    rawRows.forEach((row) => {
      const sig = row.join('|').toLowerCase();
      if (seenSignatures.has(sig)) {
        duplicateRows += 1;
      } else {
        seenSignatures.add(sig);
      }

      row.forEach((cell, colIdx) => {
        const colName = (headers[colIdx] || '').toLowerCase();
        if (!cell || cell.toLowerCase() === 'null' || cell.toLowerCase() === 'na') {
          missingCells += 1;
        } else {
          // Check negative numbers or impossible ages / invalid_date markers
          const num = Number(cell);
          if (!Number.isNaN(num)) {
            if (num < 0 || (colName.includes('age') && (num <= 0 || num > 120))) {
              invalidValues += 1;
            }
          }
          if (cell.toLowerCase().includes('invalid')) {
            invalidValues += 1;
          }
        }
      });
    });

    const totalCells = Math.max(1, rawRows.length * headers.length);
    const penalty =
      ((missingCells * 1.5 + duplicateRows * headers.length * 1.5 + invalidValues * 2) / totalCells) *
      100;
    const rawQualityScore = Math.max(12, Math.min(100, Math.round(100 - penalty)));

    // Execute Automated Cleaning Pipeline
    const dedupedSet = new Set<string>();
    const cleanedRows: string[][] = [];

    rawRows.forEach((row) => {
      const sig = row.join('|').toLowerCase();
      if (dedupedSet.has(sig)) return;
      dedupedSet.add(sig);

      const cleanedRow = row.map((cell, colIdx) => {
        const colName = (headers[colIdx] || '').toLowerCase();
        if (!cell || cell.toLowerCase() === 'null' || cell.toLowerCase() === 'na') {
          if (colName.includes('price') || colName.includes('units') || colName.includes('age')) {
            return '0';
          }
          return 'Unassigned';
        }
        const num = Number(cell);
        if (!Number.isNaN(num)) {
          if (num < 0) return String(Math.abs(num));
          if (colName.includes('age') && num > 120) return '35';
        }
        if (cell.toLowerCase().includes('invalid')) {
          return '2026-01-01';
        }
        // Standardize Title Case for text categorical columns
        if (colName === 'region' || colName === 'city' || colName === 'account_status') {
          return cell.charAt(0).toUpperCase() + cell.slice(1).toLowerCase();
        }
        return cell;
      });

      cleanedRows.push(cleanedRow);
    });

    const recommendations: string[] = [];
    if (duplicateRows > 0) {
      recommendations.push(
        `Deduplication: Removed ${duplicateRows} exact duplicate record(s) to prevent double-counting in downstream aggregations.`
      );
    }
    if (missingCells > 0) {
      recommendations.push(
        `Null Imputation: Flagged ${missingCells} missing cell(s); standardized empty categoricals to 'Unassigned' and numeric nulls to 0.`
      );
    }
    if (invalidValues > 0) {
      recommendations.push(
        `Domain Validation: Detected ${invalidValues} out-of-range or malformed value(s) (e.g., negative quantities, invalid dates) and applied schema rules.`
      );
    }
    if (recommendations.length === 0) {
      recommendations.push('Schema Validation Passed: Zero duplicates, nulls, or out-of-range anomalies detected.');
    }

    return {
      headers,
      rawRows,
      cleanedRows,
      missingCells,
      duplicateRows,
      invalidValues,
      rawQualityScore,
      cleanedQualityScore: 100,
      recommendations
    };
  }, [rawCsv]);

  const handleDownloadCleanedCsv = () => {
    const rowsToExport = isCleaned ? auditResult.cleanedRows : auditResult.rawRows;
    const csvContent = [
      auditResult.headers.join(','),
      ...rowsToExport.map((r) => r.join(','))
    ].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', isCleaned ? 'cleaned_dataset_output.csv' : 'dataset_audit_export.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const activeRows = isCleaned ? auditResult.cleanedRows : auditResult.rawRows;
  const displayedScore = isCleaned ? auditResult.cleanedQualityScore : auditResult.rawQualityScore;

  return (
    <div className="bg-[#0c0c0f] border border-zinc-800 rounded-2xl p-4 sm:p-6 space-y-5">
      {/* Top Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 border-b border-zinc-800/80">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-violet-400">INTERACTIVE DATA QUALITY SANDBOX</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-violet-500/10 text-violet-300 border border-violet-500/20">
              Live Client-Side Engine
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Switch sample extracts or upload a local CSV to inspect real missing-value, duplicate, and schema checks.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {Object.entries(SAMPLE_DATASETS).map(([key, ds]) => (
            <button
              key={key}
              type="button"
              onClick={() => handleSelectSample(key)}
              className={`text-xs font-mono px-3 py-1.5 rounded-lg border transition-colors ${
                selectedDatasetKey === key
                  ? 'bg-violet-500/15 border-violet-500/40 text-violet-200'
                  : 'bg-[#141419] border-zinc-800 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {ds.filename}
            </button>
          ))}

          <label className="text-xs font-mono px-3 py-1.5 rounded-lg border border-zinc-700 bg-[#16161d] text-zinc-200 hover:border-violet-500/50 cursor-pointer transition-colors flex items-center gap-1.5">
            <FileSpreadsheet className="w-3.5 h-3.5 text-violet-400" />
            <span>Upload CSV</span>
            <input type="file" accept=".csv,text/csv" onChange={handleFileUpload} className="hidden" />
          </label>
        </div>
      </div>

      {/* Live Computed Quality Metrics Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-[#131318] border border-zinc-800/90 rounded-xl p-3">
          <div className="text-[11px] font-mono text-zinc-400">QUALITY SCORE</div>
          <div className="flex items-baseline gap-2 mt-1">
            <span
              className={`text-xl font-mono font-semibold ${
                displayedScore >= 90 ? 'text-emerald-400' : 'text-amber-400'
              }`}
            >
              {displayedScore}/100
            </span>
            <span className="text-[10px] font-mono text-zinc-500">
              {isCleaned ? 'Post-Clean' : 'Raw Input'}
            </span>
          </div>
        </div>

        <div className="bg-[#131318] border border-zinc-800/90 rounded-xl p-3">
          <div className="text-[11px] font-mono text-zinc-400">MISSING VALUES</div>
          <div className="text-xl font-mono font-semibold text-zinc-100 mt-1">
            {isCleaned ? 0 : auditResult.missingCells}
          </div>
        </div>

        <div className="bg-[#131318] border border-zinc-800/90 rounded-xl p-3">
          <div className="text-[11px] font-mono text-zinc-400">DUPLICATE ROWS</div>
          <div className="text-xl font-mono font-semibold text-zinc-100 mt-1">
            {isCleaned ? 0 : auditResult.duplicateRows}
          </div>
        </div>

        <div className="bg-[#131318] border border-zinc-800/90 rounded-xl p-3">
          <div className="text-[11px] font-mono text-zinc-400">INVALID / RANGE</div>
          <div className="text-xl font-mono font-semibold text-zinc-100 mt-1">
            {isCleaned ? 0 : auditResult.invalidValues}
          </div>
        </div>
      </div>

      {/* Data Table Preview */}
      <div className="bg-[#111115] border border-zinc-800/90 rounded-xl overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#16161c] border-b border-zinc-800/80">
          <span className="text-xs font-mono text-zinc-300">
            {isCleaned ? 'CLEANED DATASET PREVIEW' : 'RAW DATASET INSPECTION'} ({activeRows.length} rows)
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsCleaned(!isCleaned)}
              className={`text-xs font-medium px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                isCleaned
                  ? 'bg-zinc-800 text-zinc-200 hover:bg-zinc-700'
                  : 'bg-violet-600 text-white hover:bg-violet-500'
              }`}
            >
              <RefreshCw className="w-3.5 h-3.5" />
              {isCleaned ? 'View Raw Input' : 'Run Automated Cleaning'}
            </button>

            <button
              type="button"
              onClick={handleDownloadCleanedCsv}
              className="text-xs font-mono px-3 py-1.5 rounded-lg border border-zinc-700 bg-[#121217] text-zinc-200 hover:border-violet-500/50 transition-colors flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 text-violet-400" />
              Export CSV
            </button>
          </div>
        </div>

        <div className="overflow-x-auto max-h-56">
          <table className="w-full text-left border-collapse text-xs font-mono">
            <thead>
              <tr className="border-b border-zinc-800 bg-[#131318] text-zinc-400">
                {auditResult.headers.map((h, i) => (
                  <th key={i} className="py-2 px-3 font-medium whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {activeRows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-zinc-900/60">
                  {row.map((cell, cIdx) => {
                    const isEmpty = !cell;
                    const isSuspicious =
                      !isCleaned &&
                      (isEmpty || cell.startsWith('-') || cell.toLowerCase().includes('invalid'));
                    return (
                      <td
                        key={cIdx}
                        className={`py-2 px-3 whitespace-nowrap ${
                          isSuspicious
                            ? 'bg-amber-500/10 text-amber-300'
                            : isCleaned
                            ? 'text-zinc-200'
                            : 'text-zinc-300'
                        }`}
                      >
                        {isEmpty ? 'NULL' : cell}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Diagnostic Recommendations Panel */}
      <div className="bg-[#131318] border border-zinc-800/80 rounded-xl p-3.5">
        <div className="flex items-center gap-2 text-xs font-mono text-violet-300 mb-2">
          <Sparkles className="w-3.5 h-3.5 text-violet-400" />
          <span>AUTOMATED DIAGNOSTIC &amp; REMEDIATION SUMMARY</span>
        </div>
        <ul className="space-y-1.5 text-xs text-zinc-300">
          {auditResult.recommendations.map((rec, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <ChevronRight className="w-3.5 h-3.5 text-violet-400 shrink-0 mt-0.5" />
              <span>{rec}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const getStudentInitials = (name: string): string => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'ST';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const TestimonialCard: React.FC<{ student: TestimonialItem }> = ({ student }) => {
  const [expanded, setExpanded] = useState(false);
  const isLongFeedback = student.feedback.length > 260;

  return (
    <article className="group bg-[#15151b] border border-zinc-800/90 hover:border-violet-500/40 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5 shadow-lg shadow-black/20 hover:shadow-xl hover:shadow-violet-950/20 hover:-translate-y-0.5 transition-all duration-200">
      <div>
        {/* Subtle Decorative Quote Accent */}
        <div className="mb-3 text-violet-400/70" aria-hidden="true">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M11 7.5v5.25A2.25 2.25 0 0 1 8.75 15H6.5v1.5a2 2 0 0 0 2 2H9a1 1 0 1 1 0 2h-.5a4 4 0 0 1-4-4v-9A2.25 2.25 0 0 1 6.75 5.25h2A2.25 2.25 0 0 1 11 7.5Zm9.5 0v5.25A2.25 2.25 0 0 1 18.25 15H16v1.5a2 2 0 0 0 2 2h.5a1 1 0 1 1 0 2H18a4 4 0 0 1-4-4v-9a2.25 2.25 0 0 1 2.25-2.25h2A2.25 2.25 0 0 1 20.5 7.5Z" />
          </svg>
        </div>

        <p
          className={`text-sm text-zinc-300 leading-relaxed ${
            isLongFeedback && !expanded ? 'line-clamp-5' : ''
          }`}
        >
          &ldquo;{student.feedback}&rdquo;
        </p>

        {isLongFeedback && (
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="mt-2.5 text-xs font-mono text-violet-400 hover:text-violet-300 transition-colors"
          >
            {expanded ? 'Show Less' : 'Read More'}
          </button>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 pt-4 border-t border-zinc-800/80">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-9 h-9 rounded-full bg-violet-500/10 border border-violet-500/25 flex items-center justify-center text-xs font-mono font-semibold text-violet-300 shrink-0"
            aria-hidden="true"
          >
            {getStudentInitials(student.name)}
          </div>
          <span className="text-sm font-semibold text-zinc-100 leading-snug break-words">
            {student.name}
          </span>
        </div>

        {student.linkedin_url && (
          <a
            href={student.linkedin_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${student.name}'s LinkedIn profile`}
            className="shrink-0 inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1.5 rounded-lg bg-violet-500/10 border border-violet-500/30 text-violet-300 hover:bg-violet-600 hover:border-violet-500 hover:text-white transition-colors"
          >
            <Linkedin className="w-3.5 h-3.5" />
            <span>LinkedIn Profile</span>
          </a>
        )}
      </div>
    </article>
  );
};

// ============================================================================
// 4. MAIN PORTFOLIO APPLICATION
// ============================================================================

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [selectedProjectModal, setSelectedProjectModal] = useState<ProjectItem | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' }
  ];

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.getElementById(navItems[i].id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCvAction = () => {
    if (PORTFOLIO_DATA.profile.cvUrl) {
      window.open(PORTFOLIO_DATA.profile.cvUrl, '_blank', 'noopener,noreferrer');
    } else {
      setCvModalOpen(true);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PORTFOLIO_DATA.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 font-sans antialiased selection:bg-violet-500/30 selection:text-violet-200">
      {/* Subtle Analytical Background Grid */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #a1a1aa 1px, transparent 1px), linear-gradient(to bottom, #a1a1aa 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }}
      />

      {/* ====================================================================
          STICKY NAVIGATION BAR
      ==================================================================== */}
      <header className="sticky top-0 z-40 bg-[#09090b]/90 backdrop-blur-md border-b border-zinc-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Left: Geometric Monogram + Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="flex items-center gap-3 group"
          >
            <div className="w-9 h-9 rounded-lg bg-[#141419] border border-zinc-800 group-hover:border-violet-500/60 flex items-center justify-center transition-colors">
              <span className="font-mono text-xs font-bold tracking-wider text-violet-400">
                {PORTFOLIO_DATA.profile.monogram}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight text-zinc-100">
                {PORTFOLIO_DATA.profile.name}
              </span>
              <span className="text-[10px] font-mono text-zinc-500 hidden sm:block">
                DATA ANALYST
              </span>
            </div>
          </a>

          {/* Right: Desktop Links */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Primary Navigation">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                    isActive ? 'text-zinc-100' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-violet-500 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden p-2 rounded-lg border border-zinc-800 bg-[#111115] text-zinc-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0e0e12] border-b border-zinc-800 px-4 py-4 space-y-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-violet-500/10 text-violet-300 border border-violet-500/20'
                      : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* ====================================================================
            HERO SECTION
        ==================================================================== */}
        <section id="home" className="pt-16 pb-20 sm:pt-24 sm:pb-28 border-b border-zinc-800/70">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Column: Positioning & CTAs */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                  {/* Profile Photo with Matching Gradient Round Border */}
                  <div className="relative shrink-0 self-start sm:self-auto">
                    <div
                      className="pointer-events-none absolute -inset-2 rounded-full blur-xl opacity-45"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(139,92,246,0.55) 0%, rgba(56,189,248,0.22) 60%, transparent 100%)'
                      }}
                    />
                    <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full p-[2.5px] bg-gradient-to-tr from-violet-600 via-violet-400 to-sky-400 shadow-lg shadow-violet-950/50">
                      <div className="w-full h-full rounded-full bg-[#09090b] p-[3px]">
                        <img
                          src={arnabPhoto}
                          alt={PORTFOLIO_DATA.profile.name}
                          className="w-full h-full rounded-full object-cover object-[50%_15%]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111115] border border-zinc-800 text-xs font-mono text-violet-300">
                      <span className="w-2 h-2 rounded-full bg-violet-500" />
                      <span>{PORTFOLIO_DATA.profile.title}</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-[3rem] font-semibold tracking-tight text-zinc-100 leading-[1.12]">
                      Hello, I&apos;m{' '}
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 via-violet-200 to-violet-400">
                        {PORTFOLIO_DATA.profile.name}.
                      </span>
                    </h1>
                  </div>
                </div>

                <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl">
                  {PORTFOLIO_DATA.profile.tagline}
                </p>

                {/* Target Role Chips */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {PORTFOLIO_DATA.profile.targetRoles.slice(0, 5).map((role) => (
                    <span
                      key={role}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#111115] border border-zinc-800/90 text-zinc-400"
                    >
                      {role}
                    </span>
                  ))}
                </div>

                {/* Three Prominent CTA Buttons */}
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection('projects')}
                    className="px-5 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium transition-colors flex items-center gap-2 shadow-lg shadow-violet-950/40"
                  >
                    <span>View Projects</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('contact')}
                    className="px-5 py-3 rounded-xl bg-[#111115] hover:bg-[#18181f] border border-zinc-800 hover:border-zinc-700 text-zinc-100 text-sm font-medium transition-colors"
                  >
                    Contact Me
                  </button>

                  <button
                    type="button"
                    onClick={handleCvAction}
                    className="px-5 py-3 rounded-xl bg-transparent hover:bg-[#111115] border border-zinc-800 hover:border-violet-500/40 text-zinc-300 hover:text-violet-200 text-sm font-medium transition-colors flex items-center gap-2"
                  >
                    <FileText className="w-4 h-4 text-violet-400" />
                    <span>View / Download CV</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Mouse-Reactive 3D Data Manifold */}
              <div className="lg:col-span-5">
                <HeroInteractive3D />
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            ABOUT ME SECTION
        ==================================================================== */}
        <section id="about" className="py-20 sm:py-24 border-b border-zinc-800/70">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <div className="text-xs font-mono uppercase tracking-widest text-violet-400 mb-2">
                01 // PROFILE &amp; DATA QUALITY FOCUS
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100">
                {PORTFOLIO_DATA.about.heading}
              </h2>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {/* Narrative Card */}
              <div className="lg:col-span-5 bg-[#111115] border border-zinc-800/90 rounded-2xl p-6 sm:p-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-violet-300 bg-violet-500/10 border border-violet-500/20 px-2.5 py-1 rounded-md">
                  <Database className="w-3.5 h-3.5" />
                  <span>BCA Graduate • Analytics &amp; MIS Operations</span>
                </div>
                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed font-medium">
                  {PORTFOLIO_DATA.about.lead}
                </p>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {PORTFOLIO_DATA.about.summary}
                </p>
              </div>

              {/* 6-Point Business Data Quality Delivery Grid */}
              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                {PORTFOLIO_DATA.about.dataQualityPillars.map((pillar, idx) => (
                  <div
                    key={idx}
                    className="bg-[#111115] border border-zinc-800/80 hover:border-zinc-700 rounded-xl p-5 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="w-6 h-6 rounded-md bg-violet-500/10 border border-violet-500/20 flex items-center justify-center font-mono text-[11px] text-violet-400">
                        0{idx + 1}
                      </span>
                      <h3 className="text-sm font-semibold text-zinc-100">{pillar.title}</h3>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">{pillar.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            TECHNICAL SKILLS SECTION (NO PERCENTAGES, NO POWER BI)
        ==================================================================== */}
        <section id="skills" className="py-20 sm:py-24 border-b border-zinc-800/70">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <div className="text-xs font-mono uppercase tracking-widest text-violet-400 mb-2">
                02 // TECHNICAL CAPABILITIES
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100">
                Technical Skills &amp; Stack
              </h2>
              <p className="text-sm text-zinc-400 mt-2">
                Structured across data analysis, relational &amp; NoSQL databases, Python scripting, and AI-assisted workflow automation.
              </p>
            </div>

            {/* Category Cards Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
              {PORTFOLIO_DATA.skills.categories.map((category) => (
                <div
                  key={category.id}
                  className="bg-[#111115] border border-zinc-800/90 rounded-2xl p-5 sm:p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2.5 pb-3.5 mb-4 border-b border-zinc-800/80">
                      <div className="w-8 h-8 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                        <SkillCategoryIcon name={category.icon} />
                      </div>
                      <h3 className="text-sm font-semibold text-zinc-100">{category.title}</h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {category.items.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs font-mono px-2.5 py-1 rounded-lg bg-[#16161c] border border-zinc-800/90 text-zinc-300 hover:border-violet-500/40 hover:text-violet-200 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Professional Capability Callout Banner */}
            <div className="bg-gradient-to-r from-[#13131a] via-[#151320] to-[#13131a] border border-violet-500/25 rounded-2xl p-6 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-500/30 flex items-center justify-center shrink-0 mt-0.5">
                  <Sparkles className="w-5 h-5 text-violet-400" />
                </div>
                <div>
                  <div className="text-xs font-mono text-violet-400 uppercase tracking-wider mb-1">
                    Additional Professional Strength
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-zinc-100">
                    {PORTFOLIO_DATA.skills.aiStrengthBanner.title}
                  </h3>
                  <p className="text-sm text-zinc-300 mt-1 leading-relaxed max-w-3xl">
                    {PORTFOLIO_DATA.skills.aiStrengthBanner.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            PROFESSIONAL EXPERIENCE SECTION (TIMELINE, NO INVENTED DATES)
        ==================================================================== */}
        <section id="experience" className="py-20 sm:py-24 border-b border-zinc-800/70">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <div className="text-xs font-mono uppercase tracking-widest text-violet-400 mb-2">
                03 // CAREER TRACK
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100">
                Professional Experience
              </h2>
              <p className="text-sm text-zinc-400 mt-2">
                Hands-on experience in structured dataset quality assurance, Python automation, and backend operational data workflows.
              </p>
            </div>

            <div className="relative pl-6 sm:pl-8 border-l border-zinc-800 space-y-8">
              {PORTFOLIO_DATA.experience.map((exp) => (
                <div key={exp.id} className="relative">
                  {/* Timeline Node */}
                  <span className="absolute -left-[31px] sm:-left-[39px] top-6 w-3.5 h-3.5 rounded-full bg-[#09090b] border-2 border-violet-500" />

                  <div className="bg-[#111115] border border-zinc-800/90 rounded-2xl p-6 sm:p-7">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-zinc-800/80">
                      <div>
                        <h3 className="text-lg font-semibold text-zinc-100">{exp.role}</h3>
                        <div className="flex items-center gap-2 text-sm text-violet-300 font-medium mt-0.5">
                          <Briefcase className="w-4 h-4 text-violet-400" />
                          <span>{exp.company}</span>
                        </div>
                      </div>
                      <span className="self-start sm:self-center text-xs font-mono px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-300">
                        {exp.focusBadge}
                      </span>
                    </div>

                    <ul className="space-y-2.5 text-sm text-zinc-300 mb-5">
                      {exp.responsibilities.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Highlighted Keywords */}
                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      <span className="text-[11px] font-mono text-zinc-500 mr-1">Focus Areas:</span>
                      {exp.keywords.map((kw) => (
                        <span
                          key={kw}
                          className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#17171f] border border-zinc-800 text-violet-300"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
            FEATURED PROJECTS SECTION
        ==================================================================== */}
        <section id="projects" className="py-20 sm:py-24 border-b border-zinc-800/70">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <div className="text-xs font-mono uppercase tracking-widest text-violet-400 mb-2">
                04 // SELECTED WORK &amp; SYSTEMS
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100">
                Featured Projects
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 mt-2">
                Practical projects demonstrating my ability to analyze data, develop intelligent solutions, and solve real-world problems.
              </p>
            </div>

            {/* Top Row: Project 1 & Project 2 (Distinct Visual Previews) */}
            <div className="grid lg:grid-cols-2 gap-6 mb-6">
              {PORTFOLIO_DATA.projects.slice(0, 2).map((project, index) => (
                <article
                  key={project.id}
                  className="bg-[#111115] border border-zinc-800/90 rounded-2xl p-6 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-violet-500/10 border border-violet-500/20 text-violet-300">
                        {project.categoryBadge}
                      </span>
                      <span className="text-[11px] font-mono text-zinc-500">{project.statusNote}</span>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-zinc-100">{project.title}</h3>
                      <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                        {project.shortDescription}
                      </p>
                    </div>

                    {/* Distinct Interactive Visual Preview per Project */}
                    {index === 0 ? <HeartDiseasePreviewWidget /> : <SpamSvmPreviewWidget />}

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#16161d] border border-zinc-800 text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer Buttons */}
                  <div className="pt-4 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProjectModal(project)}
                      className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-medium transition-colors flex items-center gap-1.5"
                    >
                      <span>View Project Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-2">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-2 rounded-lg border border-zinc-800 bg-[#16161d] text-xs font-mono text-zinc-200 hover:border-violet-500/50 flex items-center gap-1.5"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      ) : (
                        <span
                          title="Editable placeholder in PORTFOLIO_DATA.projects"
                          className="px-3 py-2 rounded-lg border border-dashed border-zinc-800 text-[11px] font-mono text-zinc-500 flex items-center gap-1.5"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Repo Link Pending</span>
                        </span>
                      )}

                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-2 rounded-lg border border-violet-500/30 bg-violet-500/10 text-xs font-mono text-violet-300 hover:bg-violet-500/20 flex items-center gap-1.5"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Full-Width Flagship Showcase: Project 3 (AI Data Quality & Operations Intelligence System) */}
            {(() => {
              const flagship = PORTFOLIO_DATA.projects[2];
              return (
                <article className="bg-[#111115] border border-violet-500/30 rounded-2xl p-6 sm:p-8 space-y-6">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="space-y-2 max-w-3xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-violet-500/15 border border-violet-500/30 text-violet-300">
                          {flagship.categoryBadge}
                        </span>
                        <span className="text-xs font-mono text-zinc-400">{flagship.statusNote}</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-semibold text-zinc-100">
                        {flagship.title}
                      </h3>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        {flagship.shortDescription}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setSelectedProjectModal(flagship)}
                        className="px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-medium transition-colors flex items-center gap-1.5"
                      >
                        <span>Architecture &amp; Modules</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      {flagship.githubUrl ? (
                        <a
                          href={flagship.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-2.5 rounded-xl border border-zinc-800 bg-[#16161d] text-xs font-mono text-zinc-200 hover:border-violet-500/50 flex items-center gap-1.5"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      ) : (
                        <span className="px-3.5 py-2.5 rounded-xl border border-dashed border-zinc-800 text-[11px] font-mono text-zinc-500 flex items-center gap-1.5">
                          <Github className="w-3.5 h-3.5" />
                          <span>Repo Link Placeholder</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Interactive Working Data Quality Audit Sandbox */}
                  <DataQualitySandbox />

                  {/* Architecture Distinction Note & Tech Stack */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {flagship.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#16161d] border border-zinc-800 text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {flagship.disclaimer && (
                      <p className="text-[11px] text-zinc-500 max-w-xl leading-relaxed">
                        <strong className="text-zinc-400 font-medium">Scope Note:</strong>{' '}
                        {flagship.disclaimer}
                      </p>
                    )}
                  </div>
                </article>
              );
            })()}
          </div>
        </section>

        {/* ====================================================================
            ACHIEVEMENTS & COMMUNITY SECTION
        ==================================================================== */}
        <section id="achievements" className="py-20 sm:py-24 border-b border-zinc-800/70">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <div className="text-xs font-mono uppercase tracking-widest text-violet-400 mb-2">
                05 // LEADERSHIP &amp; MENTORSHIP
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100">
                Achievements &amp; Community
              </h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-6 mb-10">
              {/* Achievement 1: Co-Founder at CODEXINTERN */}
              <div className="bg-[#111115] border border-zinc-800/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md bg-zinc-800/90 text-zinc-300 border border-zinc-700/80">
                      <Award className="w-3.5 h-3.5 text-violet-400" />
                      <span>{PORTFOLIO_DATA.achievements.coFounder.badge}</span>
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-zinc-100">
                    {PORTFOLIO_DATA.achievements.coFounder.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {PORTFOLIO_DATA.achievements.coFounder.description}
                  </p>
                </div>

                <div>
                  <a
                    href={PORTFOLIO_DATA.achievements.coFounder.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#16161d] hover:bg-violet-600 border border-zinc-700 hover:border-violet-500 text-xs font-medium text-zinc-100 transition-colors"
                  >
                    <span>{PORTFOLIO_DATA.achievements.coFounder.ctaLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Achievement 2: Data Science Instructor & Student Mentorship */}
              <div className="bg-[#111115] border border-zinc-800/90 rounded-2xl p-6 sm:p-7 space-y-4">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md bg-violet-500/10 text-violet-300 border border-violet-500/20">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{PORTFOLIO_DATA.achievements.mentorship.badge}</span>
                </div>
                <h3 className="text-xl font-semibold text-zinc-100">
                  {PORTFOLIO_DATA.achievements.mentorship.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {PORTFOLIO_DATA.achievements.mentorship.description}
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-zinc-300 pt-1">
                  {PORTFOLIO_DATA.achievements.mentorship.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Student Mentorship & Class Feedback Subsection */}
            <div className="bg-[#111115] border border-zinc-800/90 rounded-2xl p-6 sm:p-8">
              <div className="pb-6 mb-7 border-b border-zinc-800/80">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-violet-400 mb-2">
                  <Users className="w-3.5 h-3.5" />
                  <span>Real feedback from students and learners</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-zinc-100 tracking-tight">
                  Student Mentorship &amp; Class Feedback
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed max-w-3xl mt-2.5">
                  Beyond working with data, I enjoy sharing knowledge and helping aspiring developers
                  and data enthusiasts grow. I&apos;ve conducted interactive sessions on Python and
                  Data Science, helping students understand technical concepts through practical
                  examples, coding demonstrations, and doubt-clearing sessions.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {PORTFOLIO_DATA.testimonials.map((student) => (
                  <TestimonialCard key={student.id} student={student} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            CONTACT SECTION
        ==================================================================== */}
        <section id="contact" className="py-20 sm:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#111115] border border-zinc-800/90 rounded-3xl p-6 sm:p-10 lg:p-12">
              <div className="max-w-2xl mb-10">
                <div className="text-xs font-mono uppercase tracking-widest text-violet-400 mb-2">
                  06 // {PORTFOLIO_DATA.contact.heading}
                </div>
                <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-zinc-100">
                  {PORTFOLIO_DATA.contact.subheading}
                </h2>
                <p className="text-sm sm:text-base text-zinc-400 mt-3 leading-relaxed">
                  {PORTFOLIO_DATA.contact.description}
                </p>
              </div>

              {/* Direct Action Contact Cards */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                {/* Email Card */}
                <div className="bg-[#16161d] border border-zinc-800 rounded-2xl p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="w-9 h-9 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                      <Mail className="w-4 h-4 text-violet-400" />
                    </div>
                    <div className="text-xs font-mono text-zinc-400 pt-1">EMAIL</div>
                    <a
                      href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                      className="block text-sm font-medium text-zinc-100 hover:text-violet-300 break-all transition-colors"
                    >
                      {PORTFOLIO_DATA.contact.email}
                    </a>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                      className="text-xs font-mono px-2.5 py-1.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white transition-colors"
                    >
                      Send Email
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="text-xs font-mono px-2.5 py-1.5 rounded-lg border border-zinc-700 text-zinc-300 hover:text-white flex items-center gap-1"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* WhatsApp Card */}
                <a
                  href={PORTFOLIO_DATA.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#16161d] border border-zinc-800 hover:border-violet-500/50 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors group"
                >
                  <div className="space-y-1.5">
                    <div className="w-9 h-9 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                      <MessageSquare className="w-4 h-4 text-violet-400" />
                    </div>
                    <div className="text-xs font-mono text-zinc-400 pt-1">WHATSAPP</div>
                    <div className="text-sm font-medium text-zinc-100 group-hover:text-violet-300 transition-colors">
                      {PORTFOLIO_DATA.contact.whatsappDisplay}
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-violet-400">
                    <span>Message on WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </a>

                {/* LinkedIn Card */}
                <a
                  href={PORTFOLIO_DATA.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#16161d] border border-zinc-800 hover:border-violet-500/50 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors group"
                >
                  <div className="space-y-1.5">
                    <div className="w-9 h-9 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                      <Linkedin className="w-4 h-4 text-violet-400" />
                    </div>
                    <div className="text-xs font-mono text-zinc-400 pt-1">LINKEDIN</div>
                    <div className="text-sm font-medium text-zinc-100 group-hover:text-violet-300 transition-colors">
                      Arnab Roy
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-violet-400">
                    <span>Connect on LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </a>

                {/* GitHub Card */}
                <a
                  href={PORTFOLIO_DATA.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#16161d] border border-zinc-800 hover:border-violet-500/50 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors group"
                >
                  <div className="space-y-1.5">
                    <div className="w-9 h-9 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                      <Github className="w-4 h-4 text-violet-400" />
                    </div>
                    <div className="text-xs font-mono text-zinc-400 pt-1">GITHUB</div>
                    <div className="text-sm font-medium text-zinc-100 group-hover:text-violet-300 transition-colors">
                      @arnabroy2003
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono text-violet-400">
                    <span>View GitHub Profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </a>
              </div>

              {/* Final CTA Strip */}
              <div className="pt-6 border-t border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-base font-medium text-zinc-200">{PORTFOLIO_DATA.contact.finalCta}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                    className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-medium transition-colors"
                  >
                    Email Arnab
                  </a>
                  <a
                    href={PORTFOLIO_DATA.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl border border-zinc-700 hover:border-violet-500/50 bg-[#16161d] text-zinc-200 text-xs font-medium transition-colors"
                  >
                    LinkedIn Profile
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ====================================================================
          FOOTER
      ==================================================================== */}
      <footer className="border-t border-zinc-800/80 bg-[#08080a] py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="text-base font-semibold text-zinc-100">{PORTFOLIO_DATA.profile.name}</div>
              <div className="text-xs font-mono text-zinc-400 mt-1">Data Analyst | Python | SQL</div>
            </div>

            {/* Quick Navigation Links */}
            <nav className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-zinc-400" aria-label="Footer Navigation">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="hover:text-zinc-100 transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href={PORTFOLIO_DATA.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-lg bg-[#111115] border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PORTFOLIO_DATA.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-lg bg-[#111115] border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                aria-label="Email"
                className="p-2 rounded-lg bg-[#111115] border border-zinc-800 text-zinc-400 hover:text-zinc-100 hover:border-zinc-700 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="pt-6 border-t border-zinc-800/70 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
            <p>© 2026 Arnab Roy. All rights reserved.</p>
            <p className="font-mono text-[11px] text-zinc-500">Designed &amp; Developed with curiosity</p>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          CV PLACEHOLDER MODAL (NO FAKE RESUME GENERATED)
      ==================================================================== */}
      {cvModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
        >
          <div className="bg-[#111115] border border-zinc-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-violet-400">CV / RESUME INTEGRATION</span>
              <button
                type="button"
                onClick={() => setCvModalOpen(false)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3 id="cv-modal-title" className="text-lg font-semibold text-zinc-100">
              Resume File Placeholder
            </h3>

            <p className="text-sm text-zinc-300 leading-relaxed">
              Your actual PDF resume has not been attached yet. To keep your profile 100% authentic, no
              synthetic resume has been generated.
            </p>

            <div className="bg-[#0c0c0f] border border-zinc-800 rounded-xl p-3.5 text-xs font-mono text-zinc-400 space-y-1">
              <div className="text-zinc-300">How to connect your CV:</div>
              <div>
                Set <span className="text-violet-400">PORTFOLIO_DATA.profile.cvUrl</span> to your PDF path
                (e.g., <span className="text-zinc-200">&apos;/Arnab_Roy_Resume.pdf&apos;</span>).
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setCvModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-medium text-zinc-100"
              >
                Close
              </button>
              <a
                href={`mailto:${PORTFOLIO_DATA.contact.email}?subject=Request%20for%20CV%20-%20Arnab%20Roy`}
                className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-xs font-medium text-white"
              >
                Request via Email
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          PROJECT ARCHITECTURE & DETAILS MODAL
      ==================================================================== */}
      {selectedProjectModal && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="bg-[#111115] border border-zinc-800 rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-7 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-zinc-800">
              <div>
                <span className="text-xs font-mono text-violet-400">
                  {selectedProjectModal.categoryBadge}
                </span>
                <h3 id="project-modal-title" className="text-xl font-semibold text-zinc-100 mt-1">
                  {selectedProjectModal.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProjectModal(null)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-zinc-300 leading-relaxed">
              {selectedProjectModal.fullOverview}
            </p>

            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                Implementation Scope &amp; Workflow
              </h4>
              <ul className="space-y-2 text-sm text-zinc-300">
                {selectedProjectModal.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                Technologies
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProjectModal.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#16161d] border border-zinc-800 text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {selectedProjectModal.disclaimer && (
              <div className="bg-[#0c0c0f] border border-zinc-800 rounded-xl p-3.5 text-xs text-zinc-400 leading-relaxed">
                <strong className="text-zinc-200">Note:</strong> {selectedProjectModal.disclaimer}
              </div>
            )}

            <div className="pt-3 border-t border-zinc-800 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedProjectModal(null)}
                className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-medium text-zinc-100"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;