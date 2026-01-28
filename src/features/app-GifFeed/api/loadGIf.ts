import {Gif} from '../model/types';
export type VideoResponce = {
        items: Gif[]; // id: number; url: string;
    };

export type ApiError = {
        message: string;
        code?: number;
    };

export async function loadGifs (token: string | null, offset: number, limit:number): Promise<VideoResponce>
{
    const response = await fetch(
        'http://127.0.0.1:8000/api/gifs',
        {
            method: 'POST',
            headers:
                {
                    'Content-Type': 'application/json',
                },
            body: JSON.stringify({token, limit, offset}),
        }
    );
    if (!response.ok)
    {
        const error: ApiError = await response.json();
        throw error;
    }

    return response.json();
}