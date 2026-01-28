'use client';

import { useState } from 'react';

export const useAuth = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const login = async (email, password) => {
        setLoading(true);
        setError(null);
        try {
            // Symulacja zapytania API
            await new Promise(res => setTimeout(res, 1000));
            setUser({ email, name: 'Użytkownik Walsify' });
        } catch (err) {
            setError('Błędny email lub hasło');
        } finally {
            setLoading(false);
        }
    };

    const logout = () => setUser(null);

    return { user, loading, error, login, logout };
};