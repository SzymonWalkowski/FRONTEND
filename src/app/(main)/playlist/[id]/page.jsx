'use client';

import { useParams, useRouter } from 'next/navigation';
import { usePlaylists } from '@/context/PlaylistContext';
import { usePlayer } from '@/context/PlayerContext';
import { Play, Trash2, Clock, Music } from 'lucide-react';
import PageTransition from '@/components/layout/PageTransition';
import { motion } from 'framer-motion';

export default function PlaylistPage() {
    const { id } = useParams();
    const router = useRouter();
    const { playlists, deletePlaylist } = usePlaylists();
    const { setCurrentTrack } = usePlayer();

    const playlist = playlists.find(p => p.id === id);

    if (!playlist) {
        return <div className="error-view">Nie znaleziono playlisty.</div>;
    }

    // Warianty dla rzędów w tabeli
    const tableVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.05 }
        }
    };

    const rowVariants = {
        hidden: { opacity: 0, x: -10 },
        show: { opacity: 1, x: 0 }
    };

    const handleDelete = () => {
        if(confirm('Czy na pewno chcesz usunąć tę playlistę?')) {
            deletePlaylist(id);
            router.push('/'); // Przekierowanie na główną po usunięciu
        }
    };

    return (
        <PageTransition>
            <div className="playlist-view">
                <header className="playlist-header">
                    <motion.div
                        className="playlist-cover"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        <Music size={64} />
                    </motion.div>
                    <div className="playlist-info">
                        <motion.p
                            className="type"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            Playlista
                        </motion.p>
                        <motion.h1
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            {playlist.name}
                        </motion.h1>
                        <p className="stats">{playlist.tracks.length} utworów</p>
                    </div>
                </header>

                <div className="playlist-actions">
                    <motion.button
                        className="play-all"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => playlist.tracks[0] && setCurrentTrack(playlist.tracks[0])}
                    >
                        <Play fill="black" />
                    </motion.button>
                    <button className="delete-playlist" onClick={handleDelete}>
                        Usuń playlistę
                    </button>
                </div>

                <motion.table
                    className="track-table"
                    variants={tableVariants}
                    initial="hidden"
                    animate="show"
                >
                    <thead>
                    <tr>
                        <th>#</th>
                        <th>Tytuł</th>
                        <th><Clock size={18} /></th>
                        <th></th>
                    </tr>
                    </thead>
                    <tbody>
                    {playlist.tracks.map((track, index) => (
                        <motion.tr
                            key={track.id}
                            variants={rowVariants}
                            onDoubleClick={() => setCurrentTrack(track)}
                            whileHover={{ backgroundColor: "rgba(255,255,255,0.1)" }}
                            className="track-row"
                        >
                            <td>{index + 1}</td>
                            <td>
                                <div className="track-cell">
                                    <img src={track.cover} alt="" />
                                    <div>
                                        <p className="t-title">{track.title}</p>
                                        <p className="t-artist">{track.artist}</p>
                                    </div>
                                </div>
                            </td>
                            <td>{track.duration || '3:45'}</td>
                            <td>
                                <button className="remove-track">
                                    <Trash2 size={16} />
                                </button>
                            </td>
                        </motion.tr>
                    ))}
                    </tbody>
                </motion.table>

                {playlist.tracks.length === 0 && (
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="empty-msg"
                    >
                        Twoja playlista jest pusta. Dodaj utwory ze strony głównej!
                    </motion.p>
                )}
            </div>
        </PageTransition>
    );
}