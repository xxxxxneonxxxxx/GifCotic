import {User} from '../model/types';

export type ApiError = {
        message: string;
        code?: number;
    };

export async function profileInfo (token:string): Promise<User>
{
    const response = await fetch(
        'http://127.0.0.1:8000/api/profile_info',
        {
            method: 'GET',
            headers:
                {
                    Authorization: `Bearer ${token}`,
                },
        }
    );
    if (!response.ok)
    {
        const error: ApiError = await response.json();
        throw error;
    }
    return response.json();
}