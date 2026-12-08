// ─── Portfolio Data ──────────────────────────────────────────────────────────
// All personal information, projects, skills, and contact details in one place.
// Replace placeholder values with your real information before deploying.

export type SocialIconName = "github" | "linkedin";

export type SkillIconName =
  | "html5"
  | "css3"
  | "javascript"
  | "typescript"
  | "react"
  | "nextjs"
  | "tailwind"
  | "daisyui"
  | "heroui"
  | "shadcn"
  | "git"
  | "github"
  | "vscode"
  | "antigravity"
  | "python"
  | "mongodb"
  | "nodejs"
  | "express"
  | "restapi"
  | "betterauth";

export interface SocialLink {
  name: string;
  url: string | null;
  icon: SocialIconName;
  placeholder?: string;
}

export interface Skill {
  name: string;
  icon: SkillIconName;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface Project {
  slug: string;
  title: string;
  titleBangla?: string;
  description: string;
  longDescription: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string | null;
  serverGithubUrl?: string | null;
  image: string;
  features: ProjectFeature[];
  challenges: string[];
  futureImprovements: string[];
  detailsAreDraft: boolean;
}

export interface EducationEntry {
  institution: string;
  degree: string;
  period: string;
  description?: string;
}

interface PersonalInfo {
  name: string;
  firstName: string;
  profession: string;
  tagline: string;
  heroIntro: string;
  aboutText: string[];
  profileImage: string;
  resumeUrl: string | null;
  resumePlaceholder: string;
}

interface ContactInfo {
  email: string | null;
  emailPlaceholder: string;
  phone: string | null;
  phonePlaceholder: string;
  whatsapp: string | null;
  whatsappPlaceholder: string;
  location: string;
}

// ─── Personal Info ───────────────────────────────────────────────────────────
export const personalInfo: PersonalInfo = {
    name: "Wazida Momtaz Esha",
    firstName: "Wazida",
    profession: "Junior MERN Stack Developer",
    tagline: "Building Modern & User-Friendly Web Experiences",
    heroIntro: "I'm passionate about building responsive, accessible, and user-friendly web applications. I enjoy turning ideas into clean digital experiences, from polished frontend interfaces to reliable backend APIs.",
    aboutText: [
        "Hi! I'm Wazida, a Junior MERN Stack Developer. My programming journey has grown into an interest in building modern websites, interactive web applications, and the backend services that power them.",
        "I enjoy creating responsive user interfaces, building REST APIs, solving coding problems, exploring new technologies, and turning creative ideas into functional products.",
        "I'm continuously improving my skills in JavaScript, React, Next.js, TypeScript, Node.js, Express.js, MongoDB, and modern styling techniques. My long-term goal is to grow into a well-rounded full-stack developer and build useful digital experiences.",
        "Outside programming, I enjoy exploring creative ideas and technology, as well as drawing and painting.",
    ],
    profileImage: "/images/me-1.jpeg",
    resumeUrl: "/images/projects/wazida's-resume.pdf",
    resumePlaceholder: "/images/projects/wazida's-resume.pdf",
};
// ─── Social Links ────────────────────────────────────────────────────────────
// TODO: Replace placeholder URLs with your real profile links.
export const socialLinks: SocialLink[] = [
    {
        name: "GitHub",
        url: "https://github.com/Wazida-in-code",
        icon: "github",
    },
    {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/wazida-momtaz-esha2712",
        icon: "linkedin",
        placeholder: "Add your LinkedIn profile URL in src/data/portfolio.ts",
    },
];
// ─── Contact Info ────────────────────────────────────────────────────────────
// These three fields are the live values used to build the contact links
// (mailto:, tel:, https://wa.me/). Set a field to null to disable its link —
// the card then falls back to the *Placeholder text and renders disabled.
// Phone/WhatsApp need the country code, e.g. "+8801635676282".
export const contactInfo: ContactInfo = {
    email: "wazidamomtazesha@gmail.com",
    emailPlaceholder: "wazidamomtazesha@gmail.com",
    phone: "+8801635-676282",
    phonePlaceholder: "+8801635-676282",
    whatsapp: "+8801635-676282",
    whatsappPlaceholder: "+8801635-676282",
    location: "Chattogram, Bangladesh",
};
// ─── Education ───────────────────────────────────────────────────────────────
export const education: EducationEntry[] = [
    {
        institution: "Chattogram Polytechnic Institute",
        degree: "Diploma in Computer Science & Technology",
        period: "2025 — Present",
        description: "Currently pursuing a Diploma in Computer Science & Technology, building a strong foundation in programming, data structures, and modern web development.",
    },
];
// ─── Skills ──────────────────────────────────────────────────────────────────
export const skillCategories: SkillCategory[] = [
    {
        title: "Frontend Development",
        skills: [
            { name: "HTML5", icon: "html5" },
            { name: "CSS3", icon: "css3" },
            { name: "JavaScript", icon: "javascript" },
            { name: "TypeScript", icon: "typescript" },
            { name: "React", icon: "react" },
            { name: "Next.js", icon: "nextjs" },
            { name: "Tailwind CSS", icon: "tailwind" },
            { name: "DaisyUI", icon: "daisyui" },
            { name: "Hero UI", icon: "heroui" },
            { name: "shadcn", icon: "shadcn" },
        ],
    },
    {
        title: "Backend Development",
        skills: [
            { name: "Node.js", icon: "nodejs" },
            { name: "Express.js", icon: "express" },
            { name: "MongoDB", icon: "mongodb" },
            { name: "REST APIs", icon: "restapi" },
            { name: "Better Auth", icon: "betterauth" },
        ],
    },
    {
        title: "Tools",
        skills: [
            { name: "Git", icon: "git" },
            { name: "GitHub", icon: "github" },
            { name: "Visual Studio Code", icon: "vscode" },
            { name: "Antigravity AI", icon: "antigravity" },
        ],
    },
    {
        title: "Additional Knowledge",
        skills: [
            { name: "Python", icon: "python" },
            { name: "MongoDB", icon: "mongodb" },
        ],
    },
];
// ─── Projects ────────────────────────────────────────────────────────────────
export const projects: Project[] = [
    {
        slug: "booknook",
        title: "BookNook",
        description: "A cozy full-stack online library where readers can discover books, add and manage their own collection, borrow titles with return dates, and track their reading journey.",
        longDescription: "A cozy full-stack online library where readers can discover books, add and manage their own collection, borrow titles with return dates, and track their reading journey.",
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Better Auth"],
        liveUrl: "https://booknook-virid.vercel.app/",
        githubUrl: "https://github.com/Wazida-in-code/BookNook-Client",
        serverGithubUrl: "https://github.com/Wazida-in-code/BookNook-Server",
        image: "/images/BookNook.png",
        features: [
            {
                title: "Explore Books & Categories",
                description: "Browse the library by category and open detailed pages for each book.",
            },
            {
                title: "Add & Manage Books",
                description: "Authenticated readers can contribute new books and edit or delete their own additions.",
            },
            {
                title: "Borrow & Return",
                description: "Borrow available books with specific borrowing and return dates, then mark them as returned.",
            },
            {
                title: "Track My Borrows",
                description: "Follow the status of every borrowed book from a dedicated My Borrows page.",
            },
            {
                title: "Secure Authentication",
                description: "Sign up and sign in with Better Auth to keep a personal library and borrowing history.",
            },
            {
                title: "Responsive Interface",
                description: "A warm, bookish design that stays clear and usable on mobile, tablet, and desktop.",
            },
        ],
        // TODO: Review and edit these draft challenge/improvement descriptions
        challenges: [
            "Coordinating authentication and borrow state between the Next.js client and a separate Express API.",
            "Keeping book availability accurate as books are added, borrowed, returned, edited, and deleted.",
            "Designing a cozy library interface that stays readable and responsive across every device.",
        ],
        futureImprovements: [
            "Add search and advanced filtering across the full book catalog.",
            "Send reminders before borrowed books are due.",
            "Allow readers to write and rate their own reviews.",
            "Add reading lists and recommendations based on borrowing history.",
        ],
        detailsAreDraft: true,
    },
    {
        slug: "mentorlagbe",
        title: "MentorLagbe",
        titleBangla: "মেন্টর লাগবে",
        description: "A full-stack online tutoring platform that connects students with qualified tutors — covering tuition discovery, applications, admin approval, and secure Stripe payments.",
        longDescription: "A full-stack online tutoring platform designed to connect students with qualified tutors. Students can explore tuition opportunities, apply with their preferred schedules, track application status, and pay securely through Stripe, while tutors publish and manage tuition posts and administrators moderate users, posts, and transactions from a dedicated dashboard.",
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Node.js", "Express", "MongoDB", "Better Auth", "Stripe"],
        liveUrl: "https://mentorlagbe-omega.vercel.app/",
        githubUrl: "https://github.com/Wazida-in-code/MentorLagbe-client",
        serverGithubUrl: "https://github.com/Wazida-in-code/MentorLagbe-server",
        image: "/images/MentorLagbe.png",
        features: [
            {
                title: "Tuition Discovery & Search",
                description: "Students browse available tuition opportunities and filter them by subject, location, and schedule preferences.",
            },
            {
                title: "Applications & Status Tracking",
                description: "Students apply for tuitions with preferred schedules and personal notes, then follow every application's progress.",
            },
            {
                title: "Secure Stripe Payments",
                description: "Payments are handled through Stripe Checkout, with a full transaction history for each student.",
            },
            {
                title: "Tutor Dashboard",
                description: "Tutors create, publish, edit, activate, or close tuition posts and review incoming student applications.",
            },
            {
                title: "Admin Moderation",
                description: "Administrators manage registered users, approve or reject tuition posts, and monitor platform transactions and statistics.",
            },
            {
                title: "Modern Auth & UI",
                description: "Better Auth secures student, tutor, and admin roles behind a responsive interface built with shadcn/ui and Tailwind CSS.",
            },
        ],
        // TODO: Review and edit these draft challenge/improvement descriptions
        challenges: [
            "Coordinating three roles (student, tutor, and admin) with different permissions across a Next.js client and an Express API.",
            "Integrating Stripe Checkout and keeping payment and transaction records consistent with application state.",
            "Designing separate dashboards for tutors and admins without duplicating UI logic or losing clarity.",
        ],
        futureImprovements: [
            "Add real-time notifications for application status changes.",
            "Add in-app messaging between students and tutors.",
            "Show tutor reviews and ratings to help students choose.",
            "Build a tuition recommendation system based on search and application history.",
        ],
        detailsAreDraft: true,
    },
    {
        slug: "bazardor",
        title: "BazarDor",
        titleBangla: "বাজার দর",
        description: "A web application designed to help users explore daily market prices in Bangladesh, browse products by category, sort prices, and compare market prices through a responsive interface.",
        longDescription: "A web application designed to help users explore daily market prices in Bangladesh, browse products by category, sort prices, and compare market prices through a responsive interface.",
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        liveUrl: "https://bazardor-orcin.vercel.app/",
        githubUrl: "https://github.com/Wazida-in-code/bazardor",
        image: "/images/bazardor.png",
        features: [
            {
                title: "Category-Based Browsing",
                description: "Browse products organized into intuitive categories for quick access.",
            },
            {
                title: "Price Sorting & Filtering",
                description: "Sort products by price and filter by category to find the best deals.",
            },
            {
                title: "Market Price Comparison",
                description: "Compare prices across different markets to make informed purchasing decisions.",
            },
            {
                title: "Responsive Design",
                description: "Fully responsive interface that works seamlessly on mobile, tablet, and desktop.",
            },
        ],
        // TODO: Review and edit these draft challenge/improvement descriptions
        challenges: [
            "Designing an intuitive interface for browsing and comparing large sets of market price data.",
            "Implementing efficient client-side filtering and sorting for a smooth user experience.",
            "Creating a responsive layout that presents price data clearly across all device sizes.",
        ],
        futureImprovements: [
            "Add real-time price update notifications.",
            "Implement user accounts for saving favorite products and markets.",
            "Add price history charts to visualize trends over time.",
            "Integrate a location-based feature to show nearby markets.",
        ],
        detailsAreDraft: true,
    },
    {
        slug: "bangla-news",
        title: "Bangla News",
        description: "A Bengali-language news portal featuring headlines, featured stories, and category-based news in a clean and organized interface.",
        longDescription: "A Bengali-language news portal featuring headlines, featured stories, and category-based news in a clean and organized interface.",
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        liveUrl: "https://bangla-news-wfbr.vercel.app/",
        githubUrl: "https://github.com/wazida-in-code/bangla-news",
        image: "/images/Bangla-News.png",
        features: [
            {
                title: "Headline Display",
                description: "Prominent headline section showcasing the most important news stories.",
            },
            {
                title: "Featured Stories",
                description: "Curated featured stories section highlighting significant articles.",
            },
            {
                title: "Category Navigation",
                description: "Browse news organized by categories such as politics, sports, technology, and more.",
            },
            {
                title: "Clean Interface",
                description: "Minimalist design focused on readability and easy content consumption.",
            },
        ],
        // TODO: Review and edit these draft challenge/improvement descriptions
        challenges: [
            "Designing a layout that supports Bengali typography and right reading patterns.",
            "Organizing diverse news content into a clean, navigable structure.",
            "Ensuring fast page loads while displaying rich news content with images.",
        ],
        futureImprovements: [
            "Add a search functionality for finding specific news articles.",
            "Implement a dark mode for comfortable reading at night.",
            "Add bookmarking feature for saving articles to read later.",
            "Integrate a commenting system for reader engagement.",
        ],
        detailsAreDraft: true,
    },
    {
        slug: "fitness-log",
        title: "Fitness Log",
        description: "A workout tracking web application for exploring exercises, organizing workout plans, and viewing fitness information through an interactive interface.",
        longDescription: "A workout tracking web application for exploring exercises, organizing workout plans, and viewing fitness information through an interactive interface.",
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "DaisyUI"],
        liveUrl: "https://fitness-log-514m.vercel.app/",
        githubUrl: "https://github.com/Wazida-in-code/Fitness-log",
        image: "/images/fitt-log.png",
        features: [
            {
                title: "Exercise Library",
                description: "Comprehensive library of exercises with detailed descriptions and categories.",
            },
            {
                title: "Workout Planning",
                description: "Create and organize custom workout plans tailored to personal fitness goals.",
            },
            {
                title: "Interactive Interface",
                description: "Engaging and intuitive UI built with DaisyUI for a polished user experience.",
            },
            {
                title: "Fitness Information",
                description: "Access detailed fitness information and exercise guides.",
            },
        ],
        // TODO: Review and edit these draft challenge/improvement descriptions
        challenges: [
            "Building an interactive exercise exploration system with filtering capabilities.",
            "Designing a user-friendly workout planning interface with drag-and-drop or similar interactions.",
            "Integrating DaisyUI components while maintaining a consistent custom design language.",
        ],
        futureImprovements: [
            "Add progress tracking with visual charts and statistics.",
            "Implement user authentication for personalized workout history.",
            "Add social features for sharing workout plans with others.",
            "Integrate a timer and rest period tracker for active workouts.",
        ],
        detailsAreDraft: true,
    },
];
// ─── Navigation ──────────────────────────────────────────────────────────────
export const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
];
