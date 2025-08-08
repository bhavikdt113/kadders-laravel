"use client";
import React, { useState } from "react";

export const NewsletterSubscription = () => {
    const [email, setEmail] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setErrors({});

        const data = new FormData();
        Object.entries(formData).forEach(([key, value]) => {
            if (value !== null) {
                data.append(key, value);
            }
        });

        try {
            const response = await axios.post('/subscribe', data, {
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
            } else {
                toast.error('Something went wrong!');
                console.error(error);
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="flex relative gap-3 items-start self-stretch max-sm:flex-col max-sm:gap-3"
            role="form"
            aria-label="Newsletter subscription"
        >
            <div className="flex relative gap-2 items-center self-stretch px-6 py-3 rounded-xl border border-sky-700 border-solid shadow-sm flex-[1_0_0]">
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your email address"
                    className="relative text-base leading-6 text-gray-500 flex-[1_0_0] bg-transparent border-none outline-none placeholder-gray-500"
                    required
                    aria-label="Email address"
                />
            </div>
            <button
                type="submit"
                className="flex relative gap-2 justify-center items-center self-stretch px-5 py-3 bg-sky-500 rounded-xl max-sm:w-full hover:bg-sky-600 focus:bg-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-slate-900 transition-colors"
                aria-label="Subscribe to newsletter"
            >
                <span className="relative text-base font-semibold leading-5 text-white max-sm:w-full">
                    Subscribe
                </span>
            </button>
        </form>
    );
};
