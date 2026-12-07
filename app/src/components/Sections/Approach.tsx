import { Link, styled, Typography } from "@mui/material";
import { useLanguage } from "../../lang/LanguageContext.ts";
import approach from "../../data/approach.ts";
import missions from "../../data/missions.ts";
import phases from "../../data/phases.ts";
import type { MissionId } from "../../interface/IMission.ts";
import SectionTitle from "../SectionTitle.tsx";

const PhaseRow = styled('article')(({ theme }) => ({
    display: 'grid',
    gap: theme.spacing(1),
    padding: theme.spacing(2.5, 0),
    borderTop: `1px solid ${theme.palette.divider}`,
    '&:last-of-type': {
        borderBottom: `1px solid ${theme.palette.divider}`,
    },
    [theme.breakpoints.up('md')]: {
        gridTemplateColumns: '180px 1fr 300px',
        gap: theme.spacing(4),
        alignItems: 'baseline',
    },
}));

const getCompany = (id: MissionId) => missions.find(mission => mission.id === id)?.company;

const Approach = () => {
    const { content } = useLanguage();

    return (
        <>
            <SectionTitle title={content.sections.approach} subtitle={content.approach.subtitle} />
            {phases.map(phase => (
                <PhaseRow key={phase}>
                    <Typography variant="h3" sx={{ color: 'primary.main' }}>{content.phases[phase]}</Typography>
                    <Typography>{content.approach.activities[phase]}</Typography>
                    <Typography sx={{ fontSize: '0.9rem', color: 'text.secondary' }}>
                        {content.approach.seenAt}{' '}
                        {approach[phase].map((missionId, index) => (
                            <span key={missionId}>
                                {index > 0 && ' · '}
                                <Link href={`#${missionId}`} sx={{ fontWeight: 600 }}>{getCompany(missionId)}</Link>
                            </span>
                        ))}
                    </Typography>
                </PhaseRow>
            ))}
        </>
    );
};

export default Approach;
