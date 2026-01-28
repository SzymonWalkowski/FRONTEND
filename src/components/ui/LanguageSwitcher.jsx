'use client';
import { useTranslation } from '@/context/LanguageContext';

const LanguageSwitcher = () => {
    const { lang, toggleLang } = useTranslation();

    return (
        <div className="language-switcher">
            <button
                className={lang === 'pl' ? 'active' : ''}
                onClick={() => toggleLang('pl')}
            >
                PL
            </button>
            <span>|</span>
            <button
                className={lang === 'en' ? 'active' : ''}
                onClick={() => toggleLang('en')}
            >
                EN
            </button>

            <style jsx>{`
                .language-switcher {
                    display: flex;
                    gap: 8px;
                    align-items: center;
                    color: #b3b3b3;
                    font-size: 14px;
                }
                button {
                    background: none;
                    border: none;
                    color: inherit;
                    cursor: pointer;
                    font-weight: bold;
                    transition: color 0.2s;
                }
                button.active {
                    color: #1db954; /* Spotify green */
                }
                button:hover {
                    color: white;
                }
            `}</style>
        </div>
    );
};

export default LanguageSwitcher;