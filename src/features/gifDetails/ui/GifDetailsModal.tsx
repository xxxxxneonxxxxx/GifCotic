import React, { useEffect, useState } from 'react';
import Modal from 'react-modal';
import './GifDetalsModalStyle.css';

import {useGifDetails} from '../model/useGifDetails';

type Props = {
    id:number,
    isModalOpen: boolean,
    isModalClose: ()=>void,
}

export default function GifDetailsModal({id,isModalOpen,isModalClose}: Props)
{
    const {details, loading, error} = useGifDetails(id);

    useEffect(()=>{
        console.log('data',details);
    },[details]);

    if (!isModalOpen) return null;

    return (
        <Modal
            isOpen onRequestClose={isModalClose}
            className="GifDetailsModal"
            overlayClassName="GifDetailsOverlayModal"
        >
            {loading && <div>Loading...</div>}
            {error && <div style={{color: 'crimson'}}>{error}</div>}
            {details && (
                <>
                    <p className={'GifDetailsModalTitle'}>{details.name}</p>
                    <img src={details.url}/>
                    <div>
                        <p>{details.username}</p>
                        <img src={details.userImg}/>
                    </div>
                </>
            )}
        </Modal>
    );
}