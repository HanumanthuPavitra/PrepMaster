export interface UserProfile {
  name: string;
  email: string;
  gradYear: string;
  dreamCompany: string;
  atsScore: number;
  readinessPercentage: number;
  extractedSkills: string[];
  missingSkills: string[];
  resumeFeedback: string;
  isOnboarded: boolean;
  createdAt: string;
}

export type QuestionDomain = "Coding" | "System Design" | "CS Core" | "Aptitude" | "Behavioral";

export interface InterviewQuestion {
  question: string;
  domain: QuestionDomain;
  hint: string;
}

export interface CompanyCardA {
  requiredSkills: string[];
}

export interface CompanyCardB {
  testRounds: string[];
  interviewQuestions: InterviewQuestion[];
}

export interface Company {
  id: string;
  name: string;
  tier: "Product" | "Service" | "Startup";
  cardA: CompanyCardA;
  cardB: CompanyCardB;
}
