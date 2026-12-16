import { SkillItem, EducationItem } from '../types';

export const PERSONAL_INFO = {
  name: "MINAHIL TARIQ",
  title: "ADP IT Student | Python & AI Learner",
  tagline: "ADP IT student at Virtual University of Pakistan, learning Python and artificial intelligence.",
  heroStatement: "I am Minahil Tariq, an IT student interested in Python and artificial intelligence.",
  aboutIntro: "I am currently pursuing an Associate Degree in Information Technology at Virtual University of Pakistan. I completed ICS with Physics and am learning Python, Machine Learning, Deep Learning, Generative AI, and Large Language Models (LLMs).",
  email: "tariqmehmoodawan658@gmail.com",
  location: "Lahore, Pakistan",
  status: "Currently Studying"
};

export const SKILLS_DATA: SkillItem[] = [
  {
    id: "python",
    name: "Python",
    category: "Programming & AI",
    level: "Building Skills",
    description: "Developing Python programming fundamentals through continued study and practice.",
    tools: ["Python", "Programming Fundamentals"],
    iconName: "Code"
  },
  {
    id: "machine-learning",
    name: "Machine Learning",
    category: "AI & Machine Learning",
    level: "Currently Learning",
    description: "Building a foundation in machine learning concepts and how models learn from data.",
    tools: ["Machine Learning Fundamentals"],
    iconName: "Cpu"
  },
  {
    id: "deep-learning",
    name: "Deep Learning",
    category: "AI & Machine Learning",
    level: "Currently Learning",
    description: "Learning the fundamentals of deep learning and neural networks.",
    tools: ["Deep Learning Fundamentals"],
    iconName: "Cpu"
  },
  {
    id: "generative-ai",
    name: "Generative AI",
    category: "AI & Machine Learning",
    level: "Currently Learning",
    description: "Exploring generative AI concepts and applications.",
    tools: ["Generative AI Fundamentals"],
    iconName: "Sparkles"
  },
  {
    id: "llms",
    name: "Large Language Models (LLMs)",
    category: "AI & Machine Learning",
    level: "Currently Learning",
    description: "Developing a foundation in large language models and their uses.",
    tools: ["LLM Fundamentals"],
    iconName: "Layers"
  }
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: "edu-1",
    institution: "Virtual University of Pakistan",
    degree: "Associate Degree Program (ADP)",
    field: "Information Technology",
    period: "In Progress",
    status: "In Progress",
    location: "Pakistan",
    description: "Currently pursuing an Associate Degree in Information Technology."
  },
  {
    id: "edu-2",
    institution: "Higher Secondary Education",
    degree: "Intermediate in Computer Science (ICS)",
    field: "Physics",
    period: "Completed",
    status: "Completed",
    location: "Pakistan",
    description: "Completed Intermediate in Computer Science with Physics."
  }
];