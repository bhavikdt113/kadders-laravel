"use client";
import React, { useState } from "react";
import axios from 'axios';
import { toast } from 'react-toastify';
import { PrimaryBigButton } from "../PrimaryBigButton";
import { MailIcon } from "../icons/MailIcon";
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';

export const NewsletterSubscription = () => {
    const [email, setEmail] = useState("");
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const { executeRecaptcha } = useGoogleReCaptcha();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setErrors({});

        // if (!executeRecaptcha) {
        //     toast.error('reCAPTCHA not ready, please try again.');
        //     setSubmitting(false);
        //     return;
        // }

        // const recaptchaToken = await executeRecaptcha('subscription_form_submit');
        const recaptchaToken = "344324242332432424";
        const data = new FormData();
        data.append("email", email);
        data.append('recaptcha_token', recaptchaToken);

        try {
            const response = await axios.post('/api/subscribe', data, {
                headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content'),
                },
            });

            const status = response.data.status;
            const message = response.data.message;

            if (status == 200) {
                toast.success(message);
                setEmail("");
            } else {
                toast.error(message);
            }
        } catch (error) {
            if (error.response?.status === 422) {
                setErrors(error.response.data.errors);
            } else if (error.response?.status === 400) {
                toast.error(error.message);
            } else {
                toast.error(error.message);
            }
        } finally {
            setSubmitting(false);
        }
    };

    const errorText = (field) => errors[field]?.[0];

    return (
        <form
            onSubmit={handleSubmit}
            role="form"
            aria-label="Newsletter subscription"
        >
            <div className="flex relative gap-3 items-start self-stretch max-sm:flex-row">
                <div className="flex relative gap-2 items-center self-stretch px-6 py-3 rounded-xl border border-sky-700 border-solid shadow-sm flex-[1_0_0]">
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your email address"
                        className="relative text-base leading-6 text-gray-500 flex-[1_0_0] bg-transparent border-none outline-none placeholder-gray-500"
                        aria-label="Email address"
                    />
                </div>

                <div className="max-sm:hidden">
                    <PrimaryBigButton title={submitting ? 'Submitting...' : 'Subscribe'} type="submit" />
                </div>

                <div className="md:hidden">
                    <PrimaryBigButton title={<MailIcon height={20} width={20} viewBox="0 0 15 15" />} type="submit" />
                </div>
            </div>
            {errorText('email') && <p className="text-red-500 text-sm">{errorText('email')}</p>}
        </form>
    );
};
