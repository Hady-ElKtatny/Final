import type { ProfileData, PortfolioItem, WorkExperience, Education, VolunteerExperience } from './types';

export const profileData: ProfileData = {
  name: "Hady Mostafa",
  title: "Computer Science Student | Business Analyst | AI & Data Enthusiast",
  email: "hady.elktatny@gmail.com",
  phone: "+1556195508",
  location: "15 May City, Helwan, Cairo",
  linkedinUrl: "https://www.linkedin.com/in/hady-mostafa-74h101156",
  bioMarkdown: "I’m Hady Mostafa, a Computer Science student and data-driven problem solver who bridges business understanding with practical data science. With over four years of experience in commerce and purchasing at El Heah Company, I combine real-world operational insight with technical skills in SQL, Tableau, and foundational machine learning to design solutions that deliver measurable impact.\n\nWhat makes me unique is my blended background: I don’t only build models — I translate business questions into data strategies and operational plans. I’ve led student projects as a Project Manager & Data Analyst, managed events as a TEDx Event Manager, and driven measurable outcomes in marketing initiatives (including achieving 240 student sign-ups for an IBM course campaign). Those experiences taught me how to turn ideas into action across teams, stakeholders, and constraints.\n\nI’m passionate about using data to create better life solutions — whether that’s improving processes, designing smarter services, or helping organizations make decisions that improve people’s day-to-day. My current roles enable this passion by giving me hands-on opportunities to manage projects end-to-end, apply analytics to real problems, and communicate insights to decision-makers. I’m actively building a portfolio of applied projects and continuing formal studies (Udacity Nanodegrees in Business Analysis & Digital Freelancing) so I can move from analysis to scalable, production-ready solutions.\n\nI’m looking to grow into roles where I can lead cross-functional teams that fuse analytics and business strategy — ultimately creating products and systems that improve lives and drive sustainable value.",
  elevatorPitch: {
    youtubeUrl: "https://youtube.com/shorts/L1ZJgrkXVdM"
  },
  photoUrl: "https://picsum.photos/400/400",
};

export const workExperience: WorkExperience[] = [
  {
    company: "El Heah Company for Food Products",
    role: "Purchasing Manager",
    startDate: "2021-01-01",
    endDate: "present",
    bullets: [
      "Managed purchasing operations and supplier relationships.",
      "Achieved sales throughput: 600kg to individuals and 1000kg to wholesalers in 2022."
    ]
  },
  {
    company: "OneTeam",
    role: "Project Manager & Data Analytics",
    startDate: "2025-01-01",
    endDate: "present",
    bullets: []
  },
  {
    company: "Qutoof",
    role: "Purchasing Manager",
    startDate: "2020-06-01",
    endDate: "2020-10-31",
    bullets: []
  },
  {
    company: "Thamara",
    role: "Store Manager",
    startDate: "2020-03-01",
    endDate: "2021-02-28",
    bullets: []
  }
].sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());

export const education: Education[] = [
  {
    institution: "Udacity - Business Analytics Nanodegree",
    degree: "Nanodegree",
    startDate: "2024-08-01",
    endDate: null,
  },
  {
    institution: "Route Academy - AI & ML Diploma",
    degree: "Diploma",
    startDate: "2024-04-01",
    endDate: null
  },
  {
    institution: "Faculty of Computer Sciences, Thebes Academy",
    degree: "Undergraduate (Level 3)",
    startDate: "2022-09-01",
    endDate: null,
    notes: ""
  },
  {
    institution: "Helwan Elthanwea Baneen",
    degree: "High School Diploma",
    startDate: null,
    endDate: "2023-06-01"
  }
].sort((a, b) => {
    const dateA = a.startDate ? new Date(a.startDate) : new Date(a.endDate || 0);
    const dateB = b.startDate ? new Date(b.startDate) : new Date(b.endDate || 0);
    return dateB.getTime() - dateA.getTime();
});

export const volunteerExperience: VolunteerExperience[] = [
  {
    org: "TEDxMillennium",
    role: "Event Manager & Coordinator",
    startDate: "2025-02-01",
    endDate: "present",
    details: "Led VIP & coordination committees, logistics planning and execution."
  }
].sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());

export const portfolioData: PortfolioItem[] = [
  {
    title: "Phase 2 - Team Project (Video + Slides)",
    description: "A comprehensive team project for Phase 2, showcasing collaborative development and presentation skills. The project includes a detailed video presentation and an accompanying slide deck.",
    tech: ["Next.js", "Firebase", "Tailwind CSS", "GenAI"],
    youtubeUrl: "https://youtu.be/3p43BO4v8Js",
    pdfUrl: "https://www.canva.com/design/DAGvxg9jmnY/KUm0U5Tv8Kh-WAKD47aR0Q/view",
    thumbnailUrl: "https://picsum.photos/1280/720",
    order: 1
  },
  {
    title: "AI-Powered CV Parser",
    description: "A tool that leverages Generative AI to parse CVs/resumes, extracting key information like contact details, work experience, education, and skills to pre-populate user profiles.",
    tech: ["Genkit", "Google AI", "PDF-Parse", "Zod"],
    linkUrl: "#admin",
    thumbnailUrl: "https://picsum.photos/1280/720",
    order: 2
  }
];
