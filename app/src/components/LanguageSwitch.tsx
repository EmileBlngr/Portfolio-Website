import { Button } from "@mui/material";
import { useLanguage } from "../lang/LanguageContext.ts";

const LanguageSwitch = () => {
    const { language, setLanguage, content } = useLanguage();
    const nextLanguage = language === 'fr' ? 'en' : 'fr';
    const code = nextLanguage.toUpperCase();

    return (
        <Button
            variant="outlined"
            size="small"
            onClick={() => setLanguage(nextLanguage)}
            // Le nom accessible commence par le texte visible, pour la commande vocale
            aria-label={`${code}, ${content.languageSwitch}`}
            sx={{ minWidth: 0, px: 1.25, fontWeight: 700, borderColor: 'divider' }}
        >
            {code}
        </Button>
    );
};

export default LanguageSwitch;
