import type { SkillCategoryId, SkillId } from "../interface/ISkill.ts";

const keySkills: Record<SkillCategoryId, SkillId[]> = {
    project: ['needsGathering', 'specifications', 'objectivesKpis', 'riskAnalysis', 'planning', 'stakeholders', 'presentation', 'scrum', 'vCycle', 'azureDevOps', 'jira'],
    design: ['mockups', 'uml', 'architecture', 'hexagonalArchitecture', 'prototyping'],
    technologies: ['dotnet', 'react', 'vue', 'reactNative', 'typescript', 'javascript', 'nodejs', 'php', 'sqlServer', 'mongodb'],
};

export default keySkills;
