export type ProfileData = {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  linkedinUrl: string;
  bioMarkdown: string;
  elevatorPitch: {
    youtubeUrl: string;
  };
  photoUrl: string;
};

export type PortfolioItem = {
  title: string;
  description: string;
  tech: string[];
  youtubeUrl?: string;
  pdfUrl?: string;
  linkUrl?: string;
  thumbnailUrl: string;
  order: number;
};

export type TimelineItem = {
  title: string;
  subtitle: string;
  startDate: string;
  endDate: string | null;
  details: string | string[];
};

export type WorkExperience = {
  company: string;
  role: string;
  startDate: string;
  endDate: string | null;
  bullets: string[];
};

export type Education = {
  institution: string;
  degree: string;
  startDate: string | null;
  endDate: string | null;
  notes?: string;
};

export type VolunteerExperience = {
  org: string;
  role: string;
  startDate: string;
  endDate: string | null;
  details?: string;
};
