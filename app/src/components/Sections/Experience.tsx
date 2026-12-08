import { useEffect, useState } from "react";
import { Box } from "@mui/material";
import { useLanguage } from "../../lang/LanguageContext.ts";
import missions from "../../data/missions.ts";
import SectionTitle from "../SectionTitle.tsx";
import MissionCard from "../Missions/MissionCard.tsx";
import CaseStudy from "../Missions/CaseStudy.tsx";

// L'étude de cas ouverte suit l'ancre de l'URL : /#careline ouvre celle de Careline
const getMissionFromHash = () => missions.find(mission => `#${mission.id}` === window.location.hash);

const Experience = () => {
    const { content } = useLanguage();
    // La dernière mission reste sélectionnée à la fermeture pour que la fenêtre se ferme proprement et rende le focus
    const [selectedMission, setSelectedMission] = useState(getMissionFromHash);
    const [open, setOpen] = useState(() => getMissionFromHash() !== undefined);

    useEffect(() => {
        const handleHashChange = () => {
            const mission = getMissionFromHash();
            if (mission) setSelectedMission(mission);
            setOpen(mission !== undefined);
        };
        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    const handleClose = () => {
        history.replaceState(null, '', '#missions');
        setOpen(false);
    };

    return (
        <>
            <SectionTitle title={content.sections.missions} subtitle={content.experienceSection.subtitle} />
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
                {missions.map(mission => <MissionCard key={mission.id} mission={mission} />)}
            </Box>
            <CaseStudy mission={selectedMission} open={open} onClose={handleClose} />
        </>
    );
};

export default Experience;
