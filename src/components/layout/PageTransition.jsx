'use client';
import { motion } from 'framer-motion';

const PageTransition = ({ children }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }} // Start: niewidoczne i nieco niżej
            animate={{ opacity: 1, y: 0 }}  // Koniec: widoczne na swojej pozycji
            exit={{ opacity: 0, y: -20 }}    // Wyjście: zanikanie w górę
            transition={{ duration: 0.4, ease: "easeOut" }}
        >
            {children}
        </motion.div>
    );
};

export default PageTransition;