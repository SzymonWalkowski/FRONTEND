'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // Dodany import
import { useAuth } from '@/context/AuthContext'; // Dodany import
import PageTransition from '@/components/layout/PageTransition';
import { motion } from 'framer-motion';

const schema = z.object({
    username: z.string().min(3, "Nazwa musi mieć min. 3 znaki"),
    email: z.string().email("Wprowadź poprawny adres e-mail"),
    password: z.string().min(6, "Hasło musi mieć co najmniej 6 znaków"),
    confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
    message: "Hasła nie są identyczne",
    path: ["confirmPassword"],
});

export default function RegisterPage() {
    const router = useRouter(); // Inicjalizacja routera
    const { registerUser } = useAuth(); // Pobranie funkcji z kontekstu

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(schema)
    });

    const onSubmit = (data) => {
        // Wywołanie funkcji z AuthContext
        const success = registerUser(data.email, data.password, data.username);

        if (success) {
            alert("Konto utworzone! Teraz możesz się zalogować.");
            router.push('/login');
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
                    <h2>Dołącz do Walsify</h2>

                    <form className="auth-form" onSubmit={handleSubmit(onSubmit)}>
                        <div className="input-group">
                            <label>Nazwa użytkownika</label>
                            <input
                                {...register("username")}
                                type="text"
                                placeholder="Jak Cię nazywać?"
                                className={errors.username ? 'input-error' : ''}
                            />
                            {errors.username && (
                                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="error-msg">
                                    {errors.username.message}
                                </motion.span>
                            )}
                        </div>

                        <div className="input-group">
                            <label>Adres e-mail</label>
                            <input
                                {...register("email")}
                                type="email"
                                placeholder="Email"
                                className={errors.email ? 'input-error' : ''}
                            />
                            {errors.email && (
                                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="error-msg">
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
                                className={errors.password ? 'input-error' : ''}
                            />
                            {errors.password && (
                                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="error-msg">
                                    {errors.password.message}
                                </motion.span>
                            )}
                        </div>

                        <div className="input-group">
                            <label>Powtórz hasło</label>
                            <input
                                {...register("confirmPassword")}
                                type="password"
                                placeholder="Powtórz hasło"
                                className={errors.confirmPassword ? 'input-error' : ''}
                            />
                            {errors.confirmPassword && (
                                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="error-msg">
                                    {errors.confirmPassword.message}
                                </motion.span>
                            )}
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            type="submit"
                            className="btn-auth"
                        >
                            ZAREJESTRUJ SIĘ
                        </motion.button>
                    </form>

                    <div className="auth-footer">
                        <p>
                            Masz już konto? <Link href="/login">Zaloguj się</Link>
                        </p>
                    </div>
                </motion.div>
            </div>
        </PageTransition>
    );
}