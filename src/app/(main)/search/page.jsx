'use client';

import { useState } from 'react';
import { useTracks } from '@/hooks/useTracks';
import TrackCard from '@/components/music/TrackCard';
import { Search as SearchIcon } from 'lucide-react';
import { useDebounce } from '@/hooks/useDebounce';
import PageTransition from '@/components/layout/PageTransition';
import { motion, AnimatePresence } from 'framer-motion';

export default function SearchPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const debouncedTerm = useDebounce(searchTerm, 500);
    const { data: tracks, isLoading } = useTracks(debouncedTerm || 'top');

    // Warianty dla siatki wyników
    const gridVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.05 }
        }
    };

    return (
        <PageTransition>
            <div className="search-page">
                <div className="search-header-container">
                    {/* Animacja paska wyszukiwania przy wejściu */}
                    <motion.div
                        className="search-bar"
                        initial={{ width: "0%", opacity: 0 }}
                        animate={{ width: "100%", opacity: 1 }}
                        transition={{ duration: 0.5, ease: "circOut" }}
                    >
                        <SearchIcon color="#121212" size={20} />
                        <input
                            type="text"
                            placeholder="Artyści, utwory lub podcasty"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </motion.div>
                </div>

                <div className="search-results-section">
                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        key={debouncedTerm} // Klucz sprawia, że tytuł reanimuje się przy zmianie frazy
                    >
                        {debouncedTerm ? `Wyniki dla: ${debouncedTerm}` : 'Popularne teraz'}
                    </motion.h2>

                    <AnimatePresence mode="wait">
                        {isLoading ? (
                            <motion.p
                                key="loading"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="loading-text"
                            >
                                Przeszukiwanie Deezer API...
                            </motion.p>
                        ) : (
                            <motion.div
                                key="results"
                                className="tracks-grid"
                                variants={gridVariants}
                                initial="hidden"
                                animate="show"
                            >
                                {tracks?.map(track => (
                                    <TrackCard key={track.id} track={track} />
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </PageTransition>
    );
}