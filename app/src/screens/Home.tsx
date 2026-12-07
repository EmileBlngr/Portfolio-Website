import { Box, Container, Typography } from "@mui/material";
import { useLanguage } from "../lang/LanguageContext.ts";
import type { SectionId } from "../interface/IContent.ts";
import Header from "../components/Header.tsx";
import Hero from "../components/Sections/Hero.tsx";

const sectionIds: SectionId[] = ['approach', 'evolution', 'missions', 'skills', 'education', 'projects', 'contact'];

const Home = () => {
    const { content } = useLanguage();

    return (
        <>
            <Header />
            <Container component="main" maxWidth="lg">
                <section id="home">
                    <Hero />
                </section>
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
