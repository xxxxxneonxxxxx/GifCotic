import React, {useEffect} from 'react';
import './appStyle.css';

import {useAuth} from '../features/auth/model/useAuth';

import AppHeader from '../features/app-header/ui/AppHeader';
import GifGallery from '../features/app-GifFeed/ui/GifGallery';
export default function App()
{
    const { initAuth } = useAuth();

    useEffect(() => {
        initAuth();
    }, []);
    return (
        <div className="App">
            <AppHeader />
            <GifGallery />
        </div>
    );
}