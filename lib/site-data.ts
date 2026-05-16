import {
  Brain,
  Briefcase,
  Code2,
  Cpu,
  Globe2,
  GraduationCap,
  Lightbulb,
  Palette,
  Scale,
  Sparkles,
  Users,
  Wrench,
  BookOpen,
  Rocket,
  Target,
  FlaskConical,
  Handshake,
  Building2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const siteConfig = {
  name: "NovaVerse University",
  shortName: "NovaVerse",
  tagline: "Where Innovation Meets Ambition",
  description:
    "NovaVerse University is a next-generation institution shaping leaders through whole-brain learning, industry partnerships, and a vibrant startup culture.",
  url: "https://novaverse.edu",
  email: "hello@novaverse.edu",
  phone: "+1 (800) 555-0199",
  address: "1200 Aurora Boulevard, San Francisco, CA 94107",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Features", href: "#features" },
  { label: "Campus", href: "#campus" },
  { label: "FAQ", href: "#faq" },
];

export const heroStats = [
  { value: "50+", label: "Programs" },
  { value: "10K+", label: "Students" },
  { value: "100+", label: "Recruiters" },
];

export const trustedCompanies = [
  "Google",
  "Microsoft",
  "Amazon",
  "Meta",
  "Apple",
  "Tesla",
  "Adobe",
  "IBM",
  "Oracle",
  "NVIDIA",
  "Stripe",
  "Spotify",
];

export const aboutHighlights = [
  "NAAC A+ accredited with global academic partnerships",
  "Industry-integrated curriculum updated every semester",
  "Dedicated innovation labs and maker spaces on campus",
  "95% placement rate across flagship programs",
];

export type Program = {
  title: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
};

export const programs: Program[] = [
  {
    title: "Engineering",
    description:
      "Build tomorrow's infrastructure with hands-on labs, capstone projects, and mentorship from leading engineers.",
    icon: Wrench,
    gradient: "from-violet-500/20 to-blue-500/20",
  },
  {
    title: "AI & Data Science",
    description:
      "Master machine learning, neural networks, and ethical AI through real-world datasets and research sprints.",
    icon: Cpu,
    gradient: "from-purple-500/20 to-fuchsia-500/20",
  },
  {
    title: "Business",
    description:
      "Develop strategic leadership skills with case studies, venture simulations, and executive guest lectures.",
    icon: Briefcase,
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  {
    title: "Law",
    description:
      "Navigate complex legal frameworks with moot courts, policy clinics, and interdisciplinary legal tech labs.",
    icon: Scale,
    gradient: "from-indigo-500/20 to-violet-500/20",
  },
  {
    title: "Design",
    description:
      "Craft human-centered experiences across UX, product design, and visual storytelling in studio environments.",
    icon: Palette,
    gradient: "from-pink-500/20 to-rose-500/20",
  },
  {
    title: "Computer Science",
    description:
      "From systems programming to cloud architecture—code your path with hackathons and open-source contributions.",
    icon: Code2,
    gradient: "from-sky-500/20 to-indigo-500/20",
  },
];

export type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const features: Feature[] = [
  {
    title: "Industry Mentorship",
    description:
      "One-on-one guidance from professionals at top companies throughout your academic journey.",
    icon: Handshake,
  },
  {
    title: "Live Projects",
    description:
      "Work on real client briefs and ship production-ready solutions before graduation.",
    icon: Rocket,
  },
  {
    title: "Career Support",
    description:
      "Personalized coaching, mock interviews, and portfolio reviews from dedicated career advisors.",
    icon: Target,
  },
  {
    title: "Global Exposure",
    description:
      "Semester exchanges, international conferences, and cross-cultural collaboration programs.",
    icon: Globe2,
  },
  {
    title: "Innovation Labs",
    description:
      "Access cutting-edge equipment in robotics, biotech, AR/VR, and sustainable energy research.",
    icon: FlaskConical,
  },
  {
    title: "Placement Assistance",
    description:
      "Dedicated placement cell connecting you with 100+ recruiters and startup hiring partners.",
    icon: Building2,
  },
];

export type BentoItem = {
  title: string;
  description: string;
  icon: LucideIcon;
  className: string;
  featured?: boolean;
};

export const bentoItems: BentoItem[] = [
  {
    title: "Whole Brain Learning",
    description:
      "Integrate analytical thinking with creativity through our proprietary dual-hemisphere pedagogy.",
    icon: Brain,
    className: "md:col-span-2 md:row-span-2",
    featured: true,
  },
  {
    title: "Practical Education",
    description: "Learn by doing—every course includes labs, workshops, and field immersions.",
    icon: BookOpen,
    className: "md:col-span-1",
  },
  {
    title: "Expert Faculty",
    description: "Professors who are practitioners—PhDs, founders, and industry veterans.",
    icon: GraduationCap,
    className: "md:col-span-1",
  },
  {
    title: "Innovation",
    description: "Patent support, incubation grants, and annual demo days for student ventures.",
    icon: Lightbulb,
    className: "md:col-span-1",
  },
  {
    title: "Student Communities",
    description: "50+ clubs spanning tech, arts, entrepreneurship, and social impact.",
    icon: Users,
    className: "md:col-span-1",
  },
  {
    title: "Startup Culture",
    description: "Co-working spaces, seed funding, and alumni networks that fuel your ideas.",
    icon: Sparkles,
    className: "md:col-span-2",
  },
];

export type Testimonial = {
  name: string;
  role: string;
  program: string;
  quote: string;
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Priya Sharma",
    role: "Software Engineer @ Stripe",
    program: "Computer Science '24",
    quote:
      "NovaVerse didn't just teach me to code—it taught me to think like a builder. The live projects and mentorship were game-changers for my career.",
    avatar: "PS",
  },
  {
    name: "Marcus Chen",
    role: "Product Designer @ Figma",
    program: "Design '23",
    quote:
      "The studio culture here rivals top design schools globally. I left with a portfolio that opened doors I never imagined.",
    avatar: "MC",
  },
  {
    name: "Elena Rodriguez",
    role: "Founder, GreenTech Labs",
    program: "Engineering '22",
    quote:
      "From innovation lab to my own startup—the incubation program and faculty support made my entrepreneurial dream a reality.",
    avatar: "ER",
  },
  {
    name: "James Okonkwo",
    role: "Data Scientist @ Amazon",
    program: "AI & Data Science '24",
    quote:
      "Research sprints with real datasets prepared me for industry challenges from day one. The faculty genuinely invest in your growth.",
    avatar: "JO",
  },
];

export type CampusCard = {
  title: string;
  description: string;
  image: string;
  tag: string;
};

export const campusCards: CampusCard[] = [
  {
    title: "Annual Tech Summit",
    description: "3-day festival of hackathons, keynotes, and startup showcases.",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    tag: "Events",
  },
  {
    title: "Quantum Computing Lab",
    description: "State-of-the-art facility for next-gen computing research.",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
    tag: "Innovation",
  },
  {
    title: "Campus Life",
    description: "Vibrant residences, clubs, and wellness programs 24/7.",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
    tag: "Student Life",
  },
  {
    title: "Design Studio",
    description: "Collaborative spaces with pro-grade tools and mentors.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    tag: "Creative",
  },
  {
    title: "Sports & Recreation",
    description: "Olympic-grade facilities and inter-university championships.",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80",
    tag: "Athletics",
  },
  {
    title: "Global Exchange",
    description: "Partner universities across 30 countries.",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80",
    tag: "International",
  },
];

export const faqItems = [
  {
    question: "What are the admission requirements?",
    answer:
      "Applicants need a high school diploma or equivalent with a minimum 3.0 GPA. We also consider entrance exam scores, personal statements, and extracurricular achievements. International students should submit English proficiency test results.",
  },
  {
    question: "Are scholarships available?",
    answer:
      "Yes. NovaVerse offers merit-based scholarships covering up to 100% tuition, need-based financial aid, and specialized grants for research, athletics, and entrepreneurship. Apply during the admission process.",
  },
  {
    question: "Can I visit the campus before applying?",
    answer:
      "Absolutely. We host guided campus tours every week, virtual open houses monthly, and special preview days for prospective students. Book your visit through our admissions portal.",
  },
  {
    question: "What is the student-to-faculty ratio?",
    answer:
      "Our average ratio is 12:1, ensuring personalized attention. Small cohort sizes in labs and seminars foster deep engagement with faculty and peers.",
  },
  {
    question: "Do you offer online or hybrid programs?",
    answer:
      "Select certificate and executive programs are available online. Most undergraduate and flagship graduate programs are full-time on campus to maximize hands-on learning.",
  },
  {
    question: "How does placement support work?",
    answer:
      "Our career cell begins engagement from year one with resume workshops, internship placements, and recruiter connections. Final-year students receive dedicated placement coaching and on-campus hiring drives.",
  },
];

export const footerLinks = {
  academics: [
    { label: "Programs", href: "#programs" },
    { label: "Admissions", href: "#cta" },
    { label: "Scholarships", href: "#faq" },
    { label: "Research", href: "#features" },
  ],
  campus: [
    { label: "Campus Life", href: "#campus" },
    { label: "Housing", href: "#campus" },
    { label: "Events", href: "#campus" },
    { label: "Library", href: "#about" },
  ],
  connect: [
    { label: "Contact", href: "#cta" },
    { label: "Alumni", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
  ],
};

export const socialLinks = [
  { label: "Twitter", href: "https://twitter.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "YouTube", href: "https://youtube.com" },
];
