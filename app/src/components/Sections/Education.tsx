import type { ReactNode } from "react";
import { Box, styled, Typography } from "@mui/material";
import { useLanguage } from "../../lang/LanguageContext.ts";
import SectionTitle from "../SectionTitle.tsx";

const Column = styled('article')(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    borderRadius: theme.shape.borderRadius,
    border: `1px solid ${theme.palette.divider}`,
}));

const Highlight = styled('div')(({ theme }) => ({
    padding: theme.spacing(3),
    color: theme.palette.primary.contrastText,
    backgroundColor: theme.palette.primary.main,
}));

const Details = styled('div')(({ theme }) => ({
    flex: 1,
    padding: theme.spacing(2.5, 3),
    backgroundColor: theme.palette.background.surface,
}));

const LanguageRow = styled('div')(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    gap: theme.spacing(2),
    padding: theme.spacing(1, 0),
    borderTop: `1px solid ${theme.palette.divider}`,
    '&:first-of-type': {
        borderTop: 'none',
        paddingTop: 0,
    },
}));

interface EducationColumnProps {
    highlight: string;
    caption: string;
    children: ReactNode;
}

const EducationColumn = ({highlight, caption, children}: EducationColumnProps) => (
    <Column>
        <Highlight>
            <Typography component="h3" sx={{ fontSize: '2.1rem', fontWeight: 800, lineHeight: 1.1 }}>{highlight}</Typography>
            <Typography sx={{ mt: 0.75, opacity: 0.85 }}>{caption}</Typography>
        </Highlight>
        <Details>{children}</Details>
    </Column>
);

const Education = () => {
    const { content } = useLanguage();
    const languages = content.educationSection.languages;

    return (
        <>
            <SectionTitle title={content.sections.education} subtitle={content.educationSection.subtitle} />
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2 }}>
                {content.education.map(item => (
                    <EducationColumn key={item.title} highlight={item.highlight} caption={item.caption}>
                        <Typography sx={{ fontWeight: 700 }}>{item.title}</Typography>
                        <Typography sx={{ fontSize: '0.9rem', fontWeight: 600, color: 'primary.main', mt: 0.25, mb: 1 }}>
                            {item.school} · {item.dates}
                        </Typography>
                        {item.details.map(detail => (
                            <Typography key={detail} sx={{ color: 'text.secondary' }}>{detail}</Typography>
                        ))}
                    </EducationColumn>
                ))}
                <EducationColumn highlight={languages.highlight} caption={languages.caption}>
                    {content.languages.map(item => (
                        <LanguageRow key={item.language}>
                            <Typography>{item.language}</Typography>
                            <Typography sx={{ fontSize: '0.9rem', color: 'text.secondary', textAlign: 'right' }}>{item.level}</Typography>
                        </LanguageRow>
                    ))}
                </EducationColumn>
            </Box>
        </>
    );
};

export default Education;
