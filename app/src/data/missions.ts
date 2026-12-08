import type { IMission } from "../interface/IMission.ts";

// De la plus récente à la plus ancienne
const missions: IMission[] = [
    {
        id: 'docaposte',
        company: 'Docaposte Santé',
        city: 'Canéjan',
        start: '02/2026',
        end: '07/2026',
        depth: 'full',
        phases: { need: null, scoping: null, design: null, development: null, steering: null },
        technologies: ['PHP', 'MVC', 'MySQL', 'JavaScript'],
    },
    {
        id: 'careline',
        company: 'Careline Solutions',
        city: 'Mérignac',
        start: '09/2024',
        end: '12/2024',
        depth: 'full',
        phases: { need: null, scoping: null, design: null, development: null, steering: null },
        technologies: ['.NET C#', 'React', 'Entra ID', 'Azure DevOps', 'Figma'],
    },
    {
        id: 'watsoft',
        company: 'Watsoft Distribution',
        city: 'Pessac',
        start: '01/2024',
        end: '04/2024',
        depth: 'medium',
        phases: { need: null, scoping: null, design: null, development: null, steering: null },
        technologies: ['.NET C#', 'Vue.js', 'Quasar', 'Figma', 'UML'],
    },
    {
        id: 'cgi',
        company: 'CGI',
        city: 'Le Haillan',
        start: '04/2023',
        end: '07/2023',
        depth: 'short',
        phases: { need: null, scoping: null, design: null, development: null, steering: null },
        technologies: ['React Native', 'TypeScript'],
    },
];

export default missions;
