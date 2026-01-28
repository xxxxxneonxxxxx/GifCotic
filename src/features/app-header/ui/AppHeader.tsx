import React from 'react';
import {motion} from 'framer-motion';
import './AppHeaderStyle.css';

import {HederLayout} from '../../../shared/ui/HederLayout';
import SignInModal from '../../auth/ui/SignInModal';
import RegistrationModal from '../../registration/ui/RegistrationModal';

type Modal = 'signIn' | 'registration' | null;

export default function AppHeader()
{
    const [modal, setModal] = React.useState<Modal>(null);

    return (
        <div
            className="AppHeder"
        >
            <HederLayout
                left={<label> GifS</label>}
                center={<div/>}
                right={
                    <div>
                        <button className={'ButtonSignIn'} onClick={()=> setModal('signIn')}>sign in</button>
                        <motion.button
                            className={'ButtonRegistration'}
                            onClick={()=> setModal('registration')}
                            initial={{backgroundPosition:'100%,100%'}}
                            whileHover={{backgroundPosition:'25%,100%'}}
                            transition={{ duration: 0.2 }}
                        >
                            Sign Up
                        </motion.button>
                    </div>
                }
            />

            {modal==='signIn' &&
                (
                    <SignInModal
                        isOpen
                        onClose={() => setModal(null)}
                    />
                )
            }

            {modal==='registration' &&
                (
                    <RegistrationModal
                        isOpen
                        onClose={() => setModal(null)}
                    />
                )
            }
        </div>

    );
}