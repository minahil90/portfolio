export interface SkillItem {
  id: string;
  name: string;
  category: 'Programming & AI' | 'AI & Machine Learning';
  level: string;
  description: string;
  tools: string[];
  iconName: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  period: string;
  status: 'In Progress' | 'Completed' | 'Upcoming';
  location: string;
  description: string;
}
export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}
