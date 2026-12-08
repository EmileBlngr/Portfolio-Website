import type { IMissionText, MissionId, PhaseId } from "./IMission.ts";
import type { SkillCategoryId, SkillId } from "./ISkill.ts";

export type SectionId = 'home' | 'approach' | 'missions' | 'skills' | 'education' | 'projects' | 'contact';

// Sections proposées dans le menu de l'en-tête
export type NavigationId = Exclude<SectionId, 'home' | 'projects'>;

interface IEducationItem {
    highlight: string;
    caption: string;
    title: string;
    school: string;
    dates: string;
    details: string[];
}

interface ILanguageItem {
    language: string;
    level: string;
}

interface IProjectItem {
    title: string;
    description: string;
}

// Les deux fichiers de langue doivent respecter ce type : un texte manquant bloque la compilation
export interface IContent {
    meta: {
        title: string;
        description: string;
    };
    languageSwitch: string;
    sections: Record<SectionId, string>;
    navigation: Record<NavigationId, string>;
    menu: {
        open: string;
        close: string;
    };
    hero: {
        title: string;
        subtitle: string;
        pitch: string;
        availability: string;
        resume: string;
        linkedin: string;
        contact: string;
    };
    contactSection: {
        lead: string;
        location: string;
        email: string;
        phone: string;
        linkedin: string;
        github: string;
        backToTop: string;
    };
    skillsSection: {
        subtitle: string;
        categories: Record<SkillCategoryId, string>;
    };
    projectsSection: {
        subtitle: string;
        github: string;
    };
    educationSection: {
        subtitle: string;
        languages: {
            highlight: string;
            caption: string;
        };
    };
    experienceSection: {
        subtitle: string;
        readCaseStudy: string;
        close: string;
        headings: {
            context: string;
            role: string;
            steps: string;
            decisions: string;
            results: string;
            skills: string;
            technologies: string;
        };
    };
    approach: {
        subtitle: string;
        seenAt: string;
        activities: Record<PhaseId, string>;
    };
    phases: Record<PhaseId, string>;
    missions: Record<MissionId, IMissionText>;
    skills: Record<SkillId, string>;
    softSkills: string[];
    education: IEducationItem[];
    languages: ILanguageItem[];
    projects: IProjectItem[];
}
