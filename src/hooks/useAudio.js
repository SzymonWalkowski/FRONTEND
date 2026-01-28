'use client';
import { useState, useEffect, useRef } from 'react';

export const useAudio = (url) => {
    // Używamy useRef, aby mieć jeden stały obiekt Audio
    const audio = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(0.5);

    useEffect(() => {
        if (typeof Audio !== 'undefined' && !audio.current) {
            audio.current = new Audio(url);
        }

        const curr = audio.current;

        // FUNKCJE OBSŁUGI
        const setAudioData = () => setDuration(curr.duration);
        const setAudioTime = () => setCurrentTime(curr.currentTime);
        const handleEnd = () => setIsPlaying(false);

        curr.addEventListener('loadeddata', setAudioData);
        curr.addEventListener('timeupdate', setAudioTime);
        curr.addEventListener('ended', handleEnd);

        // KLUCZOWY MOMENT: Zmiana piosenki
        if (url) {
            curr.src = url;
            curr.load(); // Wymuś załadowanie nowego źródła
            curr.currentTime = 0; // RESET CZASU

            // Autoplay po zmianie utworu
            curr.play()
                .then(() => setIsPlaying(true))
                .catch(() => setIsPlaying(false));
        }

        return () => {
            curr.removeEventListener('loadeddata', setAudioData);
            curr.removeEventListener('timeupdate', setAudioTime);
            curr.removeEventListener('ended', handleEnd);
        };
    }, [url]); // Reaguje na każdą zmianę adresu utworu

    const togglePlay = () => {
        if (isPlaying) {
            audio.current.pause();
        } else {
            audio.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    const seek = (time) => {
        if (audio.current) {
            audio.current.currentTime = time;
            setCurrentTime(time);
        }
    };

    const handleVolumeChange = (val) => {
        if (audio.current) {
            audio.current.volume = val;
            setVolume(val);
        }
    };

    return { isPlaying, currentTime, duration, togglePlay, seek, volume, handleVolumeChange, setIsPlaying };
};