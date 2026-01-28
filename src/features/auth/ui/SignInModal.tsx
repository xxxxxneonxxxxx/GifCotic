import React from 'react';
import Modal from 'react-modal';
Modal.setAppElement('#root');

export default function SignInForm({isOpen, onClose}: any) {
    return (
        <Modal isOpen={isOpen} onRequestClose={onClose}>
            <h2>Sign In</h2>
        </Modal>
    );
}