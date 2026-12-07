import { Button } from "@mui/material";
import { useLanguage } from "../lang/LanguageContext.ts";

const LanguageSwitch = () => {
    const { language, setLanguage, content } = useLanguage();
    const nextLanguage = language === 'fr' ? 'en' : 'fr';

    return (
        <Button
            onClick={() => setLanguage(nextLanguage)}
            aria-label={content.languageSwitch}
            lang={nextLanguage}
        >
            {nextLanguage.toUpperCase()}
        </Button>
    );
};

export default LanguageSwitch;
