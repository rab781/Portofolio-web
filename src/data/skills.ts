import { SkillCategory } from '@/types/skill';

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages & Frameworks",
    icon: "Code2",
    skills: [
      { name: "Python", years: 3, proficiency: "advanced" },
      { name: "TypeScript", years: 1.5, proficiency: "intermediate" },
      { name: "JavaScript", years: 2.5, proficiency: "advanced" },
      { name: "SQL", years: 2, proficiency: "advanced" },
      { name: "HTML/CSS", years: 2, proficiency: "advanced" },
      { name: "React", years: 1.5, proficiency: "intermediate" },
      { name: "Next.js", years: 1, proficiency: "intermediate" },
      { name: "Laravel", years: 1, proficiency: "intermediate" },
    ],
  },
  {
    title: "AI & Data Science",
    icon: "Brain",
    skills: [
      { name: "PyTorch", years: 1.5, proficiency: "intermediate" },
      { name: "TensorFlow", years: 2, proficiency: "intermediate" },
      { name: "YOLOv8", years: 1.5, proficiency: "advanced" },
      { name: "OpenCV", years: 1.5, proficiency: "intermediate" },
      { name: "Scikit-Learn", years: 2.5, proficiency: "advanced" },
      { name: "Pandas", years: 3, proficiency: "advanced" },
      { name: "NumPy", years: 3, proficiency: "advanced" },
      { name: "Streamlit", years: 1.5, proficiency: "advanced" },
    ],
  },
  {
    title: "Tools & Platforms",
    icon: "Wrench",
    skills: [
      { name: "Git/GitHub", years: 3, proficiency: "advanced" },
      { name: "Docker", years: 1, proficiency: "intermediate" },
      { name: "Jupyter", years: 3, proficiency: "advanced" },
      { name: "Vercel", years: 1, proficiency: "intermediate" },
      { name: "FastAPI", years: 1, proficiency: "intermediate" },
      { name: "Telegram API", years: 1, proficiency: "intermediate" },
      { name: "Binance API", years: 1, proficiency: "intermediate" },
    ],
  },
  {
    title: "Leadership & Collaboration",
    icon: "Globe",
    skills: [
      { name: "Leadership", years: 2, proficiency: "advanced" },
      { name: "Public Speaking", years: 2, proficiency: "advanced" },
      { name: "Problem Solving", years: 3, proficiency: "advanced" },
      { name: "Team Management", years: 2, proficiency: "advanced" },
    ],
  },
];
