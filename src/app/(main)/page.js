'use client';

import { useTracks } from '@/hooks/useTracks';
import TrackCard from '@/components/music/TrackCard';
import PageTransition from '@/components/layout/PageTransition';
import { motion } from 'framer-motion';

export default function HomePage() {
    const { data: trending, isLoading: load1 } = useTracks('top');
    const { data: chill, isLoading: load2 } = useTracks('lofi');

    // Konfiguracja dla animacji wchodzenia kart jedna po drugiej
    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1 // 0.1s odstępu między każdą kartą
            }
        }
    };

    return (
        <PageTransition>
            <div className="home-view">
                {/* Sekcja Hero */}
                <header className="home-hero">
                    <div className="hero-content">
                        <span className="badge">NOWOŚĆ</span>
                        <h1>Walsify Discover</h1>
                        <p>Twoja codzienna dawka świeżej muzyki prosto z Deezer API.</p>
                    </div>
                </header>

                {/* Sekcja 1: Trendy */}
                <section className="home-section">
                    <h2 className="section-title">Dzisiejsze hity</h2>
                    {load1 ? (
                        <div className="skeleton-grid">Ładowanie trendów...</div>
                    ) : (
                        <motion.div
                            className="tracks-grid"
                            variants={containerVariants}
                            initial="hidden"
                            animate="show"
                        >
                            {trending?.slice(0, 6).map(track => (
                                <TrackCard key={track.id} track={track} />
                            ))}
                        </motion.div>
                    )}
                </section>

                {/* Sekcja 2: Chillout */}
                <section className="home-section">
                    <h2 className="section-title">Relaks i Focus</h2>
                    {load2 ? (
                        <div className="skeleton-grid">Przygotowujemy playlistę...</div>
                    ) : (
                        <motion.div
                            className="tracks-grid"
                            variants={containerVariants}
                            initial="hidden"
                            animate="show"
                        >
                            {chill?.slice(0, 6).map(track => (
                                <TrackCard key={track.id} track={track} />
                            ))}
                        </motion.div>
                    )}
                </section>
            </div>
        </PageTransition>
    );
}