// ============================================
// COLOR THEME CONFIGURATION
// Customize your portfolio colors here
// ============================================
export const COLORS = {
  // Light Mode Colors
light: {
  primary: "#06b6d4",
  secondary: "#a855f7",
  accent: "#facc15",
  background: "#f8fafc",
  surface: "#f1f5f9",
  text: "#020617",
  textSecondary: "#475569",
  border: "#e2e8f0",
},

dark: {
  primary: "#22d3ee",
  secondary: "#c084fc",
  accent: "#fde047",
  background: "#020617",
  surface: "#0f172a",
  text: "#e5e7eb",
  textSecondary: "#94a3b8",
  border: "#1e293b",
},
};

// ============================================
// PERSONAL INFORMATION
// ============================================
export const PERSONAL_INFO = {
  name: "Manusri Chitumalla",
  tagline: "Building intelligent, data-driven solutions with AI and full-stack development.",
  email: "manusrichitumalla20@gmail.com",
  phone: "+ 91 9951165942",
  location: " Hyderabad, Telangana ",

  // Social Media Links
  social: {
    github: "https://github.com/manusrichitumalla20",
    linkedin: "https://www.linkedin.com/in/manusri-chitumalla/",
  },

  // Bio/About section
  bio: {
    title: "About Me",
    description: `B.Tech student in Artificial Intelligence and Data Science with strong skills in programming, data analysis, and machine learning, focused on building AI-driven full-stack solutions for real-world problems.`,
    paragraphs: [
      "AI & Data Science student passionate about building AI-powered, full-stack solutions for real-world challenges.",
      "B.Tech student in Artificial Intelligence and Data Science with strong skills in programming, data analysis, and machine learning, focused on building AI-driven full-stack solutions for real-world problems.",
    ],
  },
};

// ============================================
// SKILLS & TECHNOLOGIES
// ============================================
export const SKILLS = {
  title: "Skills & Technologies",
  categories: [
    {
      name: "Frontend",
      skills: [
        { name: "React", level: 90 },
        { name: "JavaScript", level: 95 },
        { name: "HTML/CSS", level: 95 },
        { name: "Tailwind CSS", level: 90 },
        { name: "TypeScript", level: 85 },
      ],
    },
    {
      name: "Backend",
      skills: [
        { name: "Node.js", level: 85 },
        { name: "Express", level: 80 },
        { name: "MongoDB", level: 75 },
        { name: "PostgreSQL", level: 80 },
        { name: "REST APIs", level: 90 },
      ],
    },
    {
      name: "Tools & Others",
      skills: [
        { name: "Git", level: 90 },
        { name: "Python", level: 70 },
        { name: "PowerBI", level: 90 },
        { name: "R Programming", level: 90 },

      ],
    },
  ],
};

// ============================================
// PROJECTS
// ============================================
export const PROJECTS = {
  title: "Featured Projects",
  items: [
    {
      id: 1,
      title: "Automated Food Image Classification Using Deep Learning",
      description:
        "Automated food image classification system that uses deep learning to identify and categorize food items from images, enabling accurate recognition for applications like dietary tracking and smart food analysis.",
      technologies: ["React", "Node.js"],
      image:
        "https://2.bp.blogspot.com/-GSWDZj_geH8/WZ-8ArTCshI/AAAAAAAAA8A/P6goG0UYY3EJlCz49kf5YTJSftINA4AcwCLcBGAs/s1600/1111111.jpg",
      github: "https://github.com/manusrichitumalla20/Automated-Food-Image-Classification",
      featured: true,
    },
    {
      id: 2,
      title: "Machine Learning Model for Forecasting the Rating of Mobile Apps",
      description:
        "Machine Learning Model for Forecasting the Rating of Mobile Apps -This project presents a machine learning approach to predict the ratings of mobile applications on the Google Play Store using textual reviews and metadata. The model aims to help developers and analysts understand factors influencing app success and user satisfaction.",
      technologies: ["React", "Node.js", "MachineLearning Models"],
      image:
        "https://tse4.mm.bing.net/th/id/OIP.nQkfOZHLX0tJSf3Exi4zmwHaE8?pid=Api&P=0&h=180",
      github: "https://github.com/manusrichitumalla20/AppRating",
      featured: true,
    },
    {
      id: 3,
      title: "GenAIChatBot",
      description:
        "A Python-based generative AI chatbot that interacts with users using intelligent prompt handling, dynamic responses, and modular bot logic. Designed for learning and experimentation with AI-driven conversations.",
      technologies: ["Python", "Ollama", "Stremalit"],
      image:
        "https://www.bluetickconsultants.com/wp-content/uploads/2025/05/enhancing-chatbot-capabilities-with-generative-ai.webp",
      github: "https://github.com/manusrichitumalla20/GenAIChatBot",
      featured: false,
    },
    {
      id: 4,
      title: "MediCare_AIAssistant",
      description:
        "MediCare_AIAssistant is an AI-driven healthcare companion designed to provide users with accurate medical information, symptom analysis, personalized health recommendations, and guidance for making informed health decisions, all in an easy-to-access and user-friendly interface.",
      technologies: ["Python", "Streamlit"],
      image:
        "data:image/jpeg;base64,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",
      github: "https://github.com/manusrichitumalla20/MediCare_AIAssistant",
      featured: false,
    },
  ],
};

// ============================================
// EXPERIENCE (Optional)
// ============================================
export const EXPERIENCE = {
  title: "Work Experience",
  items: [
    {
      id: 1,
      company: "Tech Company Inc.",
      position: "Senior Frontend Developer",
      duration: "2022 - Present",
      description:
        "Leading frontend development team, architecting scalable React applications.",
      achievements: [
        "Improved application performance by 40%",
        "Mentored 5 junior developers",
        "Implemented CI/CD pipeline",
      ],
    },
  ],
};

// ============================================
// CONTACT SECTION
// ============================================
export const CONTACT = {
  title: "Get In Touch",
  subtitle: "Have a project in mind? Let's work together!",
  description:
    "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.",

  // Call to action text
  cta: "Send me a message and I'll get back to you as soon as possible.",
};

// ============================================
// NAVIGATION ITEMS
// ============================================
export const NAV_ITEMS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

// ============================================
// ANIMATION SETTINGS
// ============================================
export const ANIMATIONS = {
  // Fade in from bottom
  fadeInUp: {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, ease: "easeOut" },
  },

  // Fade in from left
  fadeInLeft: {
    initial: { opacity: 0, x: -60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 1, ease: "easeOut" },
  },

  // Fade in from right
  fadeInRight: {
    initial: { opacity: 0, x: 60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 1, ease: "easeOut" },
  },

  // Scale up
  scaleUp: {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 1, ease: "easeOut" },
  },

  // Stagger children
  staggerContainer: {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  },
};
