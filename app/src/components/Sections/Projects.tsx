import { Box, Link, styled, Typography } from "@mui/material";
import { useLanguage } from "../../lang/LanguageContext.ts";
import contact from "../../data/contact.ts";
import SectionTitle from "../SectionTitle.tsx";

const ProjectRow = styled('div')(({ theme }) => ({
    display: 'grid',
    gap: theme.spacing(0.25, 2),
    padding: theme.spacing(1.75, 0),
    borderTop: `1px solid ${theme.palette.divider}`,
    [theme.breakpoints.up('sm')]: {
        gridTemplateColumns: '200px 1fr',
    },
}));

const Projects = () => {
    const { content } = useLanguage();

    return (
        <>
            <SectionTitle title={content.sections.projects} subtitle={content.projectsSection.subtitle} />
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, columnGap: 6 }}>
                {content.projects.map(project => (
                    <ProjectRow key={project.title}>
                        <Typography sx={{ fontWeight: 700 }}>{project.title}</Typography>
                        <Typography sx={{ color: 'text.secondary' }}>{project.description}</Typography>
                    </ProjectRow>
                ))}
            </Box>
            <Link href={contact.github} target="_blank" rel="noopener" underline="hover" sx={{ display: 'inline-block', mt: 2.5, fontWeight: 700 }}>
                {content.projectsSection.github} →
            </Link>
        </>
    );
};

export default Projects;
