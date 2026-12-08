import type { ReactNode } from "react";
import { Box, Dialog, DialogContent, DialogTitle, styled, Typography, useMediaQuery, useTheme } from "@mui/material";
import { useLanguage } from "../../lang/LanguageContext.ts";
import skills from "../../data/skills.ts";
import type { IMission } from "../../interface/IMission.ts";
import CloseButton from "../Button/CloseButton.tsx";
import Tag from "../Tag.tsx";

const Heading = styled('h4')(({ theme }) => ({
    fontSize: '0.8rem',
    fontWeight: 700,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: theme.palette.primary.main,
    marginTop: theme.spacing(3),
    marginBottom: theme.spacing(1),
}));

const List = styled('ul')(({ theme }) => ({
    margin: 0,
    paddingLeft: theme.spacing(2.5),
    lineHeight: 1.6,
}));

interface CaseStudyPartProps {
    title: string;
    children: ReactNode;
}

const CaseStudyPart = ({title, children}: CaseStudyPartProps) => (
    <section>
        <Heading>{title}</Heading>
        {children}
    </section>
);

interface CaseStudyProps {
    mission: IMission | undefined;
    open: boolean;
    onClose: () => void;
}

const CaseStudy = ({mission, open, onClose}: CaseStudyProps) => {
    const { content } = useLanguage();
    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));

    if (!mission) return null;

    const text = content.missions[mission.id];
    // Les outils et langages sont déjà dans Technologies : on ne garde ici que les savoir-faire
    const missionSkills = skills.filter(skill => skill.missions.includes(mission.id) && skill.phase !== 'development');
    const headings = content.experienceSection.headings;

    // Le navigateur retire le focus en suivant l'ancre : on le rend nous-mêmes à la carte après la fermeture
    const focusMissionCard = () => document.querySelector<HTMLElement>(`#${mission.id} a`)?.focus();

    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullScreen={fullScreen}
            maxWidth="md"
            fullWidth
            scroll="paper"
            aria-labelledby="case-study-title"
            disableRestoreFocus
            slotProps={{ transition: { onExited: focusMissionCard } }}
        >
            <DialogTitle id="case-study-header" sx={{ pr: 8 }}>
                <Typography component="span" sx={{ display: 'block', fontSize: '0.85rem', color: 'text.secondary' }}>
                    {mission.start} – {mission.end} · {mission.city}
                </Typography>
                <Typography component="span" variant="h2" id="case-study-title" sx={{ display: 'block' }}>{mission.company}</Typography>
                <Typography component="span" sx={{ display: 'block', fontWeight: 600, color: 'primary.main', mt: 0.5 }}>
                    {text.title}
                </Typography>
                <CloseButton onClick={onClose} aria-label={content.experienceSection.close} />
            </DialogTitle>
            <DialogContent dividers sx={{ pt: 0 }}>
                {text.context && (
                    <CaseStudyPart title={headings.context}><Typography>{text.context}</Typography></CaseStudyPart>
                )}
                <CaseStudyPart title={headings.role}><Typography>{text.role}</Typography></CaseStudyPart>
                {text.steps.length > 0 && (
                    <CaseStudyPart title={headings.steps}>
                        <List as="ol">{text.steps.map(step => <li key={step}>{step}</li>)}</List>
                    </CaseStudyPart>
                )}
                {text.decisions.length > 0 && (
                    <CaseStudyPart title={headings.decisions}>
                        <List>{text.decisions.map(decision => <li key={decision}>{decision}</li>)}</List>
                    </CaseStudyPart>
                )}
                {text.results.length > 0 && (
                    <CaseStudyPart title={headings.results}>
                        <List>{text.results.map(result => <li key={result}>{result}</li>)}</List>
                    </CaseStudyPart>
                )}
                {missionSkills.length > 0 && (
                    <CaseStudyPart title={headings.skills}>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                            {missionSkills.map(skill => <Tag key={skill.id} label={content.skills[skill.id]} />)}
                        </Box>
                    </CaseStudyPart>
                )}
                {mission.technologies.length > 0 && (
                    <CaseStudyPart title={headings.technologies}>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, pb: 1 }}>
                            {mission.technologies.map(technology => <Tag key={technology} label={technology} />)}
                        </Box>
                    </CaseStudyPart>
                )}
            </DialogContent>
        </Dialog>
    );
};

export default CaseStudy;
