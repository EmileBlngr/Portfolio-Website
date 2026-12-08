import { Box, Link, styled, Typography } from "@mui/material";
import { useLanguage } from "../../lang/LanguageContext.ts";
import type { IMission } from "../../interface/IMission.ts";
import Tag from "../Tag.tsx";

const Card = styled('article')(({ theme }) => ({
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    padding: theme.spacing(2.5),
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.background.surface,
    border: `1px solid ${theme.palette.divider}`,
    transition: 'border-color 0.2s',
    '&:hover, &:focus-within': {
        borderColor: theme.palette.primary.main,
    },
    '&:has(a:focus-visible)': {
        outline: `2px solid ${theme.palette.primary.main}`,
        outlineOffset: 2,
    },
}));

// Le lien du titre couvre toute la carte pour la rendre cliquable
const TitleLink = styled(Link)(({ theme }) => ({
    color: theme.palette.text.primary,
    textDecoration: 'none',
    '&::after': {
        content: '""',
        position: 'absolute',
        inset: 0,
    },
    '&:focus-visible': {
        outline: 'none',
    },
}));

const Result = styled(Typography)(({ theme }) => ({
    fontSize: '0.9rem',
    fontWeight: 600,
    padding: theme.spacing(1, 1.25),
    marginBottom: theme.spacing(1.5),
    borderLeft: `3px solid ${theme.palette.primary.main}`,
    backgroundColor: theme.palette.primary.light,
}));

interface MissionCardProps {
    mission: IMission;
}

const MissionCard = ({mission}: MissionCardProps) => {
    const { content } = useLanguage();
    const text = content.missions[mission.id];

    return (
        <Card id={mission.id}>
            <Typography sx={{ fontSize: '0.85rem', color: 'text.secondary', mb: 0.75 }}>
                {mission.start} – {mission.end} · {mission.city}
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 800 }}>
                <TitleLink href={`#${mission.id}`}>{mission.company}</TitleLink>
            </Typography>
            <Typography sx={{ fontSize: '0.9rem', fontWeight: 600, color: 'primary.main', mt: 0.5, mb: 1.25 }}>
                {text.title}
            </Typography>
            <Typography sx={{ mb: 1.5 }}>{text.summary}</Typography>
            {text.highlight && <Result>{text.highlight}</Result>}
            {mission.technologies.length > 0 && (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 2 }}>
                    {mission.technologies.map(technology => <Tag key={technology} label={technology} />)}
                </Box>
            )}
            <Typography aria-hidden="true" sx={{ mt: 'auto', fontSize: '0.9rem', fontWeight: 700, color: 'primary.main' }}>
                {content.experienceSection.seeDetails} →
            </Typography>
        </Card>
    );
};

export default MissionCard;
