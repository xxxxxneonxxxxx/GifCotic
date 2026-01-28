import { useAuthStore } from './authStore';
import { User } from './types';

export function setSession(user: User, token: string) {
    useAuthStore.getState().setUser(user);
    localStorage.setItem('token', token);
}