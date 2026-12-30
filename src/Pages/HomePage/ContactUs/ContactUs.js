import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import contactImg from '../../../assets/design/register.jpg';

const ContactUs = () => {
    const form = useRef();
    const [note, setNote] = useState('');
    const [sending, setSending] = useState(false);

    const sendEmail = (e) => {
        e.preventDefault();
        setSending(true);
        setNote('');

        emailjs.sendForm(process.env.REACT_APP_EMAILJS_SERVICE, process.env.REACT_APP_EMAILJS_TEMPLATE, form.current, process.env.REACT_APP_EMAILJS_KEY)
            .then(() => {
                setNote('Thanks, your message has been sent.');
                form.current.reset();
            }, () => {
                setNote('The message could not be sent. Please try again later.');
            })
            .finally(() => setSending(false));
    };

    return (
        <main className="page flex flex-wrap gap-x-[72px] gap-y-12 pb-24 pt-14">
            <div className="min-w-0 flex-[1_1_420px]">
                <h1 className="mb-8 text-[34px] leading-[1.1]">Contact us</h1>
                <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-5">
                    <div className="flex flex-wrap gap-5">
                        <div className="flex min-w-0 flex-[1_1_200px] flex-col gap-1.5">
                            <label htmlFor="name" className="font-medium">Name</label>
                            <input id="name" name="user_name" type="text" required className="field" />
                        </div>
                        <div className="flex min-w-0 flex-[1_1_200px] flex-col gap-1.5">
                            <label htmlFor="email" className="font-medium">Email</label>
                            <input id="email" name="user_email" type="email" required className="field" />
                        </div>
                    </div>
                    <div className="flex min-w-0 flex-col gap-1.5">
                        <label htmlFor="subject" className="font-medium">Subject</label>
                        <input id="subject" name="subject" type="text" className="field" />
                    </div>
                    <div className="flex min-w-0 flex-col gap-1.5">
                        <label htmlFor="message" className="font-medium">Message</label>
                        <textarea id="message" name="message" rows="5" required className="field resize-y !py-3" />
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                        <button type="submit" disabled={sending} className="btn btn-primary">{sending ? 'Sending…' : 'Send message'}</button>
                        <span role="status">{note}</span>
                    </div>
                </form>
            </div>
            <img
                src={contactImg}
                alt="A grey cat on a glass table, looking down at a phone"
                className="min-h-[320px] min-w-0 max-w-full flex-[1_1_420px] rounded-lg object-cover object-[45%_50%]"
            />
        </main>
    );
};

export default ContactUs;
