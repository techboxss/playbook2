"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import LoginForm from './login/LoginForm';
import SignupForm from './signup/SignupForm';
import OtpForm from './otp/OtpForm';

export default function AuthView() {
    const [view, setView] = useState('login'); // 'login', 'signup', 'otp'
    const router = useRouter();

    const handleLoginSuccess = () => {
        setView('otp');
    };

    const handleOtpSuccess = () => {
        router.push('/dashboard');
    };

    const handleSignup = () => {
        setView('signup');
    };

    const handleBackToLogin = () => {
        setView('login');
    };

    return (
        <div className="min-h-screen w-full">
            {view === 'login' && (
                <LoginForm 
                    onSuccess={handleLoginSuccess} 
                    onSignup={handleSignup} 
                />
            )}
            {view === 'signup' && (
                <SignupForm 
                    onBack={handleBackToLogin} 
                />
            )}
            {view === 'otp' && (
                <OtpForm 
                    onSuccess={handleOtpSuccess} 
                    onBack={handleBackToLogin} 
                />
            )}
        </div>
    );
}
