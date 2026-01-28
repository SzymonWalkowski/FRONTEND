'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Library, PlusSquare, Heart, Music, Globe } from 'lucide-react'; // Dodano Globe
import { usePlaylists } from '@/context/PlaylistContext';
import { useTranslation } from '@/context/LanguageContext';

const Sidebar = () => {
    const pathname = usePathname();
    const { playlists, createPlaylist } = usePlaylists();

    // ZMIANA: Pobieramy lang i toggleLang
    const { t, lang, toggleLang } = useTranslation();

    const menuItems = [
        { name: t('home'), icon: <Home />, path: '/' },
        { name: t('search'), icon: <Search />, path: '/search' },
        { name: t('library'), icon: <Library />, path: '/library' },
    ];

    const handleCreatePlaylist = () => {
        const name = prompt(t('playlistPrompt'));
        if (name && name.trim() !== "") {
            createPlaylist(name);
        }
    };

    return (
        <nav className="sidebar-container">
            <div className="logo">
                <h1>Walsify</h1>
            </div>

            <ul className="menu-list">
                {menuItems.map((item) => (
                    <li key={item.path}>
                        <Link
                            href={item.path}
                            className={`menu-item ${pathname === item.path ? 'active' : ''}`}
                        >
                            {item.icon}
                            <span>{item.name}</span>
                        </Link>
                    </li>
                ))}
            </ul>

            <div className="playlist-actions">
                <button className="action-btn" onClick={handleCreatePlaylist}>
                    <PlusSquare />
                    <span>{t('createPlaylist')}</span>
                </button>
                <Link href="/library/favorites" className="action-btn">
                    <Heart />
                    <span>{t('favorites')}</span>
                </Link>
            </div>

            <div className="playlists-separator" />

            <div className="playlists-scroll-area">
                <ul className="custom-playlists">
                    {playlists.map((playlist) => (
                        <li key={playlist.id}>
                            <Link
                                href={`/playlist/${playlist.id}`}
                                className={`playlist-link ${pathname === `/playlist/${playlist.id}` ? 'active' : ''}`}
                            >
                                <Music size={16} />
                                <span>{playlist.name}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            {/* DODAJEMY PRZYCISK ZMIANY JĘZYKA NA DOLE */}
            <div className="sidebar-footer">
                <button
                    className="lang-btn"
                    onClick={() => toggleLang(lang === 'pl' ? 'en' : 'pl')}
                >
                    <Globe size={18} />
                    <span>{lang === 'pl' ? 'English' : 'Polski'}</span>
                </button>
            </div>
        </nav>
    );
};

export default Sidebar;