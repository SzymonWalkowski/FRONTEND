'use client';

import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

export const useTracks = (query = 'top') => {
    return useQuery({
        queryKey: ['tracks', query],
        queryFn: async () => {
            const { data } = await axios.get(`/api/music?query=${query}`);
            return data;
        },
        placeholderData: (previousData) => previousData,
    });
};