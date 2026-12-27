import { CourseOption, IDCardTheme, BackgroundThemeOption } from '../types';

export interface ThemeConfig {
  id: IDCardTheme;
  name: string;
  gradient: string;
  badgeBg: string;
  badgeText: string;
  accentBorder: string;
  glowColor: string;
}

export const ID_CARD_THEMES: ThemeConfig[] = [
  {
    id: 'navy',
    name: 'Classic Navy',
    gradient: 'from-slate-900 via-blue-950 to-slate-900',
    badgeBg: 'bg-blue-600',
    badgeText: 'text-blue-300',
    accentBorder: 'border-blue-700/50',
    glowColor: 'bg-blue-500/20',
  },
  {
    id: 'emerald',
    name: 'Cyber Emerald',
    gradient: 'from-slate-950 via-emerald-950 to-slate-900',
    badgeBg: 'bg-emerald-600',
    badgeText: 'text-emerald-300',
    accentBorder: 'border-emerald-700/50',
    glowColor: 'bg-emerald-500/20',
  },
  {
    id: 'gold',
    name: 'Obsidian Gold',
    gradient: 'from-zinc-950 via-amber-950/80 to-zinc-900',
    badgeBg: 'bg-amber-600',
    badgeText: 'text-amber-300',
    accentBorder: 'border-amber-700/50',
    glowColor: 'bg-amber-500/20',
  },
  {
    id: 'crimson',
    name: 'Crimson Tech',
    gradient: 'from-slate-950 via-rose-950 to-slate-900',
    badgeBg: 'bg-rose-600',
    badgeText: 'text-rose-300',
    accentBorder: 'border-rose-700/50',
    glowColor: 'bg-rose-500/20',
  },
  {
    id: 'cyber',
    name: 'Neo Purple',
    gradient: 'from-slate-950 via-purple-950 to-indigo-950',
    badgeBg: 'bg-purple-600',
    badgeText: 'text-purple-300',
    accentBorder: 'border-purple-700/50',
    glowColor: 'bg-purple-500/20',
  },
];

export const AVATAR_PRESETS = [
  { id: 'av1', label: 'Tech Lead', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' },
  { id: 'av2', label: 'Developer', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80' },
  { id: 'av3', label: 'Researcher', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80' },
  { id: 'av4', label: 'Scientist', url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80' },
  { id: 'av5', label: 'Engineer', url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80' },
  { id: 'av6', label: 'Designer', url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80' },
];

export const COURSES: CourseOption[] = [
  {
    id: 'btech',
    name: 'Bachelor of Technology (B.Tech)',
    shortName: 'B.Tech',
    duration: '4 Years',
    department: 'Engineering & Technology',
    description: 'Specialization in Computer Science, Artificial Intelligence, and Software Systems.',
    badgeColor: 'bg-blue-500/10 text-blue-700 border-blue-200',
    iconName: 'Cpu',
    baseTuition: 4500,
    creditsPerSemester: 22,
    specializationTracks: [
      { id: 'ai_ds', name: 'AI & Data Intelligence', badge: 'AI/ML', focus: 'Deep Learning, LLMs, Computer Vision' },
      { id: 'cloud_devops', name: 'Cloud & Distributed Systems', badge: 'Cloud', focus: 'Kubernetes, AWS/GCP, Microservices' },
      { id: 'cybersecurity', name: 'Cybersecurity & Defense', badge: 'Security', focus: 'Ethical Hacking, Cryptography, DevSecOps' },
      { id: 'fullstack', name: 'Enterprise Software Engineering', badge: 'Full-Stack', focus: 'React, Node, TypeScript, Distributed DBs' },
    ],
  },
  {
    id: 'bca',
    name: 'Bachelor of Computer Applications (BCA)',
    shortName: 'BCA',
    duration: '3 Years',
    department: 'Computer Applications',
    description: 'Core programming, software development, cloud databases, and web architectures.',
    badgeColor: 'bg-indigo-500/10 text-indigo-700 border-indigo-200',
    iconName: 'Code',
    baseTuition: 3200,
    creditsPerSemester: 20,
    specializationTracks: [
      { id: 'web_mobile', name: 'Web & Mobile App Engineering', badge: 'AppDev', focus: 'Flutter, React Native, REST APIs' },
      { id: 'database_admin', name: 'Database & Cloud Architectures', badge: 'Database', focus: 'PostgreSQL, NoSQL, Cloud Storage' },
      { id: 'ui_ux_frontend', name: 'Frontend & UI Engineering', badge: 'UI/UX', focus: 'Modern JavaScript, Design Systems' },
    ],
  },
  {
    id: 'bsc',
    name: 'Bachelor of Science in Computer Science (B.Sc CS)',
    shortName: 'B.Sc',
    duration: '3 Years',
    department: 'Pure & Applied Sciences',
    description: 'Mathematical foundations, data structures, algorithm design, and scientific computing.',
    badgeColor: 'bg-emerald-500/10 text-emerald-700 border-emerald-200',
    iconName: 'GraduationCap',
    baseTuition: 2800,
    creditsPerSemester: 18,
    specializationTracks: [
      { id: 'data_science', name: 'Statistical Data Science', badge: 'Data Science', focus: 'R, Python, Predictive Modeling' },
      { id: 'computational_math', name: 'Computational Mathematics', badge: 'Math', focus: 'Numerical Analysis, Cryptographic Algorithms' },
      { id: 'bioinformatics', name: 'Bioinformatics & Bio-Computing', badge: 'BioTech', focus: 'Genomic Data, Molecular Modeling' },
    ],
  },
  {
    id: 'mca',
    name: 'Master of Computer Applications (MCA)',
    shortName: 'MCA',
    duration: '2 Years',
    department: 'Postgraduate Studies',
    description: 'Advanced enterprise software engineering, distributed systems, and machine intelligence.',
    badgeColor: 'bg-purple-500/10 text-purple-700 border-purple-200',
    iconName: 'Layers',
    baseTuition: 3800,
    creditsPerSemester: 24,
    specializationTracks: [
      { id: 'cloud_native', name: 'Cloud Native Enterprise Architecture', badge: 'Cloud Native', focus: 'Distributed Consensus, High-Scale APIs' },
      { id: 'ai_systems', name: 'Applied AI & Neural Engineering', badge: 'AI Systems', focus: 'Generative AI, Reinforcement Learning' },
    ],
  },
  {
    id: 'mtech',
    name: 'Master of Technology (M.Tech)',
    shortName: 'M.Tech',
    duration: '2 Years',
    department: 'Engineering Research',
    description: 'Advanced specialization in Cyber Security, Embedded Systems, and AI Research.',
    badgeColor: 'bg-amber-500/10 text-amber-700 border-amber-200',
    iconName: 'Terminal',
    baseTuition: 4900,
    creditsPerSemester: 24,
    specializationTracks: [
      { id: 'ai_research', name: 'Autonomous Robotics & AI', badge: 'Robotics', focus: 'Edge Computing, SLAM, Sensor Fusion' },
      { id: 'advanced_security', name: 'Zero Trust & Cryptographic Security', badge: 'Zero Trust', focus: 'Quantum Cryptography, Threat Modeling' },
    ],
  },
];

export interface CurrencyConfig {
  code: 'USD' | 'EUR' | 'GBP' | 'INR' | 'CAD';
  symbol: string;
  rate: number; // 1 USD = rate
  label: string;
}

export const CURRENCY_RATES: CurrencyConfig[] = [
  { code: 'USD', symbol: '$', rate: 1.0, label: 'USD ($)' },
  { code: 'EUR', symbol: '€', rate: 0.92, label: 'EUR (€)' },
  { code: 'GBP', symbol: '£', rate: 0.79, label: 'GBP (£)' },
  { code: 'INR', symbol: '₹', rate: 83.5, label: 'INR (₹)' },
  { code: 'CAD', symbol: 'CA$', rate: 1.36, label: 'CAD (CA$)' },
];

export interface DormTierOption {
  id: 'none' | 'shared_4' | 'deluxe_2' | 'single_studio';
  name: string;
  costUsd: number;
  description: string;
}

export const DORM_TIERS: DormTierOption[] = [
  { id: 'none', name: 'Day Scholar (Off-Campus)', costUsd: 0, description: 'Commuter student; no campus dormitory fee' },
  { id: 'shared_4', name: 'Standard Quad Hall (4-Bed)', costUsd: 850, description: 'Shared suite, high-speed Wi-Fi & study desk' },
  { id: 'deluxe_2', name: 'Deluxe Twin Suite (2-Bed)', costUsd: 1250, description: 'Semi-private bathroom, AC & lounge access' },
  { id: 'single_studio', name: 'Executive Single Studio (1-Bed)', costUsd: 1850, description: 'Private en-suite bath, balcony, quiet floor' },
];

export interface MealPlanOption {
  id: 'none' | 'flex_10' | 'unlimited';
  name: string;
  costUsd: number;
  description: string;
}

export const MEAL_PLANS: MealPlanOption[] = [
  { id: 'none', name: 'No Dining Plan', costUsd: 0, description: 'Self-catering or individual dining hall purchases' },
  { id: 'flex_10', name: 'Flex 10 Meals / Week', costUsd: 550, description: '10 cafeteria buffet meals weekly + $100 dining credits' },
  { id: 'unlimited', name: 'Unlimited 7-Day All-Access', costUsd: 950, description: 'Breakfast, lunch, and dinner buffet 7 days a week' },
];

export interface PaymentPlanOption {
  id: 'full' | 'installments_2' | 'installments_4';
  name: string;
  discountRate: number; // e.g. 0.05 for 5% off
  installmentsCount: number;
  description: string;
  badge: string;
}

export const PAYMENT_PLANS: PaymentPlanOption[] = [
  {
    id: 'full',
    name: 'One-Time Full Payment',
    discountRate: 0.05,
    installmentsCount: 1,
    description: 'Pay entire semester upfront & receive an instant 5% tuition rebate',
    badge: '5% Early Rebate',
  },
  {
    id: 'installments_2',
    name: '2-Phase Split (50% / 50%)',
    discountRate: 0,
    installmentsCount: 2,
    description: '50% due upon enrollment, 50% at semester midterm (Week 8)',
    badge: 'Standard 2-Split',
  },
  {
    id: 'installments_4',
    name: '4-Month Flexible Plan',
    discountRate: 0,
    installmentsCount: 4,
    description: 'Divided into 4 equal monthly installments with zero interest',
    badge: '0% Interest Monthly',
  },
];

export const SCHOLARSHIP_TIERS = [
  { id: 'none', label: 'Standard Enrollment', discountPercent: 0, description: 'No scholarship applied' },
  { id: 'dean', label: "Dean's Merit Fellowship", discountPercent: 15, description: 'Awarded for GPA > 3.7 / 85%+ in qualifying exams' },
  { id: 'stem', label: 'STEM & Innovation Grant', discountPercent: 25, description: 'Recognizing published research, robotics or coding olympiads' },
  { id: 'presidential', label: 'Presidential Full Academic Honor', discountPercent: 50, description: 'Top 1% rank in national entrance examinations' },
];

export const ACADEMIC_CALENDAR_EVENTS = [
  {
    date: 'Aug 15 – Sep 15, 2026',
    title: 'Candidate Online Portal Registration',
    status: 'In Progress',
    desc: 'Submission of student credentials, program selection, and digital proof uploads.',
    tag: 'Admissions',
  },
  {
    date: 'Sep 20, 2026',
    title: 'Verification of Academic Transcripts',
    status: 'Upcoming',
    desc: 'Automated and registrar desk cross-referencing of school diplomas and identity cards.',
    tag: 'Verification',
  },
  {
    date: 'Sep 25, 2026',
    title: 'Campus Orientation & Induction Gala',
    status: 'Upcoming',
    desc: 'Dean’s welcoming address, faculty introductions, and smartcard badge collection.',
    tag: 'Campus Life',
  },
  {
    date: 'Oct 01, 2026',
    title: 'Commencement of Semester Lectures',
    status: 'Upcoming',
    desc: 'Formal start of the Fall 2026 academic timetable and laboratory modules.',
    tag: 'Academics',
  },
  {
    date: 'Oct 10, 2026',
    title: 'Hostel & Residence Key Distribution',
    status: 'Upcoming',
    desc: 'Dorm check-in and room assignments for out-of-state candidates.',
    tag: 'Housing',
  },
  {
    date: 'Nov 18 – Nov 24, 2026',
    title: 'Mid-Semester Examinations (Phase I)',
    status: 'Scheduled',
    desc: 'Continuous academic assessment across all enrolled departments.',
    tag: 'Exams',
  },
];

export const ADMISSION_FAQS = [
  {
    q: 'Can I modify my registered course after submission?',
    a: 'Yes! Course amendments can be requested directly through the Student Records modal using the "Edit Student" tool, or by raising an amendment request prior to September 20.',
  },
  {
    q: 'How do I obtain the physical university RFID smartcard?',
    a: 'Upon successful online registration, your verified digital credential is generated instantly. You can collect your NFC-chipped physical card at the Registrar Hall on Orientation Day (Sep 25).',
  },
  {
    q: 'What file formats are accepted for academic document proofs?',
    a: 'The portal supports high-resolution PDF, JPG, and PNG documents up to 10MB each. Scans must be crisp and legible.',
  },
  {
    q: 'How does the merit scholarship discount get applied?',
    a: 'The calculated waiver percentage is automatically deducted from your semester invoice and reflected on your Official Certificate of Admission.',
  },
  {
    q: 'Is my portal draft automatically saved?',
    a: 'Yes! The portal features continuous local auto-saving. If your session is interrupted or refreshed, your entered inputs remain intact.',
  },
];

export const PRESET_SKILLS = [
  'HTML',
  'CSS',
  'JavaScript',
  'TypeScript',
  'React',
  'Node.js',
  'Python',
  'Java',
  'C++',
  'SQL',
  'Git',
  'Docker',
  'AWS',
  'UI/UX Design',
];

export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export const SAMPLE_STUDENTS = [
  {
    id: 'std_demo_1',
    registrationNumber: 'REG-2026-8942',
    fullName: 'Alexander Wright',
    email: 'alex.wright@university.edu',
    password: 'SecurePassword123!',
    phone: '+1 (555) 234-5678',
    dateOfBirth: '2004-05-14',
    gender: 'Male' as const,
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Git', 'Docker'],
    course: 'B.Tech',
    address: '42 Campus Boulevard, North Quad Dorm 4B, Silicon Valley, CA 94025',
    bloodGroup: 'O+',
    guardianName: 'Robert Wright',
    guardianPhone: '+1 (555) 300-1122',
    registrationDate: '2026-08-25',
    status: 'Verified' as const,
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    idCardTheme: 'navy' as IDCardTheme,
  },
  {
    id: 'std_demo_2',
    registrationNumber: 'REG-2026-6719',
    fullName: 'Sophia Chen',
    email: 'sophia.chen@techinst.edu',
    password: 'Password@9876',
    phone: '+1 (555) 876-5432',
    dateOfBirth: '2003-11-28',
    gender: 'Female' as const,
    skills: ['JavaScript', 'Python', 'SQL', 'TypeScript', 'AWS'],
    course: 'MCA',
    address: '108 Innovation Way, Suite 302, Seattle, WA 98101',
    bloodGroup: 'A+',
    guardianName: 'Mei Chen',
    guardianPhone: '+1 (555) 789-0011',
    registrationDate: '2026-08-28',
    status: 'Active' as const,
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    idCardTheme: 'cyber' as IDCardTheme,
  },
  {
    id: 'std_demo_3',
    registrationNumber: 'REG-2026-4120',
    fullName: 'Marcus Aurelius Vance',
    email: 'marcus.vance@techinst.edu',
    password: 'SecurePass#2026',
    phone: '+1 (555) 432-8901',
    dateOfBirth: '2004-02-19',
    gender: 'Male' as const,
    skills: ['C++', 'Python', 'Git', 'Linux'],
    course: 'B.Sc',
    address: '88 Cyber Hub Drive, West Campus Apt 12, Austin, TX 78701',
    bloodGroup: 'B+',
    guardianName: 'Julia Vance',
    guardianPhone: '+1 (555) 432-0000',
    registrationDate: '2026-08-29',
    status: 'Verified' as const,
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    idCardTheme: 'gold' as IDCardTheme,
  },
  {
    id: 'std_demo_4',
    registrationNumber: 'REG-2026-9051',
    fullName: 'Priya Patel',
    email: 'priya.patel@university.edu',
    password: 'PassPriya@2026',
    phone: '+1 (555) 901-2345',
    dateOfBirth: '2005-07-03',
    gender: 'Female' as const,
    skills: ['HTML', 'CSS', 'JavaScript', 'UI/UX Design', 'React'],
    course: 'BCA',
    address: '500 Tech Lane, Apt 8C, San Jose, CA 95112',
    bloodGroup: 'O-',
    guardianName: 'Deepak Patel',
    guardianPhone: '+1 (555) 901-0000',
    registrationDate: '2026-08-30',
    status: 'Verified' as const,
    photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    idCardTheme: 'emerald' as IDCardTheme,
  },
];

export const PORTAL_BACKGROUND_THEMES: BackgroundThemeOption[] = [
  {
    id: 'slate-pearl',
    name: 'Slate Pearl',
    dotColor: 'bg-slate-500',
    gradientClass: 'bg-gradient-to-br from-slate-200 via-slate-100 to-zinc-200',
    headerBgClass: 'bg-white/95 backdrop-blur-md border-slate-300',
    footerBgClass: 'bg-white/80 border-slate-300',
    badgeLabel: 'Default Modern',
  },
  {
    id: 'warm-ivory',
    name: 'Warm Ivory',
    dotColor: 'bg-amber-600',
    gradientClass: 'bg-gradient-to-br from-amber-100/90 via-[#faf7f0] to-[#ece5d8]',
    headerBgClass: 'bg-[#fffefc]/95 backdrop-blur-md border-amber-200/80',
    footerBgClass: 'bg-[#fffefc]/80 border-amber-200/70',
    badgeLabel: 'Ivy Academic',
  },
  {
    id: 'nordic-ice',
    name: 'Nordic Ice',
    dotColor: 'bg-sky-500',
    gradientClass: 'bg-gradient-to-br from-sky-100 via-blue-50/70 to-indigo-100/80',
    headerBgClass: 'bg-white/95 backdrop-blur-md border-blue-200',
    footerBgClass: 'bg-white/80 border-blue-200',
    badgeLabel: 'Glacial Calm',
  },
  {
    id: 'emerald-campus',
    name: 'Campus Sage',
    dotColor: 'bg-emerald-600',
    gradientClass: 'bg-gradient-to-br from-emerald-100/90 via-teal-50/60 to-stone-100',
    headerBgClass: 'bg-white/95 backdrop-blur-md border-emerald-200',
    footerBgClass: 'bg-white/80 border-emerald-200',
    badgeLabel: 'Collegiate Botanical',
  },
  {
    id: 'sunset-amber',
    name: 'Sunset Sand',
    dotColor: 'bg-orange-500',
    gradientClass: 'bg-gradient-to-br from-orange-100/90 via-rose-50/50 to-amber-100/80',
    headerBgClass: 'bg-white/95 backdrop-blur-md border-orange-200',
    footerBgClass: 'bg-white/80 border-orange-200',
    badgeLabel: 'Warm Horizon',
  },
  {
    id: 'royal-navy',
    name: 'Midnight Executive',
    dotColor: 'bg-indigo-900',
    gradientClass: 'bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 text-slate-100',
    headerBgClass: 'bg-slate-900/95 backdrop-blur-md border-slate-800 text-slate-100',
    footerBgClass: 'bg-slate-900/90 border-slate-800 text-slate-400',
    badgeLabel: 'Night Mode',
  },
];

