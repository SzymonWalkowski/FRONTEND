import { render, screen, fireEvent } from '@testing-library/react';
import TrackCard from '@/components/music/TrackCard'; // Poprawny alias
import { PlayerProvider } from '@/context/PlayerContext';
import { PlaylistProvider } from '@/context/PlaylistContext';
import { AuthProvider } from '@/context/AuthContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const mockTrack = {
    id: '1',
    title: 'Instant Crush',
    artist: 'Daft Punk', // Tutaj dajemy String, bo tak masz w komponencie
    cover: 'https://placehold.co/400', // Musi być cover, bo tak masz w <img src={track.cover} />
    preview: 'https://test.com/audio.mp3'
};

const queryClient = new QueryClient();

const TestWrapper = ({ children }) => (
    <QueryClientProvider client={queryClient}>
        <AuthProvider>
            <PlayerProvider>
                <PlaylistProvider>
                    {children}
                </PlaylistProvider>
            </PlayerProvider>
        </AuthProvider>
    </QueryClientProvider>
);

describe('TrackCard Component', () => {
    test('powinien poprawnie wyświetlać tytuł i artystę', () => {
        render(<TrackCard track={mockTrack} />, { wrapper: TestWrapper });

        expect(screen.getByText(/Instant Crush/i)).toBeInTheDocument();
        expect(screen.getByText(/Daft Punk/i)).toBeInTheDocument();
    });
});