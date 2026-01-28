import React from 'react';
import Modal from 'react-modal';
import SignInForm from './SignInForm';
import './SignInModalStyle.css';
Modal.setAppElement('#root');

type Props = {
    isOpen: boolean;
    onClose: () => void;
};


export default function SignInModal({ isOpen, onClose }: Props) {
    return (
        <Modal
            className="ContentSignInModal"
            overlayClassName="OverlaySignInModal"

            isOpen={isOpen}
            onRequestClose={onClose}
        >
            <label className={'titleSignInModal'}>Sign In</label>
            <label className={'textSignInModal'}>Welcome back. No drama, just gifs</label>

            <SignInForm/>
        </Modal>
    );
}