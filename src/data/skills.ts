import { Languages } from "lucide-react";

export interface Skill {
  name: string;
  level: number; // 0-100
}

export interface SkillCategory {
  frontend: Skill[];
  backend: Skill[];
  databases: Skill[];
  versionControlAndCloud: Skill[];
  languages: Skill[];
}

export const skills: SkillCategory = {
  frontend: [
    { name: 'React.js', level: 85 },
    { name: 'HTML', level: 90 },
    { name: 'CSS', level: 90 },
  ],
  backend: [
    { name: 'Django', level: 90 },
    { name: 'Spring Boot', level: 80 },
    { name: 'Express.js', level: 80 },
  ],
  databases: [
    { name: 'MySQL', level: 90 },
    { name: 'MongoDB', level: 80 },
  ],
  versionControlAndCloud: [
    { name: 'Git', level: 95 },
    { name: 'GitHub', level: 95 },
    { name: 'AWS', level: 75 },
  ],
  languages: [
    { name: 'Python', level: 85 },
    { name: 'Java', level: 80 },
  ],
};
