import { useRef, useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { ChevronDown } from "./icons/ChevronDown";
import { UploadIcon } from "./icons/UploadIcon";
import { PrimaryBigButton } from "./PrimaryBigButton";
import 'react-phone-number-input/style.css';
import PhoneInput from 'react-phone-number-input';
import { parsePhoneNumber, validatePhoneNumberLength } from 'libphonenumber-js';
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';

export default function ContactForm({ buttonFull = false, formWidth = "md:w-[600px]" }) {
    const { executeRecaptcha } = useGoogleReCaptcha();

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        phoneCountry: '',
        service: '',
        budget: '',
        message: '',
        document: null,
        accepted: false,
    });

    const [companyServices, setCompanyServices] = useState([]);
    const [budgets, setBudgets] = useState([]);
    axios.defaults.withCredentials = true;

    useEffect(() => {
        const csrfToken = document.querySelector('meta[name="csrf-token"]').getAttribute('content');

        const fetchServices = async () => {
            try {
                await axios.get("/sanctum/csrf-cookie");
                const response = await axios.get('/api/services', {
                    headers: { 'X-CSRF-TOKEN': csrfToken },
                });
                setCompanyServices(response.data.data);
            } catch (error) {
                console.error('Failed to fetch services:', error);
            }
        };

        const fetchBudgets = async () => {
            try {
                const response = await axios.get('/api/budgets', {
                    headers: { 'X-CSRF-TOKEN': csrfToken },
                });
                setBudgets(response.data.data);
            } catch (error) {
                console.error('Failed to fetch budgets:', error);
            }
        };

        fetchServices();
        fetchBudgets();
    }, []);

    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);
    const fileInputRef = useRef(null);

    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : type === 'file' ? files[0] : value,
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

            const response = await axios.post('/api/contact-us', data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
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
                    service: '',
                    budget: '',
                    message: '',
                    document: null,
                    accepted: false,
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
        <form onSubmit={handleSubmit}>
            <div className={`w-full ${formWidth} max-w-full px-6 py-8 bg-white rounded-3xl inline-flex flex-col justify-center items-start gap-12 md:z-11`}>
                <div className="w-full flex flex-col justify-center items-end gap-8">
                    <div className="w-full flex flex-col justify-start items-start gap-6">
                        <input type="hidden" name="phoneCountry" value={formData.phoneCountry} />

                        {/* First and Last Name */}
                        <div className="w-full flex justify-start items-start gap-8 max-sm:flex-col">
                            {/* First Name */}
                            <div className="w-full md:w-1/2  flex flex-col justify-start items-start gap-1.5">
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

                            {/* Last Name */}
                            <div className="w-full md:w-1/2  flex flex-col justify-start items-start gap-1.5">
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

                        <div className="w-full flex justify-start items-start gap-8 max-sm:flex-col">
                            <div className="w-full md:w-1/2  flex flex-col justify-start items-start gap-1.5">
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

                            <div className="w-full md:w-[47%] flex flex-col justify-start items-start gap-1.5">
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

                        <div className="w-full flex justify-start items-start gap-8 max-sm:flex-col">
                            <div className="w-full md:w-1/2  flex flex-col justify-start items-start gap-1.5">
                                <label htmlFor="service" className="text-neutral-500 text-base font-medium">Service</label>
                                <div className="w-full relative">
                                    <select
                                        name="service"
                                        value={formData.service}
                                        onChange={handleChange}
                                        className={`w-full h-12 px-4 pr-10 rounded-xl shadow outline outline-1 ${errorText('service') ? 'outline-red-500' : 'outline-gray-300'
                                            } bg-white text-zinc-400 appearance-none`}
                                    >
                                        <option value="">Select Service</option>
                                        {companyServices.map((service) => (
                                            <option key={service.id} value={service.id}>
                                                {service.service_name}
                                            </option>
                                        ))}
                                    </select>
                                    <ChevronDown
                                        height={20}
                                        width={20}
                                        viewBox='0 0 14 20'
                                        className="absolute top-1/2 right-3 transform -translate-y-1/2 pointer-events-none"
                                    />
                                </div>
                            </div>

                            <div className="w-full md:w-1/2  flex flex-col justify-start items-start gap-1.5">
                                <label htmlFor="budget" className="text-neutral-500 text-base font-medium">Budget</label>
                                <div className="w-full relative">
                                    <select
                                        name="budget"
                                        value={formData.budget}
                                        onChange={handleChange}
                                        className={`w-full h-12 px-4 pr-10 rounded-xl shadow outline outline-1 ${errorText('service') ? 'outline-red-500' : 'outline-gray-300'
                                            } bg-white text-zinc-400 appearance-none`}
                                    >
                                        <option value="">Select Budget</option>
                                        {budgets.map((budget) => (
                                            <option key={budget.id} value={budget.id}>
                                                {budget.budget}
                                            </option>
                                        ))}
                                    </select>
                                    <ChevronDown
                                        height={20}
                                        width={20}
                                        viewBox='0 0 14 20'
                                        className="absolute top-1/2 right-3 transform -translate-y-1/2 pointer-events-none"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Message */}
                        <div className="w-full flex flex-col justify-start items-start gap-1.5">
                            <label htmlFor="message" className="text-neutral-500 text-base font-medium">Message</label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Type your message..."
                                className="w-full h-40 px-3.5 py-2.5 bg-white rounded-xl shadow outline outline-1 outline-gray-300 text-base text-zinc-400 font-normal resize-none"
                            />
                        </div>

                        {/* Upload */}
                        <div className="w-full flex flex-col justify-start items-start gap-2">
                            <div
                                className={`w-full px-4 py-5 bg-neutral-50 rounded-2xl outline outline-1 ${errorText('document') ? 'outline-red-500' : 'outline-zinc-100'
                                    } flex justify-between items-center cursor-pointer`}
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <div className="flex justify-center items-center gap-2">
                                    <UploadIcon height={20} width={20} />
                                    <span className="text-sky-500 text-base font-semibold">
                                        {formData.document ? formData.document.name : 'Upload a document'}
                                    </span>
                                </div>

                                <input
                                    type="file"
                                    name="document"
                                    ref={fileInputRef}
                                    onChange={handleChange}
                                    className="hidden"
                                    accept=".pdf,.doc,.docx,.txt"
                                />
                            </div>
                            <p className="text-neutral-500 text-sm">
                                Upload .txt, .doc, .pdf or .docx (Max file size 3MB)
                            </p>
                        </div>

                        {/* Agreement Checkbox */}
                        <div className="w-full flex justify-start items-center gap-3">
                            <input
                                type="checkbox"
                                name="accepted"
                                checked={formData.accepted}
                                onChange={handleChange}
                                className={`size-5 bg-white rounded-md border ${errorText('accepted') ? 'border-red-500' : 'border-gray-300'
                                    }`}
                            />
                            <p className="flex-1 text-base text-gray-500">
                                You agree to our friendly <span className="text-sky-500">privacy policy</span>.
                            </p>
                        </div>
                        {errorText('accepted') && <p className="text-red-500 text-sm">{errorText('accepted')}</p>}
                    </div>

                    {/* Submit Button */}
                    <PrimaryBigButton title={submitting ? 'Submitting...' : 'Submit'} type="submit" buttonFull={buttonFull} />
                </div>
            </div>
        </form>
    );
}
