import { useRef, useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-phone-number-input/style.css';
import PhoneInput from 'react-phone-number-input';
import { parsePhoneNumber, validatePhoneNumberLength } from 'libphonenumber-js';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';
import { PrimaryBigButton } from './PrimaryBigButton';

export default function QuoteForm({ quoteFor }) {
    const { executeRecaptcha } = useGoogleReCaptcha();
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        phoneCountry: '',
        websiteUrl: '',
        message: '',
        quoteFor: ''
    });

    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    axios.defaults.withCredentials = true;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setErrors({});

        if (!executeRecaptcha) {
            toast.error('reCAPTCHA not ready, please try again.');
            setSubmitting(false);
            return;
        }

        try {
            const recaptchaToken = await executeRecaptcha('contact_form_submit');
            const data = new FormData();
            Object.entries(formData).forEach(([key, value]) => {
                if (value !== null) {
                    data.append(key, value);
                }
            });

            data.append('recaptcha_token', recaptchaToken);
            const response = await axios.post('/api/free-quote', data, {
                headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content'),
                },
            });

            const status = response.data.status;
            const message = response.data.message;

            if (status == 200) {
                toast.success(message);
                setFormData({
                    firstName: '',
                    lastName: '',
                    email: '',
                    phone: '',
                    phoneCountry: '',
                    websiteUrl: '',
                    message: '',
                    quoteFor: ''
                });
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
        <div className="flex-1 rounded-3xl outline outline-1 outline-offset-[-1px] outline-neutral-300 lg:inline-flex flex-col justify-start items-start overflow-hidden">
            <div className="self-stretch px-8 py-5 bg-neutral-50 border-b border-zinc-100 flex flex-col justify-center items-center gap-12">
                <div className="self-stretch justify-start text-neutral-950 text-2xl font-medium font-['Mona_Sans'] leading-loose">👋🏻 Get a free Quote!</div>
            </div>

            <form className="w-full" onSubmit={handleSubmit}>
                <div className="self-stretch px-8 py-7 bg-white flex flex-col justify-center items-center gap-12">
                    <div className="self-stretch flex flex-col justify-start items-end gap-8">
                        <div className="self-stretch flex flex-col justify-start items-start gap-6">
                            <div className="self-stretch lg:inline-flex justify-start items-start gap-6">
                                <div data-show-help-text="false" data-show-label="true" data-show-leading-icon="false" data-show-trailing-icon="false" data-state="Default" data-variant="Default" className="flex-1 lg:inline-flex flex-col justify-start items-start">
                                    <div className="self-stretch flex flex-col justify-start items-start gap-1.5">
                                        <div className="self-stretch flex flex-col justify-start items-start gap-1.5">
                                            <label htmlFor="firstName" className="text-neutral-500 text-base font-medium">First Name <span className="text-red-500">*</span></label>
                                            <div className={`h-12 px-4 py-3 bg-white rounded-xl shadow outline outline-1 outline-gray-300 flex items-center ${errorText('firstName') ? 'outline-red-500' : 'outline-gray-300'} w-full`}>
                                                <input
                                                    name="firstName"
                                                    value={formData.firstName}
                                                    onChange={handleChange}
                                                    placeholder="Enter First Name"
                                                    className="w-full text-zinc-400 text-base font-normal bg-transparent outline-none"
                                                />
                                            </div>
                                            {errorText('firstName') && <p className="text-red-500 text-sm">{errorText('firstName')}</p>}
                                        </div>
                                    </div>
                                </div>

                                <input type="hidden" name="quoteFor" value={quoteFor} />

                                <div data-show-help-text="false" data-show-label="true" data-show-leading-icon="false" data-show-trailing-icon="false" data-state="Default" data-variant="Default" className="flex-1 lg:inline-flex flex-col justify-start items-start">
                                    <div className="self-stretch flex flex-col justify-start items-start gap-1.5">
                                        <div className="self-stretch flex flex-col justify-start items-start gap-1.5">
                                            <label htmlFor="lastName" className="text-neutral-500 text-base font-medium">Last Name</label>
                                            <div className="h-12 px-4 py-3 bg-white rounded-xl shadow outline outline-1 outline-gray-300 flex items-center w-full">
                                                <input
                                                    name="lastName"
                                                    value={formData.lastName}
                                                    onChange={handleChange}
                                                    placeholder="Enter Last Name"
                                                    className="w-full text-zinc-400 text-base font-normal bg-transparent outline-none"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="self-stretch lg:inline-flex justify-start items-start gap-6">
                                <div data-show-help-text="false" data-show-label="true" data-show-leading-icon="false" data-show-trailing-icon="false" data-state="Default" data-variant="Default" className="w-full lg:w-1/2 flex-1 lg:inline-flex flex-col justify-start items-start">
                                    <div className="self-stretch flex flex-col justify-start items-start gap-1.5">
                                        <div className="self-stretch flex flex-col justify-start items-start gap-1.5">
                                            <label htmlFor="email" className="text-neutral-500 text-base font-medium">Email <span className="text-red-500">*</span></label>
                                            <div className={`h-12 px-4 py-3 bg-white rounded-xl shadow outline outline-1 outline-gray-300 flex items-center ${errorText('email') ? 'outline-red-500' : 'outline-gray-300'} w-full`}>
                                                <input
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    placeholder="Enter Email Address"
                                                    className="w-full text-zinc-400 text-base font-normal bg-transparent outline-none"
                                                />
                                            </div>
                                            {errorText('email') && <p className="text-red-500 text-sm">{errorText('email')}</p>}
                                        </div>
                                    </div>
                                </div>

                                <div data-show-help-text="false" data-show-label="true" data-show-leading-icon="true" data-show-trailing-icon="false" data-state="Default" data-variant="Phone Number" className="w-full lg:w-[47%]  flex-1 lg:inline-flex flex-col justify-start items-start">
                                    <div className="self-stretch flex flex-col justify-start items-start gap-1.5">
                                        <div className="self-stretch flex flex-col justify-start items-start gap-1.5">
                                            <label htmlFor="phone" className="text-neutral-500 text-base font-medium">Phone Number <span className="text-red-500">*</span></label>
                                            <div className={`h-12 px-4 py-3 bg-white rounded-xl shadow outline outline-1 outline-gray-300 flex items-center ${errorText('phone') ? 'outline-red-500' : 'outline-gray-300'} w-full`}>
                                                <PhoneInput
                                                    international
                                                    defaultCountry="US"
                                                    value={formData.phone}
                                                    onChange={(value) => {
                                                        let country = 'US';
                                                        let error = "";
                                                        let formattedValue = value;

                                                        if (value) {
                                                            try {
                                                                const phoneNumber = parsePhoneNumber(value);
                                                                country = phoneNumber.country || 'US';

                                                                const lengthError = validatePhoneNumberLength(
                                                                    phoneNumber.nationalNumber,
                                                                    country
                                                                );
                                                                if (lengthError) {
                                                                    error =
                                                                        lengthError === "TOO_SHORT"
                                                                            ? "Phone number is too short"
                                                                            : lengthError === "TOO_LONG"
                                                                                ? "Phone number is too long"
                                                                                : "Invalid phone number";
                                                                }
                                                            } catch (e) {
                                                                console.warn('Invalid phone:', value);
                                                            }
                                                        }
                                                        setFormData((prev) => ({
                                                            ...prev,
                                                            phone: value,
                                                            phoneCountry: country,
                                                            phoneError: error,
                                                        }));
                                                    }}
                                                    className="w-full text-zinc-400 text-base font-normal bg-transparent outline-none"
                                                    name="phone"
                                                />
                                            </div>
                                            {formData.phoneError && (
                                                <p className="text-red-500 text-sm">{formData.phoneError}</p>
                                            )}

                                            {errorText('phone') && <p className="text-red-500 text-sm">{errorText('phone')}</p>}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="self-stretch lg:inline-flex justify-start items-start gap-6">
                                <div data-show-help-text="false" data-show-label="true" data-show-leading-icon="false" data-show-trailing-icon="false" data-state="Default" data-variant="Default" className="flex-1 lg:inline-flex flex-col justify-start items-start">
                                    <div className="self-stretch flex flex-col justify-start items-start gap-1.5">
                                        <div className="self-stretch flex flex-col justify-start items-start gap-1.5">
                                            <label htmlFor="websiteUrl" className="text-neutral-500 text-base font-medium">Website URL </label>
                                            <div className={`h-12 px-4 py-3 bg-white rounded-xl shadow outline outline-1 outline-gray-300 flex items-center ${errorText('websiteUrl') ? 'outline-red-500' : 'outline-gray-300'} w-full`}>
                                                <input
                                                    name="websiteUrl"
                                                    value={formData.websiteUrl}
                                                    onChange={handleChange}
                                                    placeholder="Enter Website URL"
                                                    className="w-full text-zinc-400 text-base font-normal bg-transparent outline-none"
                                                />
                                            </div>
                                            {errorText('websiteUrl') && <p className="text-red-500 text-sm">{errorText('websiteUrl')}</p>}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="self-stretch lg:inline-flex justify-start items-start gap-6">
                                <div className="self-stretch flex-1 flex flex-col justify-start items-start gap-1.5">
                                    <div className="self-stretch flex-1 flex flex-col justify-start items-start gap-1.5">
                                        <label htmlFor="message" className="text-neutral-500 text-base font-medium">Message</label>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            placeholder="Type your message..."
                                            className="w-full h-40 px-3.5 py-2.5 bg-white rounded-xl shadow outline outline-1 outline-gray-300 text-base text-zinc-400 font-normal resize-none"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <PrimaryBigButton title={submitting ? 'Submitting...' : 'Submit'} type="submit" />
                    </div>
                </div>
            </form>
        </div>
    )
}