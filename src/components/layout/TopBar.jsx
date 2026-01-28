'use client';

import { useRouter, usePathname } from 'next/navigation';
import { ChevronLeft, ChevronRight, User, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext'; // Importujemy hook autoryzacji

const TopBar = () => {
    const router = useRouter();
    const pathname = usePathname();
    const { user, isAuthenticated, logout } = useAuth(); // Pobieramy stan z kontekstu

    // Nie pokazujemy TopBaru na stronach logowania/rejestracji
    if (pathname === '/login' || pathname === '/register') return null;

    return (
        <header className="top-bar">
            <div className="nav-arrows">
                <button onClick={() => router.back()} className="arrow-btn" title="Wstecz">
                    <ChevronLeft size={20} />
                </button>
                <button onClick={() => router.forward()} className="arrow-btn" title="Dalej">
                    <ChevronRight size={20} />
                </button>
            </div>

            <div className="auth-buttons">
                {isAuthenticated ? (
                    // Widok dla ZALOGOWANEGO użytkownika
                    <div className="user-section">
                        <div className="user-badge">
                            <div className="user-icon">
                                <User size={16} fill="white" />
                            </div>
                            <span className="username">{user?.username || 'Użytkownik'}</span>
                        </div>

                        <button
                            className="logout-icon-btn"
                            onClick={logout}
                            title="Wyloguj się"
                        >
                            <LogOut size={20} color="#b3b3b3" />
                        </button>
                    </div>
                ) : (
                    // Widok dla NIEZALOGOWANEGO użytkownika
                    <>
                        <button
                            className="btn-register"
                            onClick={() => router.push('/register')}
                        >
                            Zarejestruj się
                        </button>
                        <motion.button
                            className="btn-login"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => router.push('/login')}
                        >
                            Zaloguj się
                        </motion.button>
                    </>
                )}
            </div>
        </header>
    );
};

export default TopBar;