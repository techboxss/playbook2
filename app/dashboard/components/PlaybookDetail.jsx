'use client';

import { useState } from 'react';
import { ChevronDownIcon, DotsIcon } from './icons';

export default function PlaybookDetail({ playbook, onClose }) {
    if (!playbook) return null;

    return (
        <div className="w-[450px] shrink-0 bg-[#F8FAFC] border-l border-slate-200 h-full flex flex-col overflow-hidden shadow-2xl relative z-40 transition-all duration-300">
            {/* Minimal Header */}
            <div className="p-5 bg-white border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-800">
                    <svg className="w-5 h-5 text-indigo-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    <span className="font-bold text-[14px] uppercase tracking-widest">{playbook.name}</span>
                </div>
                <div className="flex items-center gap-2">
                    <button className="p-1.5 hover:bg-slate-100 rounded-md transition-colors">
                        <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                            <line x1="9" y1="3" x2="9" y2="21" />
                        </svg>
                    </button>
                    <button onClick={onClose} className="p-1.5 hover:bg-slate-100 rounded-md transition-colors">
                        <svg className="w-5 h-5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto innerscroll">
                {/* Version History Section (Image 2 style) */}
                <div className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <svg className="w-4 h-4 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                        </svg>
                        <h3 className="text-[15px] font-bold text-slate-800">Version History</h3>
                    </div>
                    <p className="text-[12px] text-slate-400 font-medium mb-6 -mt-3">Manage different versions of this playbook</p>

                    <div className="space-y-3">
                        {/* Current Version Card */}
                        <div className="bg-white border border-indigo-100 rounded-lg p-3 shadow-sm relative overflow-hidden group">
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500"></div>
                            <div className="flex justify-between items-start mb-1.5">
                                <div className="flex items-center gap-2">
                                    <span className="text-[12px] font-bold text-slate-800">Version 1</span>
                                    <span className="px-1.5 py-0.5 bg-blue-50 text-blue-600 text-[9px] font-bold rounded uppercase tracking-wider border border-blue-100">Draft</span>
                                </div>
                                <div className="flex flex-col gap-1 shrink-0 ml-3">
                                    <button className="px-2 py-1 bg-white border border-slate-200 text-slate-700 text-[10px] font-bold rounded hover:bg-slate-50 transition-all flex items-center gap-1.5 shadow-sm">
                                        <svg className="w-3 h-3 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
                                        Live
                                    </button>
                                    <button className="px-2 py-1 bg-white border border-slate-200 text-slate-700 text-[10px] font-bold rounded hover:bg-slate-50 transition-all flex items-center gap-1.5 shadow-sm">
                                        <svg className="w-3 h-3 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M21 8v13H3V8M1 3h22v5H1V3zM10 12h4" /></svg>
                                        Archive
                                    </button>
                                    <button className="text-[10px] font-bold text-slate-400 hover:text-slate-600 self-center mt-1">View</button>
                                </div>
                            </div>
                            <p className="text-[10px] text-slate-400 font-bold mb-2 uppercase tracking-wider italic">Created 29 mins ago</p>
                            <p className="text-[11px] text-slate-500 font-medium leading-normal">
                                Comprehensive playbook for reviewing non-disclosure agreements, covering confidentiality obligations, permitted disclosures, and term provisions.
                            </p>
                        </div>

                        {/* Secondary Version Card */}
                        <div className="bg-white border border-slate-100 rounded-lg p-3 shadow-sm group hover:border-slate-200 transition-colors">
                            <div className="flex justify-between items-start mb-1.5">
                                <div className="flex items-center gap-2">
                                    <span className="text-[12px] font-bold text-slate-800">Version 1</span>
                                    <span className="px-1.5 py-0.5 bg-slate-50 text-slate-500 text-[9px] font-bold rounded uppercase tracking-wider border border-slate-100">Current</span>
                                    <span className="px-1.5 py-0.5 bg-blue-50 text-blue-600 text-[9px] font-bold rounded uppercase tracking-wider border border-blue-100">Draft</span>
                                </div>
                                <div className="flex flex-col gap-1 shrink-0 ml-3">
                                    <button className="px-2 py-1 bg-white border border-slate-200 text-slate-700 text-[10px] font-bold rounded hover:bg-slate-50 transition-all flex items-center gap-1.5 shadow-sm">
                                        <svg className="w-3 h-3 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
                                        Live
                                    </button>
                                    <button className="px-2 py-1 bg-white border border-slate-200 text-slate-700 text-[10px] font-bold rounded hover:bg-slate-50 transition-all flex items-center gap-1.5 shadow-sm">
                                        <svg className="w-3 h-3 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M21 8v13H3V8M1 3h22v5H1V3zM10 12h4" /></svg>
                                        Archive
                                    </button>
                                </div>
                            </div>
                            <p className="text-[10px] text-slate-400 font-bold mb-2 uppercase tracking-wider italic">Created just now</p>
                            <p className="text-[11px] text-slate-500 font-medium leading-normal">
                                Comprehensive playbook for reviewing non-disclosure agreements, covering confidentiality obligations, permitted disclosures, and term provisions.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Playbook Content Section (Image 3 style) */}
                <div className="p-6 bg-white border-t border-slate-100 mt-2">
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                            <h2 className="text-[18px] font-extrabold text-slate-800 tracking-tight">{playbook.name} - Draft</h2>
                            <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[10px] font-bold rounded uppercase tracking-wider border border-blue-100">Draft</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="p-1.5 bg-slate-50 border border-slate-200 text-slate-700 text-[11px] font-bold rounded-lg hover:bg-slate-100 flex items-center gap-2">
                                Export
                            </button>
                            <button className="p-1.5 bg-white border border-slate-200 text-slate-300 hover:text-red-400 rounded-lg transition-colors">
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><line x1="10" y1="11" x2="10" y2="17" /><line x1="14" y1="11" x2="14" y2="17" /></svg>
                            </button>
                        </div>
                    </div>
                    <p className="text-[12.5px] text-slate-500 font-medium leading-relaxed mb-6">
                        {playbook.description}
                    </p>

                    <div className="flex items-center gap-4 mb-8">
                        <div className="flex items-center gap-1.5 text-[12px] font-bold text-slate-500 opacity-80 uppercase tracking-widest">
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
                            Version 1
                        </div>
                        <button className="flex items-center gap-1.5 bg-gradient-to-r from-slate-50 to-white border border-slate-100 px-3 py-1.5 rounded-lg text-[11px] font-extrabold text-slate-700 shadow-sm hover:border-slate-200 transition-all">
                            <svg className="w-3.5 h-3.5 text-indigo-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                            AI Instructions
                        </button>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <h3 className="text-[15px] font-bold text-slate-800 mb-1 tracking-tight">Playbook Content</h3>
                            <p className="text-[12px] text-slate-400 font-medium mb-6 leading-relaxed">Your contract review playbook with AI-refined guidance</p>
                        </div>

                        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-8 font-mono text-slate-700 shadow-inner">
                            <div className="space-y-8">
                                <section>
                                    <h4 className="text-[15px] font-extrabold text-black mb-4"># {playbook.name} Review Playbook</h4>

                                    <div className="space-y-4">
                                        <div>
                                            <h5 className="text-[13px] font-bold text-black uppercase tracking-widest mb-2">## Purpose</h5>
                                            <p className="text-[12.5px] leading-relaxed opacity-90">
                                                Review {playbook.name.toLowerCase()} agreements to protect confidential information while ensuring business flexibility.
                                            </p>
                                        </div>

                                        <div>
                                            <h5 className="text-[13px] font-bold text-black uppercase tracking-widest mb-2">## Key Review Points</h5>
                                            <div className="space-y-2">
                                                <h6 className="text-[12.5px] font-bold text-black">### 1. Parties and Definitions</h6>
                                                <ul className="list-disc list-inside text-[12.5px] space-y-1.5 opacity-80 leading-relaxed marker:text-indigo-400">
                                                    <li>Verify correct legal names of all parties</li>
                                                    <li>Review definition of "Confidential Information" for breadth</li>
                                                    <li>Check for mutual vs. unilateral obligations</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </section>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
