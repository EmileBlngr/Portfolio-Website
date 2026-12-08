import type { MissionId, PhaseId } from "./IMission.ts";

export type SkillId =
    | 'needsGathering' | 'specifications'
    | 'objectivesKpis' | 'riskAnalysis' | 'planning'
    | 'mockups' | 'uml' | 'architecture' | 'hexagonalArchitecture' | 'mvc' | 'mvvm' | 'prototyping'
    | 'proofOfConcept' | 'vue' | 'react' | 'typescript' | 'reactNative' | 'javascript' | 'htmlCss' | 'wpfWinForms'
    | 'dotnet' | 'nodejs' | 'php' | 'cpp' | 'python' | 'java' | 'c' | 'entraId'
    | 'sqlServer' | 'mysql' | 'mongodb' | 'github' | 'gitlab'
    | 'stakeholders' | 'scrum' | 'vCycle' | 'azureDevOps' | 'jira' | 'trello';

export type SkillCategoryId = 'project' | 'design' | 'technologies';

export interface ISkill {
    id: SkillId;
    phase: PhaseId;
    // Missions de stage où la compétence a été utilisée, vide pour les compétences acquises ailleurs
    missions: MissionId[];
}
