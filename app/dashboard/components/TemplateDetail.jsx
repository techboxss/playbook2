'use client';

import { useState } from 'react';
import { ChevronDownIcon } from './icons';

export default function TemplateDetail({ template, onClose, theme }) {
  const [expandedSections, setExpandedSections] = useState(['clause', 'tips', 'notes', 'related']);

  if (!template) return null;

  const toggleSection = (section) => {
    setExpandedSections(prev => 
      prev.includes(section) ? prev.filter(s => s !== section) : [...prev, section]
    );
  };

  return (
    <div className="w-[400px] shrink-0 bg-white border-l border-slate-100 h-full flex flex-col overflow-hidden shadow-2xl relative z-40">
      {/* Header */}
      <div className="p-6 border-b border-slate-50">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">{template.name}</h2>
          <button 
            onClick={onClose}
            className="text-[12px] font-bold text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-widest px-2 py-1"
          >
            Close
          </button>
        </div>
        
        <div className="flex items-center gap-2 mb-6">
          <span className={`${theme.activeBg} ${theme.activeText} px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider`}>
            {template.category}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative group">
            <button className="flex items-center gap-2 bg-slate-50 border border-slate-100 hover:border-slate-200 px-3 py-1.5 rounded-lg text-[13px] font-semibold text-slate-700 transition-all">
              {template.currentVersion}
              <ChevronDownIcon className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>
          <span className="text-[12px] text-slate-400 font-medium">{template.versions - 1} other versions available</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {/* Clause Language */}
        <div className="border border-slate-100 rounded-xl overflow-hidden shadow-sm">
          <button 
            onClick={() => toggleSection('clause')}
            className="w-full flex items-center justify-between p-4 bg-slate-50/50 hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white border border-slate-100 flex items-center justify-center shadow-sm">
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </div>
              <span className="text-[14px] font-bold text-slate-700">Clause Language</span>
            </div>
            <ChevronDownIcon className={`w-4 h-4 text-slate-400 transition-transform ${expandedSections.includes('clause') ? 'rotate-180' : ''}`} />
          </button>
          
          {expandedSections.includes('clause') && (
            <div className="p-5 bg-white space-y-4">
              <div className="space-y-4 p-4 border border-indigo-50 bg-indigo-50/30 rounded-xl">
                 <h4 className="text-[13px] font-bold text-slate-800">{template.clauseLanguage.title}</h4>
                 <p className="text-[13px] text-slate-500 leading-relaxed font-medium italic opacity-80">
                    {template.clauseLanguage.content}
                 </p>
              </div>
            </div>
          )}
        </div>

        {/* Negotiation Tips */}
        <div className="border border-slate-100 rounded-xl overflow-hidden shadow-sm">
          <button 
            onClick={() => toggleSection('tips')}
            className="w-full flex items-center justify-between p-4 bg-slate-50/50 hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white border border-slate-100 flex items-center justify-center shadow-sm">
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                   <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <span className="text-[14px] font-bold text-slate-700">Negotiation Tips</span>
            </div>
            <ChevronDownIcon className={`w-4 h-4 text-slate-400 transition-transform ${expandedSections.includes('tips') ? 'rotate-180' : ''}`} />
          </button>
          
          {expandedSections.includes('tips') && (
            <div className="p-5 bg-white">
              <p className="text-[13px] text-slate-500 leading-relaxed font-medium">
                {template.negotiationTips}
              </p>
            </div>
          )}
        </div>

        {/* Jurisdiction Notes */}
        <div className="border border-slate-100 rounded-xl overflow-hidden shadow-sm">
          <button 
            onClick={() => toggleSection('notes')}
            className="w-full flex items-center justify-between p-4 bg-slate-50/50 hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white border border-slate-100 flex items-center justify-center shadow-sm">
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                   <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                   <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <span className="text-[14px] font-bold text-slate-700">Jurisdiction Notes</span>
            </div>
            <ChevronDownIcon className={`w-4 h-4 text-slate-400 transition-transform ${expandedSections.includes('notes') ? 'rotate-180' : ''}`} />
          </button>
          
          {expandedSections.includes('notes') && (
            <div className="p-5 bg-white">
              <p className="text-[13px] text-slate-500 leading-relaxed font-medium">
                {template.jurisdictionNotes}
              </p>
            </div>
          )}
        </div>

        {/* Related Clauses */}
        <div className="border border-slate-100 rounded-xl overflow-hidden shadow-sm">
          <button 
            onClick={() => toggleSection('related')}
            className="w-full flex items-center justify-between p-4 bg-slate-50/50 hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white border border-slate-100 flex items-center justify-center shadow-sm">
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                   <rect x="4" y="4" width="16" height="16" rx="2" />
                   <path d="M9 9h6M9 13h6M9 17h3" />
                </svg>
              </div>
              <span className="text-[14px] font-bold text-slate-700">Related Clauses</span>
            </div>
            <ChevronDownIcon className={`w-4 h-4 text-slate-400 transition-transform ${expandedSections.includes('related') ? 'rotate-180' : ''}`} />
          </button>
          
          {expandedSections.includes('related') && (
            <div className="p-3 bg-white space-y-1">
              {template.relatedClauses.length > 0 ? (
                template.relatedClauses.map(rc => (
                  <button 
                    key={rc.id}
                    className="w-full flex items-center justify-between p-3 hover:bg-slate-50 rounded-lg transition-colors group"
                  >
                    <div className="flex items-center gap-2">
                       <svg className="w-3.5 h-3.5 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                          <polyline points="14 2 14 8 20 8" />
                       </svg>
                       <span className="text-[13px] font-semibold text-slate-600">{rc.name}</span>
                    </div>
                    <svg className="w-4 h-4 text-slate-300 group-hover:text-slate-400 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                       <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                ))
              ) : (
                <p className="p-3 text-[12px] text-slate-400 italic">No related clauses found.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
