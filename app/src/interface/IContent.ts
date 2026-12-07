import type { IMissionText, MissionId, PhaseId } from "./IMission.ts";
import type { SkillId } from "./ISkill.ts";

export type SectionId = 'home' | 'approach' | 'evolution' | 'missions' | 'skills' | 'education' | 'projects' | 'contact';

interface IEducationItem {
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
    hero: {
        title: string;
        subtitle: string;
        pitch: string;
        availability: string;
        resume: string;
    };
    phases: Record<PhaseId, string>;
    missions: Record<MissionId, IMissionText>;
    skills: Record<SkillId, string>;
    softSkills: string[];
    education: IEducationItem[];
    experience: IEducationItem[];
    languages: ILanguageItem[];
    projects: IProjectItem[];
}
