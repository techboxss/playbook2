'use client';

import { useState } from 'react';
import { UploadIcon, TemplateIcon } from './icons';

export default function HeroBanner({ onUploadClick, onTemplateClick }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [folderName, setFolderName] = useState('');

    return (
        <div className="mx-5 mt-4 rounded-2xl bg-gradient-to-br from-[#805AD5] via-[#7B58D0] to-[#6366F1] p-6 relative overflow-hidden shadow-xl">
            {/* Ambient decoration */}
            <span className="absolute top-4 right-16 text-white/30 text-[20px] animate-pulse">✦</span>
            <span className="absolute bottom-4 right-8 text-white/20 text-[16px]">✦</span>
            <div className="absolute -top-12 -left-12 w-32 h-32 bg-white/10 rounded-full blur-3xl pointer-events-none" />
            
            <h2 className="text-white font-[900] text-[16px] mb-4 tracking-tight drop-shadow-sm">
                What do you want to create today?
            </h2>

            {/* Horizontal Inputs Section */}
            <div className="flex flex-row flex-wrap gap-y-4 gap-x-4 max-w-[100%] items-center">
                
                {/* Inputs Group */}
                <div className="flex flex-row gap-3 items-center flex-1 min-w-[300px]">
                    {/* Left Box: Folder name */}
                    <div className="flex-[0.4] min-w-[150px] flex items-center bg-white rounded-lg h-[40px] px-3.5 gap-2.5 shadow-md shadow-black/5 transition-all focus-within:ring-2 focus-within:ring-white/30">
                        <div className="w-4 h-4 text-slate-300 flex items-center justify-center shrink-0">
                            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                            </svg>
                        </div>
                        <input 
                            type="text"
                            placeholder="Folder name"
                            value={folderName}
                            onChange={(e) => setFolderName(e.target.value)}
                            className="flex-1 text-[12px] font-bold text-slate-700 outline-none placeholder:text-slate-400 placeholder:font-semibold"
                        />
                    </div>

                    {/* Right Box: Description */}
                    <div className="flex-1 max-w-[480px] flex items-center bg-white rounded-lg h-[40px] px-3.5 gap-2.5 shadow-md shadow-black/5 transition-all focus-within:ring-2 focus-within:ring-white/30">
                        <div className="w-4 h-4 text-slate-300 flex items-center justify-center shrink-0">
                            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                            </svg>
                        </div>
                        <input 
                            type="text"
                            placeholder="Describe the contract you need..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="flex-1 text-[12px] font-bold text-slate-700 outline-none placeholder:text-slate-400 placeholder:font-semibold"
                        />
                    </div>
                </div>

                {/* Footer Actions Group */}
                <div className="flex items-center gap-2.5 shrink-0 ml-auto">
                    <button className="h-[32px] px-3 bg-[#2D2A7B] hover:bg-[#1A184D] text-white font-black rounded-lg flex items-center gap-2 transition-all active:scale-95 shadow-lg shadow-black/10 text-[10px] uppercase tracking-wider group">
                        <svg className="w-3 h-3 group-hover:rotate-90 transition-transform duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4">
                            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                        </svg>
                        Create Contract
                    </button>

                    <button 
                        onClick={onUploadClick}
                        className="flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white px-3.5 py-1.5 rounded-lg text-[11px] font-bold transition-all border border-white/5 shadow-md backdrop-blur-sm"
                    >
                        <UploadIcon className="w-3 h-3" />
                        Upload
                    </button>
                    <button 
                        onClick={onTemplateClick}
                        className="flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white px-3.5 py-1.5 rounded-lg text-[11px] font-bold transition-all border border-white/5 shadow-md backdrop-blur-sm"
                    >
                        <TemplateIcon className="w-3 h-3" />
                        Template
                    </button>
                </div>
            </div>
        </div>
    );
}


