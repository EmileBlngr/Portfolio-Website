import { Button } from "@mui/material";
import { useLanguage } from "../lang/LanguageContext.ts";

const LanguageSwitch = () => {
    const { language, setLanguage, content } = useLanguage();
    const nextLanguage = language === 'fr' ? 'en' : 'fr';

    return (
        <Button
            variant="outlined"
            size="small"
            onClick={() => setLanguage(nextLanguage)}
            aria-label={content.languageSwitch}
            lang={nextLanguage}
            sx={{ minWidth: 0, px: 1.25, fontWeight: 700, borderColor: 'divider' }}
        >
            {nextLanguage.toUpperCase()}
        </Button>
    );
};

export default LanguageSwitch;
