import {User} from "../model/types";

export type LoginResponce =
    {
    user: User; // id: number; email: string;
    token: string;
};

export type ApiError =
    {
    message: string;
    code?: number;
};

export async function login (email: string, password: string): Promise<LoginResponce>
{
    const response = await fetch(
        'http://127.0.0.1:8000/api/login',
        {
            method: 'POST',
            headers:
                {
                    'Content-Type': 'application/json',
                },
            body: JSON.stringify({email, password}),
        }
    )
    if (!response.ok){
        const error: ApiError = await response.json();
        throw error;
    }
    return response.json();
}