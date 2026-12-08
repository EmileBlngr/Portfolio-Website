export type MissionId = 'docaposte' | 'careline' | 'watsoft' | 'cgi';

export type PhaseId = 'need' | 'scoping' | 'design' | 'development' | 'steering';

// Profondeur de l'étude de cas affichée pour la mission
export type MissionDepth = 'full' | 'medium' | 'short';

export interface IMission {
    id: MissionId;
    company: string;
    city: string;
    start: string;
    end: string;
    depth: MissionDepth;
    // Auto-évaluation d'Emile de 0 à 3, null tant qu'elle n'est pas renseignée
    phases: Record<PhaseId, number | null>;
    technologies: string[];
}

export interface IMissionText {
    title: string;
    summary: string;
    // Résultat clé affiché sur la carte, vide si aucun résultat n'est publiable
    highlight: string;
    context: string;
    role: string;
    steps: string[];
    decisions: string[];
    results: string[];
}
