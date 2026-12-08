import { Box, Container } from "@mui/material";
import Header from "../components/Header.tsx";
import Hero from "../components/Sections/Hero.tsx";
import Approach from "../components/Sections/Approach.tsx";
import Experience from "../components/Sections/Experience.tsx";
import Skills from "../components/Sections/Skills.tsx";
import Education from "../components/Sections/Education.tsx";
import Projects from "../components/Sections/Projects.tsx";
import Contact from "../components/Sections/Contact.tsx";
import Footer from "../components/Footer.tsx";

const Home = () => {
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
                <Box component="section" id="contact" sx={{ pt: { xs: 6, md: 9 } }}>
                    <Contact />
                </Box>
            </Container>
            <Footer />
        </>
    );
};

export default Home;
