'use client';

import { usePlaylists } from '@/context/PlaylistContext';
import Link from 'next/link';
import { Heart, Music } from 'lucide-react';
import PageTransition from '@/components/layout/PageTransition';
import { motion } from 'framer-motion';

export default function LibraryPage() {
    const { playlists, favorites } = usePlaylists();

    // Warianty dla siatki kafelków
    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <PageTransition>
            <div className="library-view">
                <h1>Twoja biblioteka</h1>

                <motion.div
                    className="library-grid"
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                >
                    {/* Kafelek Polubionych */}
                    <motion.div variants={itemVariants}>
                        <Link href="/library/favorites" className="lib-card favorites-card">
                            <motion.div
                                className="card-inner fav-gradient"
                                whileHover={{ y: -8, boxShadow: "0 12px 24px rgba(0,0,0,0.4)" }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <Heart fill="white" size={40} />
                                <div className="card-text">
                                    <h2>Polubione utwory</h2>
                                    <p>{favorites.length} polubionych</p>
                                </div>
                            </motion.div>
                        </Link>
                    </motion.div>

                    {/* Kafelki Playlist */}
                    {playlists.map(p => (
                        <motion.div key={p.id} variants={itemVariants}>
                            <Link href={`/playlist/${p.id}`} className="lib-card">
                                <motion.div
                                    className="card-inner playlist-bg"
                                    whileHover={{ y: -8, boxShadow: "0 12px 24px rgba(0,0,0,0.4)" }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <Music size={40} color="#b3b3b3" />
                                    <div className="card-text">
                                        <h2>{p.name}</h2>
                                        <p>Playlista • {p.tracks.length} utworów</p>
                                    </div>
                                </motion.div>
                            </Link>
                        </motion.div>
                    ))}

                    {/* Komunikat gdy brak playlist */}
                    {playlists.length === 0 && (
                        <p className="empty-msg">
                            Nie masz jeszcze żadnych playlist. Stwórz swoją pierwszą!
                        </p>
                    )}
                </motion.div>
            </div>
        </PageTransition>
    );
}
