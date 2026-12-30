import React, { useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../Contexts/AuthProvider';
import toast from 'react-hot-toast';
import SmallSpinner from '../../Components/Loading/SmallLoading';
import PrimaryButton from '../../Components/button/ButtonPrimary';
import registerImage from "../../assets/BackgroundCat.avif"
import { uploadImage } from '../../api/images';

const Register = () => {
    const { createUser, loading, setLoading } = useContext(AuthContext)

    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || '/';

    const handleSubmit = async (e) => {
        e.preventDefault()

        const form = e.target;
        const photoFile = form.elements.photo.files[0];
        setLoading(true)

        // The photo is optional, so a failed upload does not stop the sign up.
        let photo = '';
        if (photoFile) {
            try {
                photo = await uploadImage(photoFile)
            } catch (error) {
                toast.error(`${error.message}. You can add a photo later.`)
            }
        }

        createUser({
            name: form.elements.name.value,
            email: form.elements.email.value,
            password: form.elements.password.value,
            role: form.elements.role.value,
            photo,
        })
            .then(() => {
                toast.success('Welcome to Black Cats! Enjoy shopping')
                navigate(from, { replace: true })
            })
            .catch(error => toast.error(error.message))
    }

    return (
        <div className='grid lg:grid-cols-2 md:mt-5 lg:mt-0'>

            <div className=' lg:my-auto lg:px-5 p-10 md:p-5  '>
                <h2 className='text-center text-3xl md:text-4xl font-bold pb-10 text-green-500 '>Register!</h2>
                <form onSubmit={handleSubmit} className='bg-gray-300 shadow-lg rounded-2xl p-4 lg:p-5 md:p-16'>

                    <div className="mb-1">
                        <label htmlFor="name" className="block mb-1 text-green-400 font-semibold">Your Full Name</label>
                        <input id="name" type="text" name="name" className="input input-sm border-2 placeholder-white bg-stone-500 caret-white text-black focus:border-green-500 w-full text-sm" placeholder="Name" required />
                    </div>
                    <div className="mb-1">
                        <label htmlFor="email" className="block mb-2  font-medium text-green-400">Your E-mail</label>
                        <input id="email" type="email" name="email" className="input input-sm border-2 placeholder-white bg-stone-500 caret-white text-black focus:border-green-500 w-full text-sm" placeholder="E-mail" required />
                    </div>
                    <div className="mb-1">
                        <label htmlFor="photo" className="block mb-2  font-semibold text-green-400">Your photo (optional)</label>
                        <input id="photo" name="photo" type="file" accept="image/*" className="block w-full text-xs text-slate-500" />
                    </div>
                    <div className="mb-1">
                        <label htmlFor="password" className="block mb-1  font-medium text-green-400">Your password</label>
                        <input id="password" type="password" name="password" minLength={8} className="input input-sm border-2 placeholder-white bg-stone-500 caret-white text-black focus:border-green-500 w-full text-sm" placeholder="Password" required />
                    </div>

                    <label htmlFor="role" className="sr-only">Account type</label>
                    <select id="role" name='role' className="select select-sm  w-full max-w-xs py-1 text-white text-sm bg-stone-500">
                        <option>Buyer</option>
                        <option>Seller</option>
                    </select>

                    <div className='flex gap-3 my-5'>
                        <input id="rules" type="checkbox" name="rules" className="checkbox" required />
                        <label htmlFor="rules">Accept rules</label>
                    </div>

                    <div>
                        <PrimaryButton
                            type='submit'
                            classes='w-full px-8 py-3 font-semibold rounded-md bg-gray-900 hover:bg-gray-700 hover:text-white text-gray-100 transition ease-in-out delay-0 hover:-translate-y-1 hover:scale-100 duration-200 ... '
                        >
                            {loading ? <SmallSpinner></SmallSpinner> : 'Register'}
                        </PrimaryButton>
                    </div>

                    <p className='text-center my-2'><span>Already Have An Account ?</span> <Link className='text-orange-500 hover:underline' to="/login">Log In</Link></p>
                </form>
            </div>

            <div className='hidden lg:flex items-center justify-center mt-16 '>
                <img className='rounded w-[720px] h-[450px]' src={registerImage} alt="A black cat" />
            </div>

        </div>
    );
};

export default Register;