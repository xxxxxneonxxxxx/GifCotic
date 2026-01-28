import React from 'react';
import './headerStyle.css';

type Props = {
    left?: React.ReactNode;
    center?: React.ReactNode;
    right?: React.ReactNode;
};

export function HederLayout({left,center,right}:Props){
    return (
        <header className="header">
            <div className="left">{left}</div>
            <div className="center">{center}</div>
            <div className="right">{right}</div>
        </header>
    );
}