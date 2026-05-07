// Navbar options interface

import { IconType } from "react-icons"
export interface OptionsItems {
  name:string;
  label:string;
}
export interface AboutInfo {
  name: string;
  info?: string;
  icons?: IconType;
  image?: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location?: string;
  points: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface ProjectItem {
  title: string;
  category: string;
  description: string;
}
