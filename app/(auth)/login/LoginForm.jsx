"use client";

import React, { useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Checkbox } from 'primereact/checkbox';
import { Button } from 'primereact/button';

export default function LoginForm({ onSuccess, onSignup }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [errors, setErrors] = useState({ email: '', password: '' });

    const validate = () => {
        const newErrors = { email: '', password: '' };
        if (!email.trim()) {
            newErrors.email = 'Email address is required.';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = 'Please enter a valid email address.';
        }
        if (!password) {
            newErrors.password = 'Password is required.';
        } else if (password.length < 4) {
            newErrors.password = 'Password must be at least 4 characters.';
        }
        setErrors(newErrors);
        return !newErrors.email && !newErrors.password;
    };

    const handleContinue = () => {
        if (validate()) {
            if (typeof window !== 'undefined') {
                localStorage.setItem('userEmail', email);
            }
            onSuccess();
        }
    };

    return (
        <div className="h-screen w-full flex flex-col md:flex-row bg-white overflow-hidden">

            {/* Left Side Decoration (Image Area) */}
            <div className="w-full md:w-[55%] bg-[#5d46e2] min-h-[30vh] md:min-h-screen flex items-center justify-center border-b md:border-b-0 md:border-r border-slate-200 p-0 md:p-8">
                <img 
                    src="/images/login.png" 
                    alt="Login Background" 
                    className="w-full h-full object-contain max-h-screen" 
                />
            </div>

            {/* Right Side Form */}
            <div className="w-full md:w-1/2 flex flex-col justify-center items-center p-6 lg:p-10 bg-white h-full overflow-y-auto">
                <div className="w-full max-w-[398px] mx-auto">
                    <h2 className="text-2xl md:text-[26px] font-extrabold mb-1 text-slate-800 flex items-center gap-1">
                        Welcome Back! 👋
                    </h2>
                    <p className="text-slate-500 text-[14px] md:text-[15px] font-medium mb-6 md:mb-8">Sign in to start managing your contracts</p>

                    <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-4 w-full">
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

                        <div className="flex flex-col gap-1">
                            <label className="text-[13px] md:text-[14px] font-bold text-slate-700">
                                Password
                            </label>

                            <div className="relative w-full h-[40px]">

                                <i className="pi pi-lock absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 z-10 text-[16px]" />

                                <InputText
                                    type="password"
                                    className={`!w-full !h-[40px] !pl-10 !pr-4 !rounded-lg border !text-[13px] md:!text-[14px] focus:outline-none transition-colors !box-border !font-sans ${errors.password
                                        ? '!border-red-400 !bg-red-50 focus:!border-red-500'
                                        : '!border-slate-300 focus:!border-slate-500'
                                        }`}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value);
                                        if (errors.password) {
                                            setErrors((p) => ({ ...p, password: '' }));
                                        }
                                    }}
                                />
                            </div>
                            {/* {errors.password && (
                                <p className="text-red-500 text-[12px] flex items-center gap-1 mt-0.5">
                                    <i className="pi pi-exclamation-circle text-[12px]" />{errors.password}
                                </p>
                            )} */}
                        </div>

                        <div className="flex justify-between items-center text-sm md:text-[15px] mt-1 mb-1">
                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="remember"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                />
                                <label htmlFor="remember" className="text-sm text-slate-500 cursor-pointer">
                                    Remember me
                                </label>
                            </div>
                            <a href="#" className="font-bold text-[13px] md:text-[14px] text-indigo-600 hover:text-indigo-700">Forgot password?</a>
                        </div>

                        <Button
                            label="Continue"
                            onClick={handleContinue}
                            className="w-full !h-[48px] !bg-[#0f0f0f] !text-white !border-black !text-[14px] md:!text-[15px] font-bold !rounded-lg hover:!bg-slate-800 transition-colors"
                        />

                        <div className="flex items-center my-3">
                            <div className="flex-grow border-t border-slate-200"></div>
                            <span className="px-4 text-[12px] md:text-[13px] font-semibold text-slate-400 uppercase tracking-wider">or Continue with</span>
                            <div className="flex-grow border-t border-slate-200"></div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button
                                type="button"
                                className="flex-1 !h-[48px] !bg-white !text-slate-700 !border-slate-200 !rounded-lg hover:!bg-slate-50 flex items-center justify-center gap-3 transition-colors !shadow-sm font-bold"
                            >
                                <i className="pi pi-google font-bold text-[18px]" style={{ color: '#EA4335' }} />
                                <span className="text-[14px] md:text-[15px]">Google</span>
                            </Button>
                            <Button
                                type="button"
                                className="flex-1 !h-[48px] !bg-white !text-slate-700 !border-slate-200 !rounded-lg hover:!bg-slate-50 flex items-center justify-center gap-3 transition-colors !shadow-sm font-bold"
                            >
                                <i className="pi pi-microsoft font-bold text-[18px]" style={{ color: '#00A4EF' }} />
                                <span className="text-[14px] md:text-[15px]">Outlook</span>
                            </Button>
                        </div>

                        <p className="text-center text-[13px] md:text-[15px] font-semibold text-slate-500 mt-4">
                            Don't have an account? <button onClick={onSignup} className="font-bold text-indigo-600 hover:text-indigo-700">Get Free Trial</button>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
}