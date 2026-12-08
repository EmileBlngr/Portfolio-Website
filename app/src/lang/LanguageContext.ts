import { createContext, useContext } from "react";
import type { IContent } from "../interface/IContent.ts";
import fr from "./fr.ts";

export type Language = 'fr' | 'en';

interface LanguageContextValue {
    language: Language;
    setLanguage: (language: Language) => void;
    content: IContent;
}

export const LanguageContext = createContext<LanguageContextValue>({
    language: 'fr',
    setLanguage: () => {},
    content: fr,
});

export const useLanguage = () => useContext(LanguageContext);
