import React,{useEffect,useState} from 'react';
import {useRegistration} from '../model/useRegistration';
import './RegistrahionFormStyle.css';
export default function RegistrationForm(){

    const {signUp, error} = useRegistration();
    const [errorPassword, setErrorPassword] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [confirmpassword,setconfirmpassword] = useState<string>('');


    function handleSubmit(e: React.FormEvent<HTMLFormElement>)
    {
        if (password && confirmpassword){
            e.preventDefault();
            signUp(email,password);
        }
        else{
            setErrorPassword('the passwords don\'t match');
        }
    }


    return (
        <form className={'RegistrationForm'} onSubmit={handleSubmit}>
            <div className="RegistrationFormContainer">
                <label htmlFor="email">Email</label>
                <input className={'RegistrationFormEmail'} type="email" value={email} placeholder={'you@example.com'}
                       onChange={(e) => setEmail(e.target.value)}/>
            </div>

            <div className="RegistrationFormContainer">
                <label htmlFor="password">Password</label>
                <input className={'RegistrationFormPassword'} type="password" value={password}
                       onChange={(e) => setPassword(e.target.value)}/>
            </div>

            <div className="RegistrationFormContainer">
                <label htmlFor="password">Confirm password</label>
                <input className={'RegistrationFormPassword'} type="password" value={password}
                       onChange={(e) => setconfirmpassword(e.target.value)}/>
            </div>

            <button className={'RegistrationFormButton'} type="submit">Submit</button>
            {error && <div>{error}</div>}
            {errorPassword && <div>{errorPassword}</div>}

        </form>
    );
}