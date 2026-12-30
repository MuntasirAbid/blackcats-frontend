import React, { useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { AuthContext } from '../../Contexts/AuthProvider';
import AuthLayout from '../../Components/AuthLayout';
import { uploadImage } from '../../api/images';
import picture from '../../assets/design/register.jpg';

const roleOption = 'box-border flex flex-[1_1_180px] cursor-pointer gap-3 rounded-lg border border-edge bg-white px-4 py-3.5';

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
        <AuthLayout
            picture={picture}
            position="36% 50%"
            title="Create your account"
            titleSpace="mb-7"
            footer={<>Already have an account? <Link to="/login" className="inline-block py-2.5 underline-offset-4">Log in</Link></>}
        >
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <fieldset className="m-0 border-0 p-0">
                    <legend className="mb-2 p-0 font-medium">What brings you here?</legend>
                    <div className="flex flex-wrap gap-3">
                        <label htmlFor="buying" className={roleOption}>
                            <input id="buying" name="role" value="Buyer" type="radio" defaultChecked className="m-0 mt-[3px] h-5 w-5 accent-brand" />
                            <span><span className="font-semibold">Buying</span><br /><span className="text-[15px] text-muted">Browse and order</span></span>
                        </label>
                        <label htmlFor="selling" className={roleOption}>
                            <input id="selling" name="role" value="Seller" type="radio" className="m-0 mt-[3px] h-5 w-5 accent-brand" />
                            <span><span className="font-semibold">Selling</span><br /><span className="text-[15px] text-muted">List your own things</span></span>
                        </label>
                    </div>
                </fieldset>
                <div className="flex min-w-0 flex-col gap-1.5">
                    <label htmlFor="name" className="font-medium">Full name</label>
                    <input id="name" name="name" type="text" required autoComplete="name" className="field" />
                </div>
                <div className="flex min-w-0 flex-col gap-1.5">
                    <label htmlFor="email" className="font-medium">Email</label>
                    <input id="email" name="email" type="email" required autoComplete="email" className="field" />
                </div>
                <div className="flex min-w-0 flex-col gap-1.5">
                    <label htmlFor="password" className="font-medium">Password</label>
                    <input id="password" name="password" type="password" required minLength={8} autoComplete="new-password" className="field" />
                    <span className="text-[15px] text-muted">At least 8 characters</span>
                </div>
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="photo" className="font-medium">Your photo (optional)</label>
                    <input id="photo" name="photo" type="file" accept="image/*" className="py-2.5 text-[15px]" />
                </div>
                <label htmlFor="rules" className="flex min-h-[44px] cursor-pointer items-center gap-3">
                    <input id="rules" name="rules" type="checkbox" required className="m-0 h-5 w-5 accent-brand" />
                    I accept the marketplace rules
                </label>
                <button type="submit" disabled={loading} className="btn btn-primary">
                    {loading ? 'Creating account…' : 'Create account'}
                </button>
            </form>
        </AuthLayout>
    );
};

export default Register;
