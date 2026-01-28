import React from 'react';
import {Gif} from '../model/types';

import GifDetalsModal from '../../gifDetails/ui/GifDetailsModal';

export type RowExtraProps = {
    data: Gif[];
    onClick?: (id:number ) => void;
};

type RowRenderProps = {
    index: number;
    style: React.CSSProperties;
    ariaAttributes: {
        'aria-posinset': number;
        'aria-setsize': number;
        role: 'listitem';
    };
} & RowExtraProps;

export default function GifRow({index, style, data, onClick }: RowRenderProps)
{
    const firstGif = data[index];
    const secondGif = data[index+1];

    if (!firstGif || !secondGif) return <div style={style} />;

    return (
        <div style={style}>
            <img
                src={firstGif.url}
                alt=''
                style={{width: '45%', height: '100%',marginRight: '5%',marginLeft: '2.5%'}}
                onClick={() => onClick?.(firstGif.id)}
            />
            <img
                src={secondGif.url}
                alt=''
                style={{width: '45%', height: '100%'}}
                onClick={() => onClick?.(secondGif.id)}
            />
        </div>
    );
}