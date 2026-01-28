'use client';

import { usePlaylists } from '@/context/PlaylistContext';
import TrackCard from '@/components/music/TrackCard';
import { Heart } from 'lucide-react';
import PageTransition from '@/components/layout/PageTransition';
import { motion } from 'framer-motion';

export default function FavoritesPage() {
    const { favorites } = usePlaylists();

    // Konfiguracja kaskadowego pojawiania się utworów
    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.08 }
        }
    };

    return (
        <PageTransition>
            <div className="favorites-view">
                <header className="favorites-header">
                    {/* Animacja pulsującego serca przy wejściu */}
                    <motion.div
                        className="favorites-icon-box"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", damping: 12, stiffness: 100 }}
                    >
                        <Heart size={120} fill="white" color="white" />
                    </motion.div>

                    <div className="header-text">
                        <motion.p
                            className="type"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            Playlista
                        </motion.p>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                        >
                            Polubione
                        </motion.h1>
                        <motion.div
                            className="stats"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            <strong>Twoja Biblioteka</strong> • {favorites.length} utworów
                        </motion.div>
                    </div>
                </header>

                <div className="tracks-container">
                    {favorites.length > 0 ? (
                        <motion.div
                            className="tracks-grid"
                            variants={containerVariants}
                            initial="hidden"
                            animate="show"
                        >
                            {favorites.map(track => (
                                <TrackCard key={track.id} track={track} />
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div
                            className="empty-favorites"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                        >
                            <p>Tu pojawią się Twoje polubione utwory. <br/>Kliknij serce na karcie dowolnego utworu!</p>
                        </motion.div>
                    )}
                </div>
            </div>
        </PageTransition>
    );
}