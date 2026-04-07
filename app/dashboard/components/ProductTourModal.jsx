'use client';

import React from 'react';
import { ChartIcon, DocumentIcon, GridIcon } from './icons';

export default function ProductTourModal({ isOpen, onClose }) {
    if (!isOpen) return null;

    const features = [
        {
            icon: ChartIcon,
            title: 'Dashboard Analytics',
            description: 'Get a bird\'s-eye view of all your contract activities, deadlines, and pending tasks in real-time.',
            color: 'bg-blue-50 text-blue-600',
        },
        {
            icon: DocumentIcon,
            title: 'Intelligent Contracts',
            description: 'AI-powered contract parsing automatically extracts key clauses, obligations, and risk factors instantly.',
            color: 'bg-indigo-50 text-indigo-600',
        },
        {
            icon: GridIcon,
            title: 'Playbook Library',
            description: 'Standardize your review process with automated, AI-driven playbooks tailored to your legal standards.',
            color: 'bg-purple-50 text-purple-600',
        }
    ];

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 transition-all duration-300">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-slate-900/40 backdrop-blur-md transition-opacity duration-300"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative w-full max-w-[600px] bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] overflow-hidden transform transition-all animate-in fade-in zoom-in duration-300 flex flex-col max-h-[90vh]">

                {/* Header Decor */}
                <div className="p-8 pb-4 text-center border-b border-slate-100 relative shrink-0">
                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center bg-slate-100 hover:bg-slate-200 rounded-full text-slate-500 transition-colors"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                    <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-indigo-100">
                        <svg className="w-8 h-8 text-indigo-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />
                        </svg>
                    </div>
                    <h2 className="text-[24px] font-[900] text-slate-800 mb-2 tracking-tight">Contract PlayBook Product Tour</h2>
                    <p className="text-[14px] text-slate-500 font-medium leading-relaxed max-w-[400px] mx-auto">
                        Explore the powerful features designed to streamline your workspace and supercharge your contract review process.
                    </p>
                </div>

                <div className="p-8 overflow-y-auto innerscroll">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        {features.map((feature, idx) => {
                            const Icon = feature.icon;
                            return (
                                <div key={idx} className="bg-slate-50 p-5 rounded-2xl border border-slate-100 hover:border-indigo-200 hover:bg-white hover:shadow-lg transition-all group cursor-pointer text-center">
                                    <div className={`w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${feature.color}`}>
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-[14px] font-extrabold text-slate-800 mb-2 tracking-tight">{feature.title}</h3>
                                    <p className="text-[12px] text-slate-500 leading-relaxed font-medium">
                                        {feature.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="p-6 bg-slate-50 border-t border-slate-100 text-center shrink-0">
                    <button
                        onClick={onClose}
                        className="w-full max-w-[200px] h-[48px] bg-[#0f0f0f] hover:bg-slate-800 text-white font-bold rounded-2xl shadow-lg transition-all uppercase tracking-widest text-[13px]"
                    >
                        Start Using Now
                    </button>
                </div>
            </div>
        </div>
    );
}
