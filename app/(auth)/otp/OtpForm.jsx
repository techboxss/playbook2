"use client";

import React, { useState, useRef } from 'react';
import { Button } from 'primereact/button';

const CORRECT_OTP = '1234';

export default function OtpForm({ onSuccess, onBack }) {
    const [otp, setOtp] = useState(['', '', '', '']);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const inputs = useRef([]);

    const handleChange = (index, value) => {
        if (!/^\d?$/.test(value)) return;
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        setError('');
        if (value && index < 3) {
            inputs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 4);
        const newOtp = ['', '', '', ''];
        pasted.split('').forEach((char, i) => { newOtp[i] = char; });
        setOtp(newOtp);
        const next = pasted.length < 4 ? pasted.length : 3;
        inputs.current[next]?.focus();
    };

    const handleVerify = () => {
        const entered = otp.join('');
        if (entered.length < 4) {
            setError('Please enter the complete 4-digit OTP.');
            return;
        }
        if (entered !== CORRECT_OTP) {
            setError('Invalid OTP. Please try again.');
            setOtp(['', '', '', '']);
            inputs.current[0]?.focus();
            return;
        }
        setLoading(true);
        setTimeout(() => onSuccess(), 600);
    };

    const isComplete = otp.every(d => d !== '');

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

            {/* Right Side */}
            <div className="w-full md:w-1/2 flex items-center justify-center bg-white">
                <div className="w-full max-w-[398px] flex flex-col items-center justify-center text-center px-6">

                    <div className="mb-6 w-full">
                        <h2 className="text-2xl md:text-[26px] font-extrabold mb-1 text-slate-800">
                            Verify your email 📧
                        </h2>
                        <p className="text-slate-500 text-[14px] font-medium">
                            Enter the 4-digit code sent to your email
                        </p>
                        <p className="text-indigo-600 text-[14px] font-semibold mt-0.5">
                            john@companydomain.com
                        </p>
                    </div>

                    {/* OTP Inputs */}
                    <div className="flex gap-2 mb-1 justify-center w-full" onPaste={handlePaste}>
                        {otp.map((digit, i) => (
                            <input
                                key={i}
                                ref={el => inputs.current[i] = el}
                                type="text"
                                inputMode="numeric"
                                maxLength={1}
                                value={digit}
                                onChange={e => handleChange(i, e.target.value)}
                                onKeyDown={e => handleKeyDown(i, e)}
                                className={`w-[44px] h-[44px] md:w-[48px] md:h-[48px] text-center text-[20px] font-bold rounded-lg border-2 outline-none transition-all duration-150
                                    ${error
                                        ? 'border-red-400 bg-red-50 text-red-600'
                                        : digit
                                            ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                                            : 'border-slate-300 bg-white text-slate-800 focus:border-indigo-500 focus:bg-indigo-50'
                                    }
                                `}
                            />
                        ))}
                    </div>

                    {/* Error */}
                    {error && (
                        <p className="text-red-500 text-[12px] font-medium mt-2 flex items-center gap-1">
                            <i className="pi pi-exclamation-circle text-[13px]" />
                            {error}
                        </p>
                    )}

                    {/* Verify Button */}
                    <button
                        disabled={!isComplete || loading}
                        onClick={handleVerify}
                        className={`w-full h-[48px] text-[14px] font-bold rounded-lg transition-colors mt-4 flex items-center justify-center gap-2
                            ${isComplete && !loading
                                ? 'bg-[#0f0f0f] text-white border border-black hover:bg-slate-800'
                                : 'bg-slate-200 text-slate-400 border border-slate-200 cursor-not-allowed'
                            }
                        `}
                    >
                        {loading && <i className="pi pi-spin pi-spinner text-[15px]" />}
                        {loading ? 'Verifying...' : 'Verify & Continue'}
                    </button>

                    {/* Resend */}
                    <p className="text-[13px] text-slate-500 mt-5">
                        Didn't receive OTP?{' '}
                        <button
                            type="button"
                            onClick={() => { setOtp(['', '', '', '']); setError(''); inputs.current[0]?.focus(); }}
                            className="font-bold text-indigo-600 hover:text-indigo-700 underline underline-offset-2"
                        >
                            Resend Code
                        </button>
                    </p>

                    {/* Back to Login */}
                    <div className="mt-6 w-full flex justify-center">
                        <button
                            type="button"
                            onClick={onBack}
                            className="flex items-center gap-2 text-[13px] font-semibold text-slate-500 hover:text-slate-800 transition-colors"
                        >
                            <i className="pi pi-arrow-left text-[13px]" />
                            Back to Login
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}
