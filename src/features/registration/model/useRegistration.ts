import {useState} from 'react';
import {register} from '../api/register';
import {setSession} from '../../auth/model/session';

export function useRegistration() {
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    async function signUp(email: string, password: string)
    {
        try
        {
            setIsLoading(true);
            const data = await register(email, password);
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
        finally
        {
            setIsLoading(false);
        }
    }

    return {signUp, isLoading,error};
}