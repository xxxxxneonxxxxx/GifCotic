import React from 'react';
import Modal from 'react-modal';
Modal.setAppElement('#root');

export default function RegistrationForm({isOpen, onClose}: any) {
    return (
        <Modal isOpen={isOpen} onRequestClose={onClose}>
            <h2>Regist</h2>
            <RegistrationForm OnClose={onClose} />
        </Modal>
    );
}