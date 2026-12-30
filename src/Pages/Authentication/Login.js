import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../Contexts/AuthProvider';
import AuthLayout from '../../Components/AuthLayout';
import picture from '../../assets/design/login.jpg';

const Login = () => {
    const { logIn, loading } = useContext(AuthContext)
    const [error, setError] = useState('')
    const navigate = useNavigate()
    const location = useLocation()

    const from = location.state?.from?.pathname || '/'

    const handleSubmit = (event) => {
        event.preventDefault()
        const form = event.target;
        setError('')

        logIn(form.elements.email.value, form.elements.password.value)
            .then(() => navigate(from, { replace: true }))
            .catch(error => setError(error.message))
    }

    return (
        <AuthLayout
            picture={picture}
            position="52% 42%"
            title="Welcome back"
            footer={<>New to Black Cats? <Link to="/register" className="inline-block py-2.5 underline-offset-4">Create an account</Link></>}
        >
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="flex min-w-0 flex-col gap-1.5">
                    <label htmlFor="email" className="font-medium">Email</label>
                    <input id="email" name="email" type="email" required autoComplete="email" className="field" />
                </div>
                <div className="flex min-w-0 flex-col gap-1.5">
                    <label htmlFor="password" className="font-medium">Password</label>
                    <input id="password" name="password" type="password" required autoComplete="current-password" className="field" />
                </div>
                {error && <p role="alert" className="m-0 text-[#B3261E]">{error}</p>}
                <button type="submit" disabled={loading} className="btn btn-primary mt-2">
                    {loading ? 'Logging in…' : 'Log in'}
                </button>
            </form>
        </AuthLayout>
    );
};

export default Login;
