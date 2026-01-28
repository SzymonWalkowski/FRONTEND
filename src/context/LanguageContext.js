'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '@/lib/translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [lang, setLang] = useState('pl');

    // Zapisywanie wyboru użytkownika
    useEffect(() => {
        const savedLang = localStorage.getItem('walsify_lang');
        if (savedLang) setLang(savedLang);
    }, []);

    const toggleLang = (newLang) => {
        setLang(newLang);
        localStorage.setItem('walsify_lang', newLang);
    };

    const t = (key) => translations[lang][key] || key;

    return (
        <LanguageContext.Provider value={{ lang, toggleLang, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useTranslation = () => useContext(LanguageContext);