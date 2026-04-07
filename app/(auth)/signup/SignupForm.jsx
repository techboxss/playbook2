"use client";

import React, { useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';

export default function SignupForm({ onBack }) {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});

    const validate = () => {
        const newErrors = {};
        if (!firstName.trim()) newErrors.firstName = 'First name is required.';
        if (!lastName.trim()) newErrors.lastName = 'Last name is required.';
        if (!email.trim()) {
            newErrors.email = 'Email address is required.';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = 'Please enter a valid email address.';
        }
        if (!password) {
            newErrors.password = 'Password is required.';
        } else if (password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters.';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSignup = () => {
        if (validate()) {
            // Usually we'd create the account, for now we just go back
            onBack();
        }
    };

    return (
        <div className="h-screen w-full flex flex-col md:flex-row bg-white overflow-hidden">

            {/* Left Side Decoration (Image Area) */}
            <div className="w-full md:w-1/2 bg-slate-50 min-h-[40vh] md:min-h-screen flex flex-col items-center justify-center text-slate-400 p-8 text-center border-b md:border-b-0 md:border-r border-slate-200">
                <i className="pi pi-image text-5xl mb-4 text-slate-300"></i>
                <p className="font-semibold text-slate-500">Image Area</p>
                <p className="text-sm mt-2 text-slate-400">
                    Waiting for the image to be attached.
                </p>
            </div>

            {/* Right Side Form */}
            <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-6 lg:p-10 bg-white h-full overflow-y-auto">
                <div className="w-full max-w-[398px] mx-auto py-8">
                    <button onClick={onBack} className="text-slate-400 hover:text-slate-600 flex items-center gap-2 mb-6 font-semibold text-[13px] transition-colors">
                        <i className="pi pi-arrow-left text-[12px]"></i> Back to Login
                    </button>

                    <h2 className="text-2xl md:text-[26px] font-extrabold mb-1 text-slate-800 flex items-center gap-1">
                        Get Started Free 🎉
                    </h2>
                    <p className="text-slate-500 text-[14px] md:text-[15px] font-medium mb-6 md:mb-8">Create your account and transform your contract process</p>

                    <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-4 w-full">
                        <div className="flex gap-4">
                            <div className="flex flex-col gap-1 w-1/2">
                                <label className="text-[13px] md:text-[14px] font-bold text-slate-700">First Name</label>
                                <InputText
                                    className={`!w-full !h-[40px] !px-4 !rounded-lg border !text-[13px] md:!text-[14px] focus:outline-none transition-colors !box-border !font-sans ${errors.firstName ? '!border-red-400 !bg-red-50 focus:!border-red-500' : '!border-slate-300 focus:!border-slate-500'}`}
                                    placeholder="John"
                                    value={firstName}
                                    onChange={(e) => { setFirstName(e.target.value); if (errors.firstName) setErrors(p => ({ ...p, firstName: '' })); }}
                                />
                                {errors.firstName && <p className="text-red-500 text-[12px]">{errors.firstName}</p>}
                            </div>
                            <div className="flex flex-col gap-1 w-1/2">
                                <label className="text-[13px] md:text-[14px] font-bold text-slate-700">Last Name</label>
                                <InputText
                                    className={`!w-full !h-[40px] !px-4 !rounded-lg border !text-[13px] md:!text-[14px] focus:outline-none transition-colors !box-border !font-sans ${errors.lastName ? '!border-red-400 !bg-red-50 focus:!border-red-500' : '!border-slate-300 focus:!border-slate-500'}`}
                                    placeholder="Doe"
                                    value={lastName}
                                    onChange={(e) => { setLastName(e.target.value); if (errors.lastName) setErrors(p => ({ ...p, lastName: '' })); }}
                                />
                                {errors.lastName && <p className="text-red-500 text-[12px]">{errors.lastName}</p>}
                            </div>
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-[13px] md:text-[14px] font-bold text-slate-700">Organization Email address</label>
                            <div className="relative w-full h-[40px]">
                                <i className="pi pi-envelope absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 z-10 text-[16px]" />
                                <InputText
                                    className={`!w-full !h-[40px] !pl-10 !pr-4 !rounded-lg border !text-[13px] md:!text-[14px] focus:outline-none transition-colors !box-border !font-sans ${errors.email ? '!border-red-400 !bg-red-50 focus:!border-red-500' : '!border-slate-300 focus:!border-slate-500'}`}
                                    placeholder="name@organization.com"
                                    value={email}
                                    onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors(p => ({ ...p, email: '' })); }}
                                />
                            </div>
                            {errors.email && (
                                <p className="text-red-500 text-[12px] flex items-center gap-1 mt-0.5">
                                    <i className="pi pi-exclamation-circle text-[12px]" />{errors.email}
                                </p>
                            )}
                        </div>

                        <div className="flex flex-col gap-1 mb-2">
                            <label className="text-[13px] md:text-[14px] font-bold text-slate-700">Password</label>
                            <div className="relative w-full h-[40px]">
                                <i className="pi pi-lock absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 z-10 text-[16px]" />
                                <InputText
                                    type="password"
                                    className={`!w-full !h-[40px] !pl-10 !pr-4 !rounded-lg border !text-[13px] md:!text-[14px] focus:outline-none transition-colors !box-border !font-sans ${errors.password ? '!border-red-400 !bg-red-50 focus:!border-red-500' : '!border-slate-300 focus:!border-slate-500'}`}
                                    placeholder="Create a strong password"
                                    value={password}
                                    onChange={(e) => { setPassword(e.target.value); if (errors.password) setErrors((p) => ({ ...p, password: '' })); }}
                                />
                            </div>
                            {errors.password && (
                                <p className="text-red-500 text-[12px] flex items-center gap-1 mt-0.5">
                                    <i className="pi pi-exclamation-circle text-[12px]" />{errors.password}
                                </p>
                            )}
                        </div>

                        <Button
                            label="Create Account"
                            onClick={handleSignup}
                            className="w-full !h-[48px] !bg-[#0f0f0f] !text-white !border-black !text-[14px] md:!text-[15px] font-bold !rounded-lg hover:!bg-slate-800 transition-colors"
                        />

                        <p className="text-center text-[12.5px] font-semibold text-slate-400 mt-2">
                            By creating an account, you agree to our <a href="#" className="text-indigo-600 hover:underline">Terms of Service</a> and <a href="#" className="text-indigo-600 hover:underline">Privacy Policy</a>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
}
