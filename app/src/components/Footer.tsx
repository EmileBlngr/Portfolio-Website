import { Container, Link, Typography } from "@mui/material";
import { useLanguage } from "../lang/LanguageContext.ts";

const Footer = () => {
    const { content } = useLanguage();

    return (
        <Container component="footer" maxWidth="lg" sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, py: 3 }}>
            <Typography sx={{ fontSize: '0.85rem', color: 'text.secondary' }}>Emile Boulanger · 2026</Typography>
            <Link href="#home" underline="hover" sx={{ fontSize: '0.85rem', color: 'text.secondary' }}>
                {content.contactSection.backToTop} ↑
            </Link>
        </Container>
    );
};

export default Footer;
