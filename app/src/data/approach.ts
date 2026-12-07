import type { MissionId, PhaseId } from "../interface/IMission.ts";

// Missions où Emile est intervenu sur chaque phase, affichées comme preuve
const approach: Record<PhaseId, MissionId[]> = {
    need: ['docaposte', 'careline', 'watsoft'],
    scoping: ['docaposte', 'careline', 'watsoft'],
    design: ['docaposte', 'careline', 'watsoft', 'cgi'],
    development: ['docaposte', 'careline', 'watsoft', 'cgi'],
    steering: ['docaposte', 'careline'],
};

export default approach;
