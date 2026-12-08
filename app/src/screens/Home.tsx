import { Box, Container, Typography } from "@mui/material";
import { useLanguage } from "../lang/LanguageContext.ts";
import type { SectionId } from "../interface/IContent.ts";
import Header from "../components/Header.tsx";
import Hero from "../components/Sections/Hero.tsx";
import Approach from "../components/Sections/Approach.tsx";
import Experience from "../components/Sections/Experience.tsx";
import Skills from "../components/Sections/Skills.tsx";
import Education from "../components/Sections/Education.tsx";
import Projects from "../components/Sections/Projects.tsx";

const sectionIds: SectionId[] = ['contact'];

const Home = () => {
    const { content } = useLanguage();

    return (
        <>
            <Header />
            <Container component="main" maxWidth="lg">
                <section id="home">
                    <Hero />
                </section>
                <Box component="section" id="approach" sx={{ py: { xs: 6, md: 9 } }}>
                    <Approach />
                </Box>
                <Box component="section" id="missions" sx={{ py: { xs: 6, md: 9 } }}>
                    <Experience />
                </Box>
                <Box component="section" id="skills" sx={{ py: { xs: 6, md: 9 } }}>
                    <Skills />
                </Box>
                <Box component="section" id="education" sx={{ py: { xs: 6, md: 9 } }}>
                    <Education />
                </Box>
                <Box component="section" id="projects" sx={{ py: { xs: 6, md: 9 } }}>
                    <Projects />
                </Box>
                {sectionIds.map(id => (
                    <Box component="section" id={id} key={id} sx={{ py: 6 }}>
                        <Typography variant="h2">{content.sections[id]}</Typography>
                    </Box>
                ))}
            </Container>
        </>
    );
};

export default Home;
