import { Box, Button, styled, Typography } from "@mui/material";
import { useLanguage } from "../../lang/LanguageContext.ts";
import { photoEmile } from "../../assets/_export.tsx";
import contact from "../../data/contact.ts";

const Eyebrow = styled(Typography)(({ theme }) => ({
    fontSize: '0.8rem',
    fontWeight: 700,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: theme.palette.primary.main,
    marginBottom: theme.spacing(1.5),
}));

// La photo est détourée : le fond bleu clair du cercle remplace l'arrière-plan
const Portrait = styled(Box)(({ theme }) => ({
    width: 112,
    height: 112,
    borderRadius: '50%',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
    backgroundColor: theme.palette.primary.light,
    '& img': {
        width: '125%',
        height: 'auto',
        flexShrink: 0,
    },
    // Au-dessus du nom sur mobile, à droite du texte sur ordinateur
    [theme.breakpoints.up('md')]: {
        order: 1,
        width: 260,
        height: 260,
    },
}));

const Availability = styled(Box)(({ theme }) => ({
    display: 'inline-flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    padding: theme.spacing(1, 1.5),
    marginBottom: theme.spacing(3.5),
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.primary.light,
    color: theme.palette.primary.main,
    fontWeight: 600,
    fontSize: '0.9rem',
    '&::before': {
        content: '""',
        flexShrink: 0,
        width: 8,
        height: 8,
        borderRadius: '50%',
        backgroundColor: theme.palette.primary.main,
    },
}));

const SecondaryButton = styled(Button)(({ theme }) => ({
    color: theme.palette.text.primary,
    backgroundColor: theme.palette.background.surface,
    '&:hover': {
        backgroundColor: theme.palette.divider,
    },
})) as typeof Button;

const Hero = () => {
    const { content } = useLanguage();

    return (
        <Box
            sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '1fr auto' },
                alignItems: 'center',
                gap: { xs: 2.5, md: 8 },
                py: { xs: 5, md: 9 },
            }}
        >
            <Portrait>
                <img src={photoEmile} alt="" width={650} height={452} />
            </Portrait>
            <Box sx={{ maxWidth: 640 }}>
                <Eyebrow>{content.hero.title}</Eyebrow>
                <Typography variant="h1">Emile Boulanger</Typography>
                <Typography variant="h3" component="p" sx={{ color: 'text.secondary', fontWeight: 600, mt: 1.5, mb: 2.5 }}>
                    {content.hero.subtitle}
                </Typography>
                <Typography sx={{ fontSize: '1.05rem', mb: 2.5 }}>
                    {content.hero.pitch}
                </Typography>
                <Availability>{content.hero.availability}</Availability>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25 }}>
                    <Button
                        variant="contained"
                        disableElevation
                        size="large"
                        href={contact.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{ width: { xs: '100%', sm: 'auto' } }}
                    >
                        {content.hero.resume}
                    </Button>
                    <SecondaryButton size="large" href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                        {content.hero.linkedin}
                    </SecondaryButton>
                    <SecondaryButton size="large" href="#contact">
                        {content.hero.contact}
                    </SecondaryButton>
                </Box>
            </Box>
        </Box>
    );
};

export default Hero;
