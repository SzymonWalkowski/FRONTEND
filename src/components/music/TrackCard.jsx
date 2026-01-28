'use client';

import { memo } from 'react';
import { Play, Pause, Heart, ListPlus } from 'lucide-react';
import { usePlayer } from '@/context/PlayerContext';
import { usePlaylists } from '@/context/PlaylistContext';
import { motion } from 'framer-motion';

const TrackCard = memo(({ track }) => {
    const { setCurrentTrack, togglePlay, currentTrack, isPlaying, addToQueue } = usePlayer();
    const { playlists, addTrackToPlaylist, favorites, toggleFavorite } = usePlaylists();

    const isCurrent = currentTrack?.id === track.id;
    const isFavorite = favorites.some(f => f.id === track.id);

    const handleInstantPlay = () => {
        if (isCurrent) {
            togglePlay();
        } else {
            setCurrentTrack(track);
        }
    };

    const handleAction = (e, callback) => {
        e.stopPropagation();
        callback();
    };

    return (
        <motion.div
            className={`track-card ${isCurrent ? 'active-track' : ''}`}
            onClick={handleInstantPlay}
            style={{ cursor: 'pointer' }}
        >
            <div className="image-container">
                <img src={track.cover} alt={track.title} />
                <div className={`play-overlay ${isCurrent && isPlaying ? 'playing' : ''}`}>
                    {isCurrent && isPlaying ? (
                        <Pause fill="white" color="white" size={32} />
                    ) : (
                        <Play fill="white" color="white" size={32} />
                    )}
                </div>
            </div>

            <div className="info">
                <p className="title">{track.title}</p>
                <div className="info-footer">
                    <p className="artist">{track.artist?.name || track.artist}</p>

                    <div className="actions-wrapper">
                        {/* Dodaj do kolejki */}
                        <button
                            className="icon-action"
                            onClick={(e) => handleAction(e, () => addToQueue(track))}
                            title="Dodaj do kolejki"
                        >
                            <ListPlus size={18} color="#b3b3b3" />
                        </button>

                        {/* Ulubione (Serce) */}
                        <button
                            className={`fav-btn ${isFavorite ? 'active' : ''}`}
                            onClick={(e) => handleAction(e, () => toggleFavorite(track))}
                        >
                            <Heart
                                size={18}
                                fill={isFavorite ? "#1db954" : "none"}
                                color={isFavorite ? "#1db954" : "#b3b3b3"}
                            />
                        </button>

                        {/* Wybór playlisty */}
                        {playlists.length > 0 && (
                            <select
                                className="playlist-select"
                                onClick={(e) => e.stopPropagation()}
                                onChange={(e) => {
                                    addTrackToPlaylist(e.target.value, track);
                                    e.target.value = "";
                                }}
                                defaultValue=""
                            >
                                <option value="" disabled>+</option>
                                {playlists.map(p => (
                                    <option key={p.id} value={p.id}>{p.name}</option>
                                ))}
                            </select>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
});

export default TrackCard;
