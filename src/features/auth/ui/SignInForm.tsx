import React, {useState,useEffect} from 'react';
import {useAuth} from '../model/useAuth';
import './SignInFormStyle.css';

export default function SignInForm(){
    const {signIn, error} = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    function handleSubmit(e: React.FormEvent<HTMLFormElement>)
    {
        e.preventDefault();
        signIn(email, password);
    }


    return (
        <form onSubmit={handleSubmit} className={'signInForm'}>
            <div className={'signInFormContainer'}>
                <label>Email</label>
                <input type={'email'}
                       className='EmailSignInForm'
                       value={email}
                       onChange={(e)=>setEmail(e.target.value)}
                       placeholder={'you@example.com'}
                />
            </div>

            <div className="signInFormContainer">
                <label>Password</label>
                <input type={'password'}
                       className='PasswordSignInForm'
                       value={password}
                       onChange={(e)=>setPassword(e.target.value)}
                       placeholder={'Password'}
                />
            </div>

            {error && <div>{error}</div>}

            <button className={'ButtonSignInForm'} type={'submit'}>Sign In</button>

        </form>
    );
}