import {GifDetails} from '../model/types';

type ApiError ={
    message: string;
    code: number;
};
export type GifDetailsResponse = {
    ok: boolean;
    item: GifDetails;
};

export async function fetchGifDetails(token:string | null, id:number): Promise<GifDetailsResponse>
{
    const response = await fetch('http://127.0.0.1:8000/api/gif_detail',
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({token, id}),
        });
    if (!response.ok)
    {
        const error: ApiError = await response.json();
        throw error;
    }
    const data = await response.json();
    return data;
}

