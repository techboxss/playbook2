'use client';

import { SearchIcon } from './icons';
import { categories } from '../data/templates';

export default function TemplatesList({ 
    templates, 
    onSelect, 
    selectedId, 
    searchQuery, 
    setSearchQuery, 
    selectedCategory, 
    setSelectedCategory,
    theme 
}) {
    return (
        <div className="max-w-5xl mx-auto">
            {/* Header section */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800 mb-2">Templates</h1>
                <p className="text-slate-500 text-sm">Practical, reusable contract clause templates</p>
            </div>

            {/* Search Bar */}
            <div className="relative mb-6">
                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input
                    type="text"
                    placeholder="Search templates by name or description..."
                    className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-100 transition-all shadow-sm"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2 mb-8">
                {categories.map((cat) => {
                    const isActive = selectedCategory === cat;
                    return (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-4 py-1.5 rounded-lg text-[13px] font-medium transition-all
                                ${isActive 
                                    ? `${theme.activeBg} ${theme.activeText}` 
                                    : 'bg-white text-slate-500 border border-slate-100 hover:bg-slate-50'}`}
                        >
                            {cat}
                        </button>
                    );
                })}
            </div>

            {/* Templates Table */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-slate-50">
                            <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider w-1/4">Name</th>
                            <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider w-1/2">Description</th>
                            <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-wider w-1/4">Category</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {templates.map((template) => {
                            const isSelected = selectedId === template.id;
                            return (
                                <tr 
                                    key={template.id}
                                    onClick={() => onSelect(template)}
                                    className={`group cursor-pointer transition-colors ${isSelected ? 'bg-slate-50/80' : 'hover:bg-slate-50/50'}`}
                                >
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-1 h-8 rounded-full transition-colors ${isSelected ? theme.logoBg : 'bg-transparent group-hover:bg-slate-200'}`} />
                                            <div>
                                                <div className="text-[14px] font-bold text-slate-800">{template.name}</div>
                                                <div className={`${theme.activeText} text-[11px] font-semibold mt-0.5`}>{template.category}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <p className="text-[13px] text-slate-500 line-clamp-2 leading-relaxed">
                                            {template.description}
                                        </p>
                                        <div className="flex items-center gap-2 mt-2">
                                            <div className="w-4 h-4 rounded bg-slate-100 flex items-center justify-center">
                                                <svg className="w-2.5 h-2.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                                                    <polyline points="14 2 14 8 20 8" />
                                                </svg>
                                            </div>
                                            <span className="text-[11px] font-medium text-slate-400">{template.versions} versions available</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold ${theme.activeBg} ${theme.activeText}`}>
                                            {template.category}
                                        </span>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                {templates.length === 0 && (
                    <div className="py-20 text-center">
                        <p className="text-slate-400 text-sm italic">No templates found matching your search.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
