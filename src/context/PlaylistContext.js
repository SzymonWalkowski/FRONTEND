'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import api from '@/lib/api';

const PlaylistContext = createContext();

export const PlaylistProvider = ({ children }) => {
    const { user, isAuthenticated } = useAuth();
    const [playlists, setPlaylists] = useState([]);
    const [favorites, setFavorites] = useState([]);

    // Generujemy unikalny klucz dla zalogowanego użytkownika
    const storageKey = user ? `walsify_data_${user.id}` : null;

    // 1. ŁADOWANIE DANYCH: Kiedy użytkownik się zaloguje, pobierz jego dane
    useEffect(() => {
        if (isAuthenticated && storageKey) {
            const savedData = localStorage.getItem(storageKey);
            if (savedData) {
                const { savedPlaylists, savedFavorites } = JSON.parse(savedData);
                setPlaylists(savedPlaylists || []);
                setFavorites(savedFavorites || []);
            } else {
                // Nowy użytkownik - pusta biblioteka
                setPlaylists([]);
                setFavorites([]);
            }
        } else {
            // Po wylogowaniu - natychmiast czyścimy stan w UI
            setPlaylists([]);
            setFavorites([]);
        }
    }, [isAuthenticated, storageKey]);

    // 2. ZAPISYWANIE DANYCH: Przy każdej zmianie playlist lub ulubionych
    useEffect(() => {
        if (isAuthenticated && storageKey) {
            const dataToSave = {
                savedPlaylists: playlists,
                savedFavorites: favorites
            };
            localStorage.setItem(storageKey, JSON.stringify(dataToSave));
        }
    }, [playlists, favorites, isAuthenticated, storageKey]);

    const createPlaylist = (name) => {
        const newPlaylist = {
            id: Date.now().toString(),
            name: name,
            tracks: []
        };
        setPlaylists(prev => [...prev, newPlaylist]);
    };

    const deletePlaylist = (id) => {
        setPlaylists(prev => prev.filter(p => p.id !== id));
    };

    // ✅ WERSJA Z BACKENDEM (API) + update UI
    const addTrackToPlaylist = async (playlistId, track) => {
        try {
            // (opcjonalnie) ensure track exists w backendzie:
            // await api.post('/tracks/ensure', track);

            // Dodajemy relację playlist-track
            await api.post('/playlists/add-track', {
                playlistId: playlistId,
                trackId: track.id
            });

            // Aktualizacja lokalnego stanu UI (żeby było od razu widać)
            setPlaylists(prev => prev.map(p => {
                if (p.id === playlistId && !p.tracks.find(t => t.id === track.id)) {
                    return { ...p, tracks: [...p.tracks, track] };
                }
                return p;
            }));
        } catch (err) {
            console.error("Błąd dodawania do playlisty:", err);
        }
    };

    const toggleFavorite = (track) => {
        setFavorites(prev => {
            const isFav = prev.find(t => t.id === track.id);
            if (isFav) {
                return prev.filter(t => t.id !== track.id);
            } else {
                return [...prev, track];
            }
        });
    };

    return (
        <PlaylistContext.Provider value={{
            playlists, createPlaylist, deletePlaylist, addTrackToPlaylist,
            favorites, toggleFavorite
        }}>
            {children}
        </PlaylistContext.Provider>
    );
};

export const usePlaylists = () => {
    const context = useContext(PlaylistContext);
    if (!context) {
        throw new Error('usePlaylists must be used within a PlaylistProvider');
    }
    return context;
};
