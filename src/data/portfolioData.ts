export type SculptureViewMode = 'precision' | 'exploded' | 'blueprint'

export const PROFILE = {
  name: 'JACK R',
  role: 'Electronics & Communication Engineering Student',
  tagline: 'Engineering Ideas. Designing Possibilities.',
  introduction:
    'An aspiring Electronics and Communication Engineer passionate about programming, emerging technologies, embedded systems and creative digital experiences.',
  location: 'Tirunelveli, Tamil Nadu, India',
  email: 'jackbrainy07@gmail.com',
  phone: '+91 7339228561',
  phoneHref: 'tel:+917339228561',
  institution: 'Karunya Institute of Technology and Sciences',
  degree: 'B.E. Electronics & Communication Engineering (ECE)',
  semester: 'Semester 6',
  cgpa: '6.21',
} as const

export interface SkillDomain {
  id: string
  code: string
  category: string
  title: string
  summary: string
  focusAreas: string[]
  contextNote: string
  iconName: 'Terminal' | 'Cpu' | 'Layers' | 'Sparkles'
}

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'cpp-programming',
    code: '01 // PROGRAMMING',
    category: 'Software Logic',
    title: 'C++ Programming',
    summary:
      'Applying structured C++ programming from academic coursework to break down engineering problems into clear, maintainable logic.',
    focusAreas: [
      'Control structures & modular functions',
      'Arrays, strings & structured data handling',
      'Algorithmic problem solving',
      'Console-based logic & input validation',
    ],
    contextNote: 'Practiced through academic C++ programming coursework and structured exercises.',
    iconName: 'Terminal',
  },
  {
    id: 'embedded-ece',
    code: '02 // HARDWARE & ECE',
    category: 'Core Discipline',
    title: 'Embedded Systems & ECE',
    summary:
      'Building an engineering foundation in electronics, communication principles, and how hardware subsystems connect with software control.',
    focusAreas: [
      'Electronic circuit fundamentals',
      'Communication & signal concepts',
      'Embedded systems curiosity & architecture',
      'Hardware-software interfacing mindset',
    ],
    contextNote: 'Core focus within B.E. Electronics & Communication Engineering (Semester 6).',
    iconName: 'Cpu',
  },
  {
    id: 'emerging-tech',
    code: '03 // SYSTEMS & TECH',
    category: 'Technology',
    title: 'Emerging Technologies',
    summary:
      'Actively exploring how modern computing, automotive electronics, and intelligent tools reshape everyday engineering workflows.',
    focusAreas: [
      'Automotive technology & cockpit systems',
      'Modern interactive web experiences',
      'Hardware-to-digital product thinking',
      'Continuous technical learning',
    ],
    contextNote: 'Driven by curiosity across technology and the automotive industry.',
    iconName: 'Layers',
  },
  {
    id: 'creative-design',
    code: '04 // CREATIVE CRAFT',
    category: 'Visual & AI Media',
    title: 'Creative Digital Design & AI Editing',
    summary:
      'Combining minimalist visual structure with AI-assisted creative editing to shape clean, expressive digital experiences.',
    focusAreas: [
      'AI creative editing workflows',
      'Minimalist layout & visual hierarchy',
      'Typography & restrained color systems',
      'Concept framing & visual storytelling',
    ],
    contextNote: 'Developed through personal creative-design explorations and editing studies.',
    iconName: 'Sparkles',
  },
]

export type ProjectCategory = 'Academic C++' | 'Creative Design'

export interface ProjectShowcase {
  id: string
  title: string
  category: ProjectCategory
  badge: string
  context: string
  summary: string
  overview: string
  highlights: string[]
  focusTags: string[]
  visualType: 'cpp-console' | 'cpp-signal' | 'design-editorial' | 'design-automotive'
  codePreview?: string
}

export const PROJECT_SHOWCASES: ProjectShowcase[] = [
  {
    id: 'cpp-structured-systems',
    title: 'Structured Record & Logic Manager',
    category: 'Academic C++',
    badge: 'Academic Coursework',
    context: 'B.E. ECE — Academic C++ Programming',
    summary:
      'A modular console program written in C++ focusing on clean data organization, menu-driven control flow, and reliable user input handling.',
    overview:
      'Developed as part of academic C++ coursework to strengthen fundamentals in structured programming. Rather than writing monolithic code, logic is separated into focused functions for validation, search, and formatted output.',
    highlights: [
      'Modular function decomposition for clear readability and debugging',
      'Boundary-checked input loops to prevent invalid console states',
      'Structured record representation using arrays and custom data structures',
    ],
    focusTags: ['C++', 'Modular Functions', 'Structured Logic', 'Console I/O'],
    visualType: 'cpp-console',
    codePreview: `// Academic C++ — Modular Record Dispatch
struct Entry {
  int id;
  std::string label;
  double value;
};

void printFormatted(const Entry& item) {
  std::cout << "[" << item.id << "] "
            << item.label << " -> " << item.value << "\\n";
}`,
  },
  {
    id: 'cpp-engineering-utilities',
    title: 'Engineering Computation & Signal Logic Exercises',
    category: 'Academic C++',
    badge: 'Academic Coursework',
    context: 'B.E. ECE — Algorithmic C++ Practice',
    summary:
      'A collection of C++ problem-solving utilities exploring iterative calculations, discrete value transformations, and deterministic console reporting.',
    overview:
      'Academic programming exercises designed to translate mathematical and foundational engineering equations into dependable C++ routines with predictable edge-case handling.',
    highlights: [
      'Stepwise algorithmic implementation of engineering calculations',
      'Clear separation between computation helpers and terminal formatting',
      'Consistent verification across boundary and zero-value inputs',
    ],
    focusTags: ['C++', 'Algorithms', 'Engineering Math', 'Problem Solving'],
    visualType: 'cpp-signal',
    codePreview: `// Academic C++ — Discrete Sample Averaging
double computeMovingAverage(const std::vector<double>& samples) {
  if (samples.empty()) return 0.0;
  double sum = 0.0;
  for (double s : samples) sum += s;
  return sum / static_cast<double>(samples.size());
}`,
  },
  {
    id: 'creative-ai-visual-series',
    title: 'AI-Assisted Visual Composition Studies',
    category: 'Creative Design',
    badge: 'Personal Exploration',
    context: 'Personal Creative-Design & AI Editing Showcase',
    summary:
      'A personal creative study pairing AI creative editing tools with disciplined framing, tonal restraint, and calm architectural color grading.',
    overview:
      'An ongoing personal exploration into how AI-assisted editing can serve intentional design direction—prioritizing balanced composition, sage-and-charcoal color harmony, and clean visual rhythm over noisy effects.',
    highlights: [
      'Controlled color grading guided by muted architectural palettes',
      'Iterative subject isolation, lighting balance, and framing refinement',
      'Typographic pairing studies for digital poster and portfolio layouts',
    ],
    focusTags: ['AI Creative Editing', 'Visual Framing', 'Color Harmony', 'Typography'],
    visualType: 'design-editorial',
  },
  {
    id: 'creative-automotive-concept',
    title: 'Automotive Form & Minimalist Interface Study',
    category: 'Creative Design',
    badge: 'Personal Exploration',
    context: 'Personal Design Study — Automotive Inspiration',
    summary:
      'A conceptual visual design showcase inspired by automotive precision, instrument cluster clarity, and restrained industrial surfaces.',
    overview:
      'Combining an enthusiasm for the automotive industry with digital craft, this personal design study translates dashboard telemetry proportions, brushed metal textures, and clean indicator hierarchy into screen layouts.',
    highlights: [
      'High-contrast charcoal and mist hierarchy built for instant readability',
      'Geometry inspired by mechanical gauges and precision tolerances',
      'Calm, distraction-free digital layout system',
    ],
    focusTags: ['Automotive Inspiration', 'UI Composition', 'Minimalist Craft', 'Visual Systems'],
    visualType: 'design-automotive',
  },
]

export interface EducationMilestone {
  stage: string
  title: string
  subtitle: string
  description: string
  active?: boolean
}

export const EDUCATION_TIMELINE: EducationMilestone[] = [
  {
    stage: 'FOUNDATION',
    title: 'Engineering Fundamentals & C++ Programming',
    subtitle: 'B.E. ECE — Early Semesters',
    description:
      'Built core engineering mathematics, basic electrical and electronic principles, and structured C++ programming logic.',
  },
  {
    stage: 'CORE ECE',
    title: 'Electronics & Communication Core',
    subtitle: 'B.E. ECE — Intermediate Progression',
    description:
      'Studied electronic devices, circuit behavior, digital logic, and communication fundamentals while continuing personal creative design studies.',
  },
  {
    stage: 'CURRENT · SEMESTER 6',
    title: 'Embedded Systems & Emerging Technologies',
    subtitle: 'Karunya Institute of Technology and Sciences · CGPA 6.21',
    description:
      'Currently in Semester 6 of B.E. Electronics & Communication Engineering, deepening focus on embedded systems, programming, and creative digital experiences.',
    active: true,
  },
]

export interface InterestItem {
  id: string
  title: string
  description: string
  iconName: 'Cpu' | 'Car' | 'Wand2' | 'Activity'
}

export const INTERESTS: InterestItem[] = [
  {
    id: 'technology',
    title: 'Technology',
    description: 'Following hardware evolution, software craft, and practical emerging systems.',
    iconName: 'Cpu',
  },
  {
    id: 'automotive',
    title: 'Automotive Industry',
    description: 'Interested in vehicle engineering, electromechanical design, and modern cockpit interfaces.',
    iconName: 'Car',
  },
  {
    id: 'ai-editing',
    title: 'AI Creative Editing',
    description: 'Exploring AI-assisted visual workflows, tonal grading, and digital composition.',
    iconName: 'Wand2',
  },
  {
    id: 'badminton',
    title: 'Badminton',
    description: 'Fast court reflexes, strategic focus, and staying active outside engineering coursework.',
    iconName: 'Activity',
  },
]

export interface LanguageItem {
  name: string
  proficiency: string
  note: string
}

export const LANGUAGES: LanguageItem[] = [
  {
    name: 'English',
    proficiency: 'Proficient',
    note: 'Academic writing, technical documentation, and professional communication.',
  },
  {
    name: 'Tamil',
    proficiency: 'Native',
    note: 'Native fluency in spoken and written communication.',
  },
]
