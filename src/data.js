// ============================================================
//  EDIT YOUR CONTENT HERE
//  Items marked "TODO" need your real details.
// ============================================================

export const profile = {
  name: "Krishna R",
  role: "Frontend Developer",
  tagline: "I build fast, accessible, and beautifully animated web interfaces.",
  // TODO: confirm your years of experience
  yearsExperience: "1",
  location: "Bangalore, India",
  resumeUrl: "/resume.pdf", // drop your resume.pdf in /public
  // TODO: replace with your real photo.
  // Drop an image in the /public folder (e.g. profile.jpg) and set this to "/profile.jpg".
  photo: "/profile.svg",
};

export const about = {
  intro: [
    "I'm a frontend developer focused on crafting responsive, high-performance web applications with React and Next.js.",
    "I work end-to-end across the UI layer — design systems, reusable components, REST/Supabase integration, authentication flows, and performance tuning.",
    "I've built inventory and subscription platforms, real-time monitoring dashboards, and GST-compliant invoicing tools.",
  ],
  highlights: [
    { value: "1", label: "Year of experience" },
    { value: "4", label: "Projects shipped" },
    { value: "15+", label: "Reusable components" },
  ],
};

export const skills = [
  {
    title: "Frontend",
    items: ["React.js", "Next.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Responsive Design"],
  },
  {
    title: "UI Libraries",
    items: ["Material UI (MUI)", "Chakra UI", "Tailwind CSS"],
  },
  {
    title: "Backend & Tools",
    items: ["Supabase", "PostgreSQL", "REST APIs", "Razorpay", "Axios", "Git"],
  },
];

export const experience = [
  {
    role: "React Developer",
    company: "Skylights Energy · Bangalore",
    duration: "2025 – Present", // TODO: confirm exact start month
    points: [
      "Built and shipped the Switchonomy platform end-to-end — landing page, UI, and core features — with React, Supabase, and Tailwind CSS.",
      "Developed a real-time gateway monitoring dashboard with live status tracking and remote restart actions using React, Chakra UI, and Axios.",
      "Integrated Razorpay payments and Supabase/PostgreSQL backends, including authentication and protected-route flows.",
      "Built responsive, mobile-first marketing landing pages (e.g. Stellar Panels) with a focus on performance.",
      "Created a library of reusable, accessible UI components shared across multiple products.",
    ],
  },
  {
    role: "Product Demo",
    company: "ELASIA 2026 — Exhibition",
    duration: "2026",
    points: [
      "Presented live product demos to attendees at the ELASIA 2026 exhibition.",
      "Showcased React-based web applications and their user interfaces.",
      "Engaged with visitors and gathered feedback on usability and features.",
    ],
  },
];

export const projects = [
  {
    name: "Switchonomy",
    summary: "Built the landing page, UI, and core functionalities for the Switchonomy platform.",
    points: [
      "Designed and developed the landing page",
      "Built the user interface and core functionalities",
      "Created reusable, responsive components",
      "Integrated Supabase for data and backend logic",
    ],
    tech: ["React", "Supabase", "PostgreSQL", "Tailwind CSS"],
    link: "https://www.switchonomy.com",
    repo: "",
  },
  {
    name: "Vendor Stocks",
    summary: "Inventory management platform with seller subscriptions and GST invoicing.",
    points: [
      "Inventory management platform",
      "Seller plans and subscriptions",
      "GST invoice generation",
      "Excel import / export",
    ],
    tech: ["React", "Supabase", "PostgreSQL"],
    link: "https://www.vendorstocks.com",
    repo: "",
  },
  {
    name: "Gateway Management Dashboard",
    summary: "Real-time gateway monitoring dashboard with status tracking and remote actions.",
    points: [
      "Real-time gateway monitoring",
      "Status tracking",
      "Restart actions",
    ],
    tech: ["Chakra UI", "React", "Axios"],
    link: "https://www.switchology.in",
    repo: "",
  },
  {
    name: "Stellar Panels",
    summary: "Responsive marketing landing page for Stellar Panels.",
    points: [
      "Designed and built the landing page UI",
      "Implemented responsive, mobile-first layouts",
      "Created reusable, animated components",
    ],
    tech: ["React", "Tailwind CSS"],
    link: "https://www.stellarpanels.in",
    repo: "",
  },
];

export const education = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    school: "Adhiparasakthi College of Arts and Science, Kalavai",
    year: "2019 – 2022",
  },
];

export const contact = {
  email: "krishna2id73@gmail.com",
  phone: "+91 63791 66039",
  github: "https://github.com/krish-na-prog",
  linkedin: "https://www.linkedin.com/in/krishna-r-53a144367/",
};
