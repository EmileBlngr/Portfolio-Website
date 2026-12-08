import { Box, styled } from "@mui/material";
import { useLanguage } from "../../lang/LanguageContext.ts";
import keySkills from "../../data/keySkills.ts";
import type { SkillCategoryId } from "../../interface/ISkill.ts";
import SectionTitle from "../SectionTitle.tsx";
import Tag from "../Tag.tsx";

const Category = styled('article')(({ theme }) => ({
    padding: theme.spacing(2.5),
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.background.surface,
    border: `1px solid ${theme.palette.divider}`,
}));

const Heading = styled('h3')(({ theme }) => ({
    margin: theme.spacing(0, 0, 1.75),
    fontSize: '0.8rem',
    fontWeight: 700,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: theme.palette.primary.main,
}));

const Skills = () => {
    const { content } = useLanguage();

    return (
        <>
            <SectionTitle title={content.sections.skills} subtitle={content.skillsSection.subtitle} />
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2 }}>
                {(Object.keys(keySkills) as SkillCategoryId[]).map(category => (
                    <Category key={category}>
                        <Heading>{content.skillsSection.categories[category]}</Heading>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                            {keySkills[category].map(skill => <Tag key={skill} label={content.skills[skill]} />)}
                        </Box>
                    </Category>
                ))}
            </Box>
        </>
    );
};

export default Skills;
