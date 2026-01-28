export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('query') || 'top';

    const url = query === 'top'
        ? 'https://api.deezer.com/chart/0/tracks'
        : `https://api.deezer.com/search?q=${query}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        // Mapujemy dane Deezera na nasz format Walsify
        const tracks = (data.data || data.tracks.data).map(track => ({
            id: track.id.toString(),
            title: track.title,
            artist: track.artist.name,
            cover: track.album.cover_medium,
            src: track.preview, // 30-sekundowy fragment wysokiej jakości
            duration: track.duration
        }));

        return Response.json(tracks);
    } catch (error) {
        return Response.json({ error: 'Failed to fetch music' }, { status: 500 });
    }
}