import TrackCard from './TrackCard';
import { PlayerProvider } from '@/context/PlayerContext';
import { PlaylistProvider } from '@/context/PlaylistContext';
import { AuthProvider } from '@/context/AuthContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

// Dekorator, który otacza komponent wszystkimi potrzebnymi providerami
const withProviders = (Story) => (
    <QueryClientProvider client={queryClient}>
        <AuthProvider>
            <PlayerProvider>
                <PlaylistProvider>
                    <div style={{ width: '300px', padding: '20px', background: '#121212' }}>
                        <Story />
                    </div>
                </PlaylistProvider>
            </PlayerProvider>
        </AuthProvider>
    </QueryClientProvider>
);

export default {
    title: 'Music/TrackCard',
    component: TrackCard,
    decorators: [withProviders],
};

// Podstawowa wersja karty
export const Default = {
    args: {
        track: {
            id: '1',
            title: 'Instant Crush',
            artist: 'Daft Punk',
            cover: 'https://placehold.co/400',
        },
    },
};

// Wersja z bardzo długim tytułem (testowanie UI)
export const LongTitle = {
    args: {
        track: {
            ...Default.args.track,
            title: 'Bardzo długi tytuł utworu który może zepsuć Twój piękny layout',
        },
    },
};