import type { MissionId, PhaseId } from "./IMission.ts";

export type SkillId =
    | 'needsGathering' | 'specifications'
    | 'objectivesKpis' | 'riskAnalysis' | 'planning'
    | 'mockups' | 'uml' | 'architecture' | 'hexagonalArchitecture' | 'prototyping'
    | 'proofOfConcept' | 'vue' | 'react' | 'typescript' | 'reactNative' | 'javascript'
    | 'dotnet' | 'nodejs' | 'php' | 'entraId' | 'sqlServer' | 'mongodb'
    | 'stakeholders' | 'presentation' | 'scrum' | 'vCycle' | 'azureDevOps' | 'jira';

export type SkillCategoryId = 'project' | 'design' | 'technologies';

export interface ISkill {
    id: SkillId;
    phase: PhaseId;
    // Missions de stage où la compétence a été utilisée, vide pour les compétences acquises ailleurs
    missions: MissionId[];
}
