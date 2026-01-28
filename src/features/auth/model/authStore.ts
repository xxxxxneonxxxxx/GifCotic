import {User} from './types';
import {create} from 'zustand/react';

type AuthState = {
    isLoggedIn: boolean;
    user: User | null;
};

type AuthActions = {
    setUser: (user: User | null) => void;
};

export const useAuthStore = create<AuthState & AuthActions>((set) =>
    (
        {
            isLoggedIn: false,
            user: null,

            setUser: (user) => set({
                user,
                isLoggedIn: Boolean(user),
            }),
        }
    )
);