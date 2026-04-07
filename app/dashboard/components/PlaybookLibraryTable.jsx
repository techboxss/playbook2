'use client';

import { templates } from '../data/templates';
import { DotsIcon, SearchIcon } from './icons';

export default function PlaybookLibraryTable({ onSelect, selectedId, theme }) {
    // We'll show a "library" view of the templates
    return (
        <div className="px-5 mt-8 mb-10">
            {/* Header section with library title */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <h1 className="text-xm font-extrabold text-slate-800 tracking-tight">AI Playbook Library</h1>
                    <span className="bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border border-indigo-100">
                        {templates.length} Playbooks
                    </span>
                </div>

                {/* Minimal tools */}
                <div className="flex items-center gap-2">
                    <div className="relative">
                        <SearchIcon className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                        <input
                            placeholder="Search playbooks..."
                            className="pl-8 pr-3 py-1.5 text-[12px] bg-white border border-slate-200 rounded-lg outline-none w-[180px] focus:ring-2 focus:ring-indigo-50"
                        />
                    </div>
                </div>
            </div>

            {/* Table wrapper */}
            <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-slate-50/50 border-b border-slate-100">
                            <th className="px-6 py-3.5 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Playbook Name</th>
                            <th className="px-6 py-3.5 text-[11px] font-bold text-slate-400 uppercase tracking-widest w-1/3">Key focus</th>
                            <th className="px-6 py-3.5 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Category</th>
                            <th className="px-6 py-3.5 text-[11px] font-bold text-slate-400 uppercase tracking-widest text-right">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {templates.map((playbook) => {
                            const isSelected = selectedId === playbook.id;
                            return (
                                <tr
                                    key={playbook.id}
                                    onClick={() => onSelect(playbook)}
                                    className={`group cursor-pointer transition-all duration-200 ${isSelected ? 'bg-indigo-50/50' : 'hover:bg-slate-50/50'}`}
                                >
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors shadow-sm border ${isSelected ? 'bg-indigo-500 border-indigo-600 text-white' : 'bg-slate-50 border-slate-100 text-slate-400 group-hover:bg-white group-hover:border-slate-200'}`}>
                                                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                                    <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                                </svg>
                                            </div>
                                            <div>
                                                <div className="text-[14px] font-bold text-slate-800 group-hover:text-indigo-600 transition-colors uppercase tracking-tight">{playbook.name}</div>
                                                <div className="text-[11px] font-semibold text-slate-400 mt-0.5 uppercase tracking-wider">{playbook.versions} versions available</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <p className="text-[12.5px] text-slate-500 line-clamp-2 font-medium leading-relaxed max-w-[320px]">
                                            {playbook.description}
                                        </p>
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className={`px-2.5 py-1 rounded-md text-[10.5px] font-bold border ${isSelected ? 'bg-indigo-100 border-indigo-200 text-indigo-700' : 'bg-slate-50 border-slate-100 text-slate-500'}`}>
                                            {playbook.category}
                                        </span>
                                    </td>
                                    <td className="px-6 py-5 text-right">
                                        <div className="flex items-center justify-end gap-3">
                                            <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)] animate-pulse"></span>
                                            <span className="text-[11.5px] font-bold text-slate-600 uppercase tracking-widest">Active</span>
                                            <button className="p-1.5 hover:bg-slate-100 rounded-md transition-colors ml-2">
                                                <DotsIcon className="w-3.5 h-3.5 text-slate-300" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                {templates.length === 0 && (
                    <div className="py-20 text-center bg-slate-50/20">
                        <p className="text-slate-400 text-sm font-medium italic">No playbooks available currently.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

