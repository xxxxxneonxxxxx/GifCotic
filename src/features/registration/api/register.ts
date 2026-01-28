import {User} from '../model/types';

export type RegisterResponce = {
        user: User,
        token: string;
    };

export type ApiError = {
        message: string;
        code?: number;
    };
export async function register(email: string, password: string):Promise<RegisterResponce>
{
    const response = await fetch(
        'http://127.0.0.1:8000/api/register',
        {
            method: 'POST',
            headers:
                {
                'content-type': 'application/json',
            },
            body: JSON.stringify({email, password}),
        }
    );
    if (!response.ok)
    {
        const error:ApiError = await response.json();
        throw error;
    }
    return response.json();
}