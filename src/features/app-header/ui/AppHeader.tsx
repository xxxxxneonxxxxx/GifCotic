import React from 'react';
import './AppHederStyle.css';

import {HederLayout} from '../../../shared/ui/HederLayout';
import SignInModal from '../../auth/ui/SignInModal';
import RegistrationModal from '../../registration/ui/RegistrationModal';

type Modal = 'signIn' | 'registration' | null;

export default function AppHeader()
{
    const [modal, setModal] = React.useState<Modal>(null);

    return (
        <div className="AppHeder">
            <HederLayout
                left={<div> что-то</div>}
                center={<div/>}
                right={
                    <div>
                        <button onClick={()=> setModal('signIn')}>sign in</button>
                        <span>/</span>
                        <button onClick={()=> setModal('registration')}>Registration</button>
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