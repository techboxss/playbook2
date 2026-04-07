'use client';

import React, { useState } from 'react';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';

export default function SettingsModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('LLM Provider');
  const [llmProvider, setLlmProvider] = useState('OpenAI');
  const [apiKey, setApiKey] = useState('');
  const [model, setModel] = useState('gpt-4o');
  const [showApiKey, setShowApiKey] = useState(false);

  if (!isOpen) return null;

  const providers = [
    { label: 'OpenAI', value: 'OpenAI' },
    { label: 'Anthropic', value: 'Anthropic' },
    { label: 'Google Gemini', value: 'Google Gemini' },
    { label: 'Mistral AI', value: 'Mistral AI' },
  ];

  const models = {
    'OpenAI': [
      { label: 'gpt-4o', value: 'gpt-4o' },
      { label: 'gpt-4-turbo', value: 'gpt-4-turbo' },
      { label: 'gpt-3.5-turbo', value: 'gpt-3.5-turbo' },
    ],
    'Anthropic': [
      { label: 'claude-3-5-sonnet', value: 'claude-3-5-sonnet' },
      { label: 'claude-3-opus', value: 'claude-3-opus' },
      { label: 'claude-3-haiku', value: 'claude-3-haiku' },
    ],
    // etc...
  };

  const tabs = [
    { id: 'LLM Provider', icon: 'pi pi-bolt' },
    { id: 'OneDrive Integration', icon: 'pi pi-cloud' },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 transition-all duration-300 font-sans">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300" 
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-[700px] h-[500px] bg-[#F8FAFC] rounded-[24px] shadow-[0_30px_90px_rgba(0,0,0,0.3)] overflow-hidden flex transform transition-all animate-in fade-in zoom-in duration-300">
        
        {/* Left Mini Sidebar */}
        <div className="w-[200px] bg-white border-r border-slate-100 flex flex-col p-5">
            <div className="flex items-center gap-3 mb-8 px-2">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-100">
                    <i className="pi pi-cog text-[16px]" />
                </div>
                <div>
                  <h2 className="text-[16px] font-bold text-slate-800">Settings</h2>
                  <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-widest">Configuration</p>
                </div>
            </div>

            <div className="flex-1 space-y-2">
                {tabs.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-left
                                ${isActive 
                                    ? 'bg-indigo-50 text-indigo-700 shadow-sm' 
                                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}`}
                        >
                            <i className={`${tab.icon} text-[14px] ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                            <span className="text-[13.5px] font-bold tracking-tight">{tab.id}</span>
                        </button>
                    );
                })}
            </div>

            <div className="mt-auto p-4 bg-slate-50 rounded-2xl border border-slate-100/50">
                <p className="text-[11px] text-slate-400 font-bold mb-2 uppercase tracking-widest leading-none">Status</p>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"></span>
                    <span className="text-[12px] font-bold text-slate-600">All systems active</span>
                </div>
            </div>
        </div>

        {/* Right Content Area */}
        <div className="flex-1 flex flex-col relative">
            {/* Header */}
            <div className="px-10 py-6 border-b border-slate-100 bg-white/50 backdrop-blur-md flex items-center justify-between">
                <div>
                   <h3 className="text-[18px] font-extrabold text-slate-800 tracking-tight">{activeTab}</h3>
                   <p className="text-[12px] text-slate-400 font-medium">Manage your {activeTab.toLowerCase()} settings</p>
                </div>
                <button 
                    onClick={onClose}
                    className="w-8 h-8 flex items-center justify-center bg-slate-100 hover:bg-slate-200 text-slate-400 rounded-full transition-colors"
                >
                    <i className="pi pi-times text-[14px]" />
                </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-10 innerscroll">
                
                {activeTab === 'LLM Provider' && (
                    <div className="max-w-[480px] space-y-6 animate-in slide-in-from-right-4 duration-500">
                        <div className="space-y-2">
                            <label className="text-[13px] font-extrabold text-slate-800 ml-1 tracking-tight">AI Provider</label>
                            <Dropdown 
                                value={llmProvider} 
                                options={providers} 
                                onChange={(e) => setLlmProvider(e.value)} 
                                className="w-full !rounded-xl !border-slate-200 !shadow-sm !text-[13px] !bg-white group hover:!border-indigo-200 transition-all"
                                pt={{
                                    root: { className: 'flex items-center !h-[44px]' },
                                    input: { className: 'flex items-center !px-4 !font-semibold text-slate-700' },
                                    trigger: { className: '!w-10 !text-slate-400' }
                                }}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[13px] font-extrabold text-slate-800 ml-1 tracking-tight">API Key</label>
                            <div className="relative group">
                                <InputText 
                                    type={showApiKey ? 'text' : 'password'} 
                                    value={apiKey}
                                    onChange={(e) => setApiKey(e.target.value)}
                                    placeholder="sk-...." 
                                    className="w-full !rounded-xl !border-slate-200 !shadow-sm !text-[13px] !h-[44px] !px-4 !pr-10 !font-mono !font-medium focus:!border-indigo-400 transition-all"
                                />
                                <button 
                                    onClick={() => setShowApiKey(!showApiKey)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-500 transition-colors h-full flex items-center justify-center w-8"
                                >
                                    <i className={`pi ${showApiKey ? 'pi-eye-slash' : 'pi-eye'} text-[14px]`} />
                                </button>
                            </div>
                            <p className="text-[11px] text-slate-400 font-bold italic ml-1 flex items-center gap-1.5 uppercase tracking-wider mt-1">
                                <i className="pi pi-lock text-[10px]" />
                                Your API key is stored locally
                            </p>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[13px] font-extrabold text-slate-800 ml-1 tracking-tight">Model Selection</label>
                            <Dropdown 
                                value={model} 
                                options={models[llmProvider] || [{label: 'Select...', value: ''}]} 
                                onChange={(e) => setModel(e.value)} 
                                placeholder="Select a model"
                                className="w-full !rounded-xl !border-slate-200 !shadow-sm !text-[13px] !bg-white hover:!border-indigo-200 transition-all font-semibold"
                                pt={{
                                    root: { className: 'flex items-center !h-[44px]' },
                                    input: { className: 'flex items-center !px-4 text-slate-700' },
                                    trigger: { className: '!w-10 !text-slate-400' }
                                }}
                            />
                        </div>

                        <div className="pt-2">
                            <Button 
                                label="Save changes" 
                                className="!w-full !h-[44px] !bg-indigo-600 !border-indigo-600 !text-white !font-bold !rounded-xl !shadow-lg !shadow-indigo-100 hover:!bg-indigo-700 transition-all text-[14px]"
                            />
                        </div>
                    </div>
                )}

                {activeTab === 'OneDrive Integration' && (
                    <div className="animate-in slide-in-from-right-4 duration-500">
                        <div className="max-w-[480px] bg-white border border-slate-100 rounded-3xl p-8 shadow-sm">
                            <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center mb-6">
                                <i className="pi pi-microsoft text-[28px]" />
                            </div>
                            <h4 className="text-[18px] font-bold text-slate-800 mb-2">OneDrive Connection</h4>
                            <p className="text-[14px] text-slate-500 leading-relaxed font-medium mb-8">
                                Connect your OneDrive account to automatically sync and review documents directly from your cloud storage.
                            </p>
                            
                            <div className="flex items-center gap-4">
                                <Button 
                                    label="Connect OneDrive" 
                                    className="!flex-1 !h-[48px] !bg-blue-600 !border-blue-600 !text-white !font-bold !rounded-xl hover:!bg-blue-700 transition-colors"
                                />
                                <button className="px-4 py-2 text-[13px] font-bold text-slate-400 hover:text-slate-600 transition-colors">
                                    Learn more
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            
            {/* Footer shadow fade */}
            <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#F8FAFC] to-transparent pointer-events-none" />
        </div>
      </div>
    </div>
  );
}
