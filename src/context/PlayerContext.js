'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useAudio } from '@/hooks/useAudio';

const PlayerContext = createContext();

export const PlayerProvider = ({ children }) => {
    const [currentTrack, setCurrentTrack] = useState({
        id: '1',
        title: "Wybierz utwór",
        artist: "Walsify",
        src: "",
        cover: "https://via.placeholder.com/150"
    });

    const [queue, setQueue] = useState([]);
    const [history, setHistory] = useState([]);
    const [isShuffle, setIsShuffle] = useState(false);
    const [isRepeat, setIsRepeat] = useState(false);

    // Wywołujemy hook audio
    const audioData = useAudio(currentTrack?.src);
    const { currentTime, duration, seek, isPlaying, setIsPlaying } = audioData;

    // Automatyczne przechodzenie do następnego utworu po zakończeniu
    useEffect(() => {
        // Dodany mały margines (0.5s), aby uniknąć problemów z precyzją float
        if (duration > 0 && currentTime >= duration - 0.5) {
            if (isRepeat) {
                seek(0);
            } else {
                playNext();
            }
        }
    }, [currentTime, duration, isRepeat]);

    const addToQueue = (track) => {
        setQueue((prev) => [...prev, track]);
    };

    const removeFromQueue = (trackId) => {
        setQueue((prev) => prev.filter(t => t.id !== trackId));
    };

    const playNext = () => {
        if (queue.length > 0) {
            setHistory((prev) => [...prev, currentTrack]);

            let nextTrack;
            if (isShuffle) {
                const randomIndex = Math.floor(Math.random() * queue.length);
                nextTrack = queue[randomIndex];
                setQueue((prev) => prev.filter((_, idx) => idx !== randomIndex));
            } else {
                nextTrack = queue[0];
                setQueue((prev) => prev.slice(1));
            }

            setCurrentTrack(nextTrack);
            // Po zmianie src, useEffect w useAudio.js powinien zresetować czas i odpalić .play()
        }
    };

    const playPrevious = () => {
        if (currentTime > 3) {
            seek(0);
        }
        else if (history.length > 0) {
            const prevTrack = history[history.length - 1];
            setHistory((prev) => prev.slice(0, -1));
            setQueue((prev) => [currentTrack, ...prev]);
            setCurrentTrack(prevTrack);
        }
    };

    const value = {
        currentTrack,
        setCurrentTrack,
        queue,
        addToQueue,
        removeFromQueue,
        playNext,
        playPrevious,
        isShuffle,
        toggleShuffle: () => setIsShuffle(!isShuffle),
        isRepeat,
        toggleRepeat: () => setIsRepeat(!isRepeat),
        ...audioData
    };

    return (
        <PlayerContext.Provider value={value}>
            {children}
        </PlayerContext.Provider>
    );
};

export const usePlayer = () => {
    const context = useContext(PlayerContext);
    if (!context) throw new Error("usePlayer must be used within PlayerProvider");
    return context;
};