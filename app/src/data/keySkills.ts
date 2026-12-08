import type { SkillCategoryId, SkillId } from "../interface/ISkill.ts";

const keySkills: Record<SkillCategoryId, SkillId[]> = {
    project: ['needsGathering', 'specifications', 'objectivesKpis', 'riskAnalysis', 'planning', 'stakeholders', 'scrum', 'vCycle', 'azureDevOps', 'jira'],
    design: ['mockups', 'uml', 'architecture', 'hexagonalArchitecture', 'prototyping', 'proofOfConcept'],
    technologies: ['dotnet', 'react', 'vue', 'reactNative', 'typescript', 'javascript', 'nodejs', 'php', 'sqlServer', 'mongodb', 'entraId'],
};

export default keySkills;
