import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronIcon } from '../../Components/Icons';

const questions = [
    ['Does Black Cats work on my phone?', 'Yes. Every page works on phones and tablets as well as computers.'],
    ['How can I reach you?', <>Send us a message from the <Link to="/contactUs" className="underline-offset-4">contact page</Link>.</>],
    ['Can I shop without an account?', 'You can browse and search without one. You need an account to order or to sell.'],
    ['How do I get my item?', 'When you order you choose a meeting place, and the seller gets your phone number. The two of you arrange the hand-over. Black Cats does not ship items.'],
    ['When do I pay?', 'Your order waits in My orders until you pay for it by card. Pay once you are happy with the arrangement.'],
    ['Can I buy and sell?', 'An account is either a buyer or a seller. Choose Buying or Selling when you sign up, and use a second email address if you want both.'],
    ['What if a listing looks wrong?', 'Use the Report this listing link on the product page. An admin reviews reported listings.'],
];

const Faq = () => (
    <main className="page flex flex-wrap gap-x-[72px] gap-y-10 pb-24 pt-14">
        <div className="flex-[1_1_300px]">
            <h1 className="mb-5 text-[34px] leading-[1.08] [text-wrap:balance]">Questions, answered</h1>
            <p className="mb-6 mt-0 max-w-[22em] [text-wrap:balance]">Can’t find what you need? Write to us and we’ll help.</p>
            <Link to="/contactUs" className="btn btn-outline">Contact us</Link>
        </div>
        <div className="min-w-0 flex-[2_1_520px] border-b border-rule">
            {questions.map(([question, answer], index) => (
                <details key={question} open={index === 0} className="group border-t border-rule">
                    <summary className="flex cursor-pointer list-none justify-between gap-6 py-5 text-lg font-semibold leading-[1.4] tracking-[-0.01em] [&::-webkit-details-marker]:hidden">
                        {question}
                        <span className="mt-[3px] flex-none text-brand transition-transform duration-[250ms] group-open:rotate-180"><ChevronIcon /></span>
                    </summary>
                    <p className="m-0 max-w-[36em] pb-6 pr-11">{answer}</p>
                </details>
            ))}
        </div>
    </main>
);

export default Faq;
