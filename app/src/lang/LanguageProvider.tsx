import { useEffect, useState, type ReactNode } from "react";
import { LanguageContext, type Language } from "./LanguageContext.ts";
import fr from "./fr.ts";
import en from "./en.ts";

const contents = { fr, en };

// Choix mémorisé, sinon langue du navigateur, sinon français
const getInitialLanguage = (): Language => {
    const saved = localStorage.getItem('language');
    if (saved === 'fr' || saved === 'en') return saved;
    return navigator.language.startsWith('fr') ? 'fr' : 'en';
};

interface LanguageProviderProps {
    children: ReactNode;
}

const LanguageProvider = ({children}: LanguageProviderProps) => {
    const [language, setLanguage] = useState<Language>(getInitialLanguage);
    const content = contents[language];

    useEffect(() => {
        localStorage.setItem('language', language);
        document.documentElement.lang = language;
        document.title = content.meta.title;
        document.querySelector('meta[name="description"]')?.setAttribute('content', content.meta.description);
    }, [language, content]);

    return (
        <LanguageContext.Provider value={{ language, setLanguage, content }}>
            {children}
        </LanguageContext.Provider>
    );
};

export default LanguageProvider;
