import {useCallback, useEffect, useRef,useState} from 'react';

import {Gif} from './types';
import {loadGifs} from '../api/loadGIf';

type USeGifsOptions = {
    limit?:number;
    installOffset?: number;
}

export function useGifs (options: USeGifsOptions={})
{
    const limit =options.limit ?? 20;
    const installOffset =options.installOffset ?? 0;
    const token = localStorage.getItem('token');

    const [items, setItems] = useState<Gif[]>([]);
    const [offset, setOffset] = useState<number>(installOffset);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [hasMore, setHasMore] = useState<boolean>(true);

    const load = useCallback(
        async () =>
        {
            try
            {
                setLoading(true);
                setError(null);
                console.log(offset, limit);
                const data = await loadGifs(token, offset, limit);
                console.log('data', data);

                if (data.items.length < limit)
                {
                    setHasMore(false);
                }
                setItems(prev => [...prev, ...data.items]);
            }
            catch (error)
            {
                const msg = error instanceof Error ? error.message : 'Unknown error';
                setError(msg);
            }
            finally
            {
                setLoading(false);
            }
        },[offset,limit,token]
    );

    useEffect(() => {void load();}, [load]);

    const lastCallRef = useRef<number>(0);

    const next = useCallback(() =>
    {
        // если в последней итерации прийдет массив который меньше limit
        if (!hasMore) return;

        if (loading) return;


        const now = new Date().getTime();
        if (now-lastCallRef.current < 500) return;
        lastCallRef.current = now;
        setOffset((prev) => prev + limit);
    }, [limit,hasMore,loading]);


    const prev = useCallback(() =>
    {
        setOffset((prev) => Math.max(0, prev - limit));
    }, [limit]);

    const reset = useCallback(() => {setOffset(0);}, []);

    return {items, offset,hasMore, limit, loading, error, next, prev, reset, reload: load,};


}