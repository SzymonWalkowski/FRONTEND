'use client';

import { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Repeat, Shuffle, Volume2, ListMusic, X, Trash2 } from 'lucide-react';
import { usePlayer } from '@/context/PlayerContext';

const PlayerBar = () => {
    const {
        currentTrack, isPlaying, togglePlay, currentTime, duration,
        seek, volume, handleVolumeChange, queue, removeFromQueue, playNext, playPrevious,
        isShuffle, toggleShuffle, isRepeat, toggleRepeat
    } = usePlayer();

    const [showQueue, setShowQueue] = useState(false);

    const formatTime = (time) => {
        const min = Math.floor(time / 60) || 0;
        const sec = Math.floor(time % 60) || 0;
        return `${min}:${sec < 10 ? '0' : ''}${sec}`;
    };

    return (
        <div className="player-bar-container">
            {/* LEWA: Info */}
            <div className="player-section-left">
                {currentTrack?.src && (
                    <>
                        <img src={currentTrack.cover} alt="" className="track-image" />
                        <div className="track-meta">
                            <div className="title">{currentTrack.title}</div>
                            <div className="artist">{currentTrack.artist}</div>
                        </div>
                    </>
                )}
            </div>

            {/* ŚRODEK: Kontrole */}
            <div className="player-section-center">
                <div className="playback-buttons">
                    <button className={`control-btn ${isShuffle ? 'active' : ''}`} onClick={toggleShuffle}><Shuffle size={18} /></button>
                    <button className="control-btn" onClick={playPrevious}><SkipBack size={22} fill="currentColor" /></button>
                    <button className="play-pause-circle" onClick={togglePlay}>
                        {isPlaying ? <Pause size={24} fill="black" /> : <Play size={24} fill="black" />}
                    </button>
                    <button className="control-btn" onClick={playNext}><SkipForward size={22} fill="currentColor" /></button>
                    <button className={`control-btn ${isRepeat ? 'active' : ''}`} onClick={toggleRepeat}><Repeat size={18} /></button>
                </div>
                <div className="progress-wrapper">
                    <span className="time-text">{formatTime(currentTime)}</span>
                    <input type="range" className="progress-slider" min="0" max={duration || 0} value={currentTime || 0} onChange={(e) => seek(Number(e.target.value))} />
                    <span className="time-text">{formatTime(duration)}</span>
                </div>
            </div>

            {/* PRAWA: Głośność i Kolejka */}
            <div className="player-section-right">
                <button
                    className={`queue-trigger ${showQueue ? 'active' : ''}`}
                    onClick={() => setShowQueue(!showQueue)}
                >
                    <ListMusic size={20} />
                </button>
                <div className="volume-group">
                    <Volume2 size={18} />
                    <input type="range" min="0" max="1" step="0.01" value={volume} onChange={(e) => handleVolumeChange(Number(e.target.value))} />
                </div>

                {/* POPOVER KOLEJKI - WYŚWIETLANY WARUNKOWO */}
                {showQueue && (
                    <div className="queue-popover">
                        <div className="queue-header">
                            <h3>Kolejka</h3>
                            <button onClick={() => setShowQueue(false)}><X size={18} /></button>
                        </div>
                        <div className="queue-list">
                            {queue.length > 0 ? queue.map((track, index) => (
                                <div key={`${track.id}-${index}`} className="queue-item">
                                    <img src={track.cover} alt="" />
                                    <div className="q-info">
                                        <p>{track.title}</p>
                                        <span>{track.artist}</span>
                                    </div>
                                    <button className="remove-btn" onClick={() => removeFromQueue(track.id)}>
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            )) : <p className="empty-msg">Kolejka jest pusta</p>}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PlayerBar;