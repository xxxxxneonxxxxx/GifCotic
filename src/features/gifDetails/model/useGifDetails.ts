import { useEffect, useState } from 'react';
import type { GifDetails } from './types';

import {fetchGifDetails} from '../api/fetchGifDetails';

export function useGifDetails(id: number) {
    const [details, setDetails] = useState<GifDetails | null>(null);
    const [username, setUsername] = useState<string | null>(null);
    const [userImg, setUserImg] = useState<string | null>(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);



    useEffect(() =>
    {
        let cancelled = false;
        const token = localStorage.getItem('token');
        async function load() {
            setLoading(true);
            setError(null);

            try
            {
                const data = await fetchGifDetails(token, id);
                setDetails(data.item);
            }
            catch (error)
            {
                if (cancelled) return;
                setError(error instanceof Error ? error.message : 'Unknown error');
                setDetails(null);
            }
            finally
            {
                if (!cancelled) setLoading(false);
            }
        }

        if (id) load();

        return () => {cancelled = true;};
    }, [id]);

    return { details, username, userImg, loading, error };
}