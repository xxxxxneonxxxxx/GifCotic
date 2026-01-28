import React from 'react';
import Modal from 'react-modal';
import RegistrationForm from './RegistrationForm';
import './RegistrationModalStyle.css';
Modal.setAppElement('#root');

export default function RegistrationModal({isOpen, onClose}: any) {
    return (
        <Modal
            className="ModalContentRegistrationModal"
            overlayClassName="ModalOverlayRegistrationModal"
            isOpen={isOpen}
            onRequestClose={onClose}
        >
            <label className={'titleRegistrationModal'}>Sign Up</label>
            <label className={'textRegistrationModal'}>juas a minute and you are in</label>
            <RegistrationForm/>
        </Modal>

    );
}