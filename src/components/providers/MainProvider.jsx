'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ApolloProvider } from '@apollo/client/react';
import { client } from '@/lib/apollo-client';
import { useState } from 'react';

// Importuj brakujące konteksty
import { LanguageProvider } from '@/context/LanguageContext';
import { AuthProvider } from '@/context/AuthContext';
import { PlayerProvider } from '@/context/PlayerContext';
import { PlaylistProvider } from '@/context/PlaylistContext';

export default function MainProvider({ children }) {
    const [queryClient] = useState(() => new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: 1000 * 60 * 5,
                refetchOnWindowFocus: false,
            },
        },
    }));

    return (
        <ApolloProvider client={client}>
            <QueryClientProvider client={queryClient}>
                <LanguageProvider>
                    <AuthProvider>
                        <PlayerProvider>
                            <PlaylistProvider>
                                {children}
                            </PlaylistProvider>
                        </PlayerProvider>
                    </AuthProvider>
                </LanguageProvider>
            </QueryClientProvider>
        </ApolloProvider>
    );
}