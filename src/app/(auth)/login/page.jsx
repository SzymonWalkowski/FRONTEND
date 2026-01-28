'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import PageTransition from '@/components/layout/PageTransition';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';

// Definicja schematu walidacji
const schema = z.object({
    email: z.string().email("Wprowadź poprawny adres e-mail"),
    password: z.string().min(6, "Hasło musi mieć co najmniej 6 znaków"),
});

export default function LoginPage() {
    const { login, error: authError } = useAuth(); // Pobieramy login i ewentualny błąd z serwera
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [localError, setLocalError] = useState(null);
    const router = useRouter();

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(schema)
    });

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        setLocalError(null);

        try {
            // Czekamy na wykonanie logiki logowania z Contextu
            await login(data.email, data.password);
            // Jeśli login się uda, Context zrobi router.push('/')
        } catch (err) {
            // Obsługa błędu, jeśli backend odrzuci żądanie
            console.error("Błąd logowania w komponencie:", err);
            setLocalError(err.response?.data?.message || "Nie udało się zalogować. Spróbuj ponownie.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <PageTransition>
            <div className="auth-container">
                <motion.div
                    className="auth-logo"
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                >
                    <h1>Walsify</h1>
                </motion.div>

                <motion.div
                    className="auth-card"
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                >
                    <h2>Zaloguj się do Walsify</h2>

                    {/* Wyświetlanie błędu z serwera lub lokalnego błędu */}
                    {(authError || localError) && (
                        <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="server-error-banner"
                        >
                            {authError || localError}
                        </motion.div>
                    )}

                    <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
                        <div className="input-group">
                            <label>Adres e-mail</label>
                            <input
                                {...register("email")}
                                type="email"
                                placeholder="Email"
                                disabled={isSubmitting}
                                className={errors.email ? 'input-error' : ''}
                            />
                            {errors.email && (
                                <motion.span
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="error-msg"
                                >
                                    {errors.email.message}
                                </motion.span>
                            )}
                        </div>

                        <div className="input-group">
                            <label>Hasło</label>
                            <input
                                {...register("password")}
                                type="password"
                                placeholder="Hasło"
                                disabled={isSubmitting}
                                className={errors.password ? 'input-error' : ''}
                            />
                            {errors.password && (
                                <motion.span
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="error-msg"
                                >
                                    {errors.password.message}
                                </motion.span>
                            )}
                        </div>

                        <motion.button
                            whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                            whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                            type="submit"
                            disabled={isSubmitting}
                            className={`btn-auth ${isSubmitting ? 'btn-loading' : ''}`}
                        >
                            {isSubmitting ? "LOGOWANIE..." : "ZALOGUJ SIĘ"}
                        </motion.button>
                    </form>

                    <div className="auth-footer">
                        <p>
                            Nie masz konta? <Link href="/register">Zarejestruj się</Link>
                        </p>
                    </div>
                </motion.div>
            </div>
        </PageTransition>
    );
}