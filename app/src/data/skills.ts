import type { ISkill } from "../interface/ISkill.ts";

const skills: ISkill[] = [
    { id: 'needsGathering', phase: 'need', missions: ['careline', 'watsoft'] },
    { id: 'specifications', phase: 'need', missions: ['careline'] },

    { id: 'objectivesKpis', phase: 'scoping', missions: ['docaposte'] },
    { id: 'riskAnalysis', phase: 'scoping', missions: ['docaposte'] },
    { id: 'planning', phase: 'scoping', missions: ['docaposte', 'careline', 'watsoft'] },

    { id: 'mockups', phase: 'design', missions: ['docaposte', 'careline', 'watsoft', 'cgi'] },
    { id: 'uml', phase: 'design', missions: ['watsoft'] },
    { id: 'architecture', phase: 'design', missions: ['docaposte', 'watsoft'] },
    { id: 'hexagonalArchitecture', phase: 'design', missions: ['watsoft'] },
    { id: 'prototyping', phase: 'design', missions: ['docaposte'] },

    { id: 'proofOfConcept', phase: 'development', missions: ['docaposte'] },
    { id: 'vue', phase: 'development', missions: ['watsoft'] },
    { id: 'react', phase: 'development', missions: ['careline'] },
    { id: 'typescript', phase: 'development', missions: ['cgi'] },
    { id: 'reactNative', phase: 'development', missions: ['cgi'] },
    { id: 'javascript', phase: 'development', missions: ['docaposte'] },
    { id: 'dotnet', phase: 'development', missions: ['careline', 'watsoft'] },
    { id: 'nodejs', phase: 'development', missions: [] },
    { id: 'php', phase: 'development', missions: ['docaposte'] },
    { id: 'entraId', phase: 'development', missions: ['careline'] },
    { id: 'sqlServer', phase: 'development', missions: [] },
    { id: 'mongodb', phase: 'development', missions: [] },

    { id: 'stakeholders', phase: 'steering', missions: ['docaposte'] },
    { id: 'presentation', phase: 'steering', missions: [] },
    { id: 'scrum', phase: 'steering', missions: ['careline', 'watsoft', 'cgi'] },
    { id: 'vCycle', phase: 'steering', missions: ['careline'] },
    { id: 'azureDevOps', phase: 'steering', missions: ['careline'] },
    { id: 'jira', phase: 'steering', missions: [] },
];

export default skills;
