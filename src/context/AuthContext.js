'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const router = useRouter();

    useEffect(() => {
        const token = localStorage.getItem('walsify_access');
        const savedUser = localStorage.getItem('walsify_logged_user');

        if (token && savedUser) {
            setUser(JSON.parse(savedUser));
            setIsAuthenticated(true);
        }

        setLoading(false);
    }, []);

    // REJESTRACJA (przez API)
    const registerUser = async (email, password, username) => {
        setLoading(true);
        try {
            // Uderzamy do Twojego backendowego endpointu v1/auth/register
            await api.post('/auth/register', { email, password, username });

            // Po udanej rejestracji od razu logujemy lub przekierowujemy do logowania
            router.push('/login');
            return true;
        } catch (err) {
            setError(err.response?.data?.message || 'Błąd rejestracji');
            return false;
        } finally {
            setLoading(false);
        }
    };

    // LOGOWANIE (API)
    const login = async (email, password) => {
        setLoading(true);
        setError(null);

        try {
            const res = await api.post('/auth/login', { email, password });

            // Backend zwraca { status: 'success', accessToken, user }
            const { accessToken, user } = res.data;

            localStorage.setItem('walsify_access', accessToken);
            localStorage.setItem('walsify_logged_user', JSON.stringify(user));

            setUser(user);
            setIsAuthenticated(true);

            router.push('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Błąd logowania');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);

        localStorage.removeItem('walsify_access');
        localStorage.removeItem('walsify_logged_user');

        router.push('/login');
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                registerUser,
                logout,
                isAuthenticated,
                loading,
                error
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
