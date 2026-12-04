export type Experience = {
  company: string;
  logo?: string;
  role: string;
  type: string;
  setup: string;
  location?: string;
  period: string;
};

export type Project = {
  title: string;
  image: string;
  fullName: string;
  category: string;
  description: string;
  technologies: readonly string[];
  github?: string;
  liveUrl?: string;
};

export type Education = {
  logo?: string;
  institution: string;
  qualification: string;
  period: string;
  cgpa: string;
  details?: readonly string[];
};

export const resumeData = {
  personal: {
    name: "Adam Hafidz",
    fullName: "Muhammad Adam Hafidz",
    role: "Software Engineer",
    location: "Kuala Lumpur, Malaysia",
    email: "hafidzadam777@gmail.com",
    phoneHref: "+60127347727",
    resume: "/adam-hafidz-resume.pdf",
    intro:
      "Passionate about delivering clean, maintainable, and high-performance frontend solutions.",
    about: [
      "I’m a motivated Software Engineer who enjoys building clear, user-friendly, and meaningful web applications. With a background in computational physics, I bring a structured and thoughtful approach to problem solving, with a strong focus on clean code, accessibility, and reliable user experiences.",
      "I’m always learning, improving, and growing as a developer, while continuously exploring better ways to build useful and impactful digital products.",
    ],
    socials: {
      github: "https://github.com/adamhafidz19",
      linkedin: "https://www.linkedin.com/in/adam-hafidz/",
    },
  },
  experience: [
    {
      company: "GovTech Malaysia",
      logo: "/images/govtech-logo.png",
      role: "Software Engineer",
      type: "Full-time",
      setup: "Hybrid",
      location: "Putrajaya, Malaysia",
      period: "Aug 2025 - Present",
    },
    {
      company: "Hallucinations Digital",
      // logo: "/images/hallucinations-logo.png",
      role: "Frontend Developer",
      type: "Freelance",
      setup: "Remote",
      period: "Jun 2026 - Present",
    },
    {
      company: "Avialite Sdn Bhd",
      logo: "/images/avialite-logo.png",
      role: "Embedded Software Engineer",
      type: "Full-time",
      setup: "On-site",
      location: "Kuala Terengganu, Malaysia",
      period: "Jan 2025 - Jul 2025",
    },
  ] satisfies Experience[],
  education: [
    {
      logo: "/images/iium-logo.png",
      institution: "International Islamic University Malaysia (IIUM)",
      qualification: "Bachelor of Science (Physics)(Honours)",
      period: "2020 - 2024",
      cgpa: "3.94 / 4.00",
      details: [
        "Best Student (Overall), Kulliyyah of Science",
        "Final Year Project: Development and Application of High-Resolution CNN in UAV Detection",
      ],
    },
    {
      logo: "/images/iium-logo.png",
      institution: "Centre for Foundation Studies, IIUM",
      qualification: "Foundation in Physical Science",
      period: "2019 - 2020",
      cgpa: "3.98 / 4.00",
    },
  ] satisfies Education[],
  skillGroups: [
    {
      group: "Frontend engineering",
      description: "Interfaces, component systems, and responsive experiences",
      items: [
        "TypeScript",
        "JavaScript",
        "React.js",
        "Next.js",
        "HTML",
        "CSS",
        "Tailwind CSS",
        "Accessibility",
      ],
    },
    {
      group: "Backend & data",
      description: "API integration and supporting application services",
      items: [
        "REST APIs",
        "Fastify",
        "ElysiaJS",
        "Laravel",
        "Node.js (basic)",
        "PHP (basic)",
        "MongoDB",
        "MySQL",
      ],
    },
    {
      group: "Delivery & tools",
      description: "The workflow behind stable production software",
      items: [
        "Git",
        "GitHub",
        "Docker",
        "Postman",
        "AWS (basic)",
        "Proxmox VE",
        "Jira",
        "Figma",
        "Linux",
      ],
    },
    {
      group: "Systems & languages",
      description: "Foundations from embedded systems and scientific work",
      items: [
        "C",
        "C++",
        "Python (basic)",
        "Arduino IDE",
        "STM32CubeIDE",
        "Embedded systems",
      ],
    },
    {
      group: "Standards & practice",
      description: "Consistent systems built around users and requirements",
      items: [
        "MYDS",
        "Design systems",
        "Figma handoff",
        "Agile / Scrum",
        "API testing",
        "Integration testing",
        "BRS alignment",
      ],
    },
  ],
  projects: [
    {
      title: "GovSuite DMS",
      image: "/images/projects/govsuitedms.png",
      fullName: "Government Document Management System",
      category: "Backend & integration",
      description:
        "A document platform supporting structured storage, discovery, integrations, and processing workflows across government teams.",
      technologies: [
        "ElysiaJS",
        "ReactJS",
        "MYDS",
        "MongoDB",
        "REST APIs",
        "RabbitMQ",
        "Garage",
      ],
    },
    {
      title: "RDMKD",
      image: "/images/projects/rdmkd.png",
      fullName: "Repositori Data dan Maklumat Kementerian Digital",
      category: "Frontend engineering",
      description:
        "A digital ministry repository with interfaces aligned to formal business requirements and MYDS standards.",
      technologies: ["ReactJS", "MYDS", "Figma", "Quality assurance"],
    },
    {
      title: "MYDS",
      image: "/images/projects/myds.png",
      fullName: "Malaysia Government Design System",
      category: "Design system",
      description:
        "A shared foundation for accessible, consistent, and recognizably Malaysian government digital services.",
      technologies: ["React", "Tailwind CSS", "Accessibility", "Documentation"],
      github: "https://github.com/govtechmy/myds",
      liveUrl: "https://design.digital.gov.my",
    },
    {
      title: "Sekolahku",
      image: "/images/projects/sekolahku.png",
      fullName: "National School Information System",
      category: "Full-stack platform",
      description:
        "A scalable school information experience built on a decoupled frontend, API, and headless content architecture.",
      technologies: ["ReactJS", "MYDS", "Fastify", "Payload CMS"],
      github: "https://github.com/govtechmy/sekolahku-fe",
      liveUrl: "https://sekolahku.moe.gov.my",
    },
    {
      title: "MyFaSA",
      image: "/images/projects/myfasa.png",
      fullName: "Public Sector Facility Booking System",
      category: "Administrative platform",
      description:
        "A public-sector platform for facility bookings, approvals, user information, and administrative operations.",
      technologies: ["Laravel", "PHP"],
    },
  ] satisfies Project[],
} as const;
