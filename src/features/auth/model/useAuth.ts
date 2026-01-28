import {useState} from 'react';

import {useAuthStore} from './authStore';
import {User} from './types';
import {login} from '../api/login';
import {profileInfo} from '../api/profileInfo';
import {setSession} from './session';

export function useAuth()
{
    const {setUser}= useAuthStore();
    const [error, setError]= useState<string | null>(null);

    async function initAuth()
    {
        const token = localStorage.getItem('token');
        if (!token)
        {
            console.log('No token provided');
            setUser(null);
            return;
        }
        try
        {
            const data = await profileInfo(token);
            console.log(data);
            setSession(data, token);
        }
        catch(error)
        {
            localStorage.removeItem('token');
            setUser(null);
            console.log(error);
        }
    }

    async function signIn(email: string, password: string)
    {
        try
        {
            const data = await login(email, password);
            console.log(data);
            setSession(data.user, data.token);
            setError(null);
        }
        catch (error)
        {
            const msg =
                (error && typeof error === 'object' && 'message' in error)
                    ? String(error.message)
                    : 'Unknown error';

            setError(msg);
        }
    }

    function logout()
    {
        setUser(null);
        localStorage.removeItem('token');
    }
    return {signIn, logout, initAuth, error };
}

