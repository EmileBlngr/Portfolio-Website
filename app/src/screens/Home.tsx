import { Box, Container, Typography } from "@mui/material";
import { useLanguage } from "../lang/LanguageContext.ts";
import type { SectionId } from "../interface/IContent.ts";
import LanguageSwitch from "../components/LanguageSwitch.tsx";

const sectionIds: SectionId[] = ['home', 'approach', 'evolution', 'missions', 'skills', 'education', 'projects', 'contact'];

const Home = () => {
    const { content } = useLanguage();

    return (
        <Container maxWidth="md">
            <Box component="header" sx={{ display: 'flex', justifyContent: 'flex-end', py: 2 }}>
                <LanguageSwitch />
            </Box>
            <main>
                {sectionIds.map(id => (
                    <Box component="section" id={id} key={id} sx={{ py: 6 }}>
                        <Typography variant="h2">{content.sections[id]}</Typography>
                    </Box>
                ))}
            </main>
        </Container>
    );
};

export default Home;
