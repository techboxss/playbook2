'use client';

import React, { useState } from 'react';
import { templates } from '../data/templates';
import { SearchIcon } from './icons';

export default function UploadModal({ isOpen, onClose, onSelect }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-10 transition-all duration-300 font-sans">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity duration-300" 
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-[1100px] h-full max-h-[85vh] bg-[#F8FAFC] rounded-[48px] shadow-[0_40px_120px_rgba(0,0,0,0.4)] overflow-hidden flex flex-col transform transition-all animate-in fade-in zoom-in duration-300">
        
        {/* Header Decor */}
        <div className="px-12 pt-12 pb-8 bg-gradient-to-b from-white to-transparent shrink-0 relative">
            <div className="flex items-center gap-3 text-indigo-600 mb-6 font-bold">
                 <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                    </svg>
                 </div>
                 <span className="text-[14px] uppercase tracking-[0.2em]">AI Playbook Library</span>
            </div>

            <h1 className="text-[42px] font-[900] text-slate-800 leading-[1.1] mb-5 tracking-tight">AI Playbook Library</h1>
            <p className="text-[16px] text-slate-500 font-medium leading-relaxed max-w-[800px] mb-10">
                Start with expert-crafted playbooks for common contract types. Each template includes comprehensive review points, red flags, and negotiation strategies.
            </p>

            {/* Centered Search */}
            <div className="max-w-[100%] mx-auto relative group">
                <SearchIcon className="w-5 h-5 text-slate-400 absolute left-6 top-1/2 -translate-y-1/2 group-focus-within:text-indigo-500 transition-colors" />
                <input 
                    placeholder="Search playbooks..." 
                    className="w-full h-[64px] pl-16 pr-6 bg-white border border-slate-100 rounded-[20px] text-[15px] font-medium text-slate-700 shadow-sm outline-none focus:border-indigo-200 focus:ring-4 focus:ring-indigo-50/50 transition-all"
                />
            </div>
            
            <button 
                onClick={onClose}
                className="absolute top-10 right-10 w-10 h-10 flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-400 rounded-full transition-colors"
            >
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
            </button>
        </div>

        {/* Scrollable Grid Area */}
        <div className="flex-1 overflow-y-auto px-12 pb-16 innerscroll">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                {templates.map((template, idx) => {
                    const tag = template.category.toLowerCase().split(' ')[0];
                    const uses = Math.floor(Math.random() * 50) + 5;
                    return (
                        <div key={template.id} className="bg-white border border-slate-100 rounded-[32px] p-8 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all group relative overflow-hidden">
                            {/* Card Content */}
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-4 bg-indigo-50 text-indigo-500 rounded-2xl group-hover:bg-indigo-500 group-hover:text-white transition-all shadow-sm">
                                    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
                                    </svg>
                                </div>
                                <span className="px-3.5 py-1 bg-indigo-50/50 text-indigo-600 text-[11px] font-black uppercase tracking-widest rounded-lg border border-indigo-100">
                                    {tag || 'general'}
                                </span>
                            </div>

                            <h3 className="text-[22px] font-extrabold text-slate-800 mb-3 tracking-tight group-hover:text-indigo-600 transition-colors">{template.name} Review</h3>
                            <p className="text-[14px] text-slate-400 font-medium leading-relaxed mb-8 line-clamp-3">
                                {template.description}
                            </p>

                            <div className="flex items-center justify-between mt-auto pt-6 border-t border-slate-50">
                                <div className="flex items-center gap-2 text-slate-400 font-bold text-[13px]">
                                     <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                                     {uses} uses
                                </div>
                                <div className="flex items-center gap-3">
                                    <button className="px-5 py-2.5 text-[12.5px] font-bold text-slate-600 hover:bg-slate-50 rounded-xl transition-all border border-transparent hover:border-slate-100">
                                        Preview
                                    </button>
                                    <button 
                                        onClick={() => onSelect(template)}
                                        className="px-5 py-2.5 bg-indigo-600 text-white text-[12.5px] font-bold rounded-xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center gap-2"
                                    >
                                        <svg className="w-3.5 h-3.5 font-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                                        Use Template
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
      </div>
    </div>
  );
}
