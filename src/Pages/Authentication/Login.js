import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../Contexts/AuthProvider';
import loginImg from "../../../src/assets/MicrosoftTeams-image.png"
import PrimaryButton from '../../Components/button/ButtonPrimary';
import SmallSpinner from '../../Components/Loading/SmallLoading';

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

        logIn(form.email.value, form.password.value)
            .then(() => navigate(from, { replace: true }))
            .catch(error => setError(error.message))
    }

    return (
        <div className='grid lg:grid-cols-2 md:mt-5 lg:mt-0 '>

            <div className='  lg:my-auto lg:p-12 p-10 md:p-20 '>
                <h2 className='text-center text-3xl md:text-4xl font-bold pb-12 text-green-500'>Log In to join Now !</h2>
                <form onSubmit={handleSubmit} className='bg-white shadow-lg rounded-2xl p-4 md:p-20'>

                    <div className="mb-6">
                        <label htmlFor="email" className="block mb-2  font-medium text-green-400">Your E-mail</label>
                        <input
                            id="email"
                            type="email" name="email" className="input border-2 placeholder-gray-200 bg-stone-500 caret-white text-black focus:border-green-500 w-full text-sm" placeholder="E-mail" required
                        />
                    </div>

                    <div className="mb-2">
                        <label htmlFor="password" className="block mb-2  font-medium text-green-400">Your password</label>
                        <input id="password" type="password" name="password" className="input border-2 placeholder-gray-200 bg-stone-500 caret-white text-black focus:border-green-500 w-full text-sm" placeholder="Password" required />
                    </div>
                    <p role='alert' className='text-xl text-red-500 py-3'>{error}</p>
                    <div>
                        <PrimaryButton
                            type='submit'
                            classes='w-full px-8 py-3 font-semibold rounded-md bg-gray-900 hover:bg-gray-700 hover:text-white text-gray-100 transition ease-in-out delay-0 hover:-translate-y-1 hover:scale-110 duration-200 ... '
                        >
                            {loading ? <SmallSpinner></SmallSpinner> : 'Login'}
                        </PrimaryButton>
                    </div>


                </form>


                <div className="my-2 flex items-center justify-center">
                    <div className="bg-gradient-to-r from-green-400 via-green-600 h-1 w-10 md:w-40 lg:w-64"></div>
                    <div className='divider text-sm text-green-500 px-4'>New To Black Cats?</div>
                    <div className="bg-gradient-to-l from-green-400 via-green-600 h-1 w-16 md:w-40 lg:w-64"></div>
                </div>



                <Link className='' to="/register">
                    <div className='grid place-content-center rounded-lg shadow-md p-1 text-white bg-gradient-to-r from-green-400 via-green-600 to-green-400 hover:from-green-500 hover:via-green-700 hover:to-green-500 focus:from-gray-200 focus:via-gray-400 focus:to-gray-200 hover:text-gray-300 hover:cursor-pointer'>
                        <button>Create your Black Cats Account</button>
                    </div>
                </Link>
            </div>

            <div className=' hidden  lg:flex  items-center justify-center  '>
                <img className='rounded w-[720px] h-[405px]' src={loginImg} alt="Two people shopping together" />
            </div>


        </div>
    );
};

export default Login;