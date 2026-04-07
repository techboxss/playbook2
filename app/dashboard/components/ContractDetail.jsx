'use client';

import { useState } from 'react';
import { ArrowLeftIcon, DotsIcon, DownloadIcon, EditIcon, CalendarIcon, PaperclipIcon } from './icons';

const tabs = ['Overview', 'Activity', 'Versions', 'Settings'];

const stageOrder = ['draft', 'reviewing', 'signed'];
const stageLabels = { draft: 'Draft', reviewing: 'Reviewing', signed: 'Signed' };
const stageTime = { draft: 'Last uilocment', reviewing: '2 diys ago', signed: '2 Hours ago' };

export default function ContractDetail({ contract, onClose }) {
  const [activeTab, setActiveTab] = useState('Overview');
  if (!contract) return null;

  const currentStageIdx = stageOrder.indexOf(contract.progressStage);

  return (
    <div className="w-[340px] shrink-0 bg-white border-l border-slate-100 h-full flex flex-col overflow-hidden">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 shrink-0">
        <button onClick={onClose} className="flex items-center gap-1.5 text-[12px] text-slate-500 hover:text-slate-800 font-medium transition-colors">
          <ArrowLeftIcon className="w-3.5 h-3.5" />
          Back to Contracts
        </button>
        <DotsIcon className="w-4 h-4 text-slate-400 cursor-pointer" />
      </div>

      <div className="flex-1 overflow-y-auto innerscroll">
        {/* Title area */}
        <div className="px-4 pt-4 pb-3 border-b border-slate-100">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h2 className="text-[16px] font-bold text-slate-800 leading-tight">{contract.title}</h2>
            <div className="flex items-center gap-1 shrink-0">
              <button className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors">
                <EditIcon className="w-3.5 h-3.5 text-slate-500" />
              </button>
              <button className="flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-600 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors">
                <DownloadIcon className="w-3.5 h-3.5" />
                Download
              </button>
              <DotsIcon className="w-4 h-4 text-slate-400 cursor-pointer" />
            </div>
          </div>
          <div className="flex items-center gap-1.5 mb-1">
            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-orange-300 to-pink-400 flex items-center justify-center text-white text-[8px] font-bold">JA</div>
            <span className="text-[12px] text-slate-500">{contract.client}</span>
          </div>
          <p className="text-[11px] text-slate-400">Contract ID: {contract.id} / 2 hours ago</p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-100 px-4">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2.5 px-3 text-[12px] font-semibold transition-colors border-b-2 -mb-px
                ${activeTab === tab
                  ? 'text-indigo-600 border-indigo-600'
                  : 'text-slate-400 border-transparent hover:text-slate-600'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Overview content */}
        {activeTab === 'Overview' && (
          <div className="px-4 py-4 space-y-5">

            {/* Progress */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-[13px] font-bold text-slate-700">Progress</h4>
                <button className="text-[11px] text-indigo-500 font-semibold hover:text-indigo-700">View all &gt;</button>
              </div>
              <div className="flex items-center gap-1">
                {stageOrder.map((stage, i) => {
                  const isDone = i < currentStageIdx;
                  const isCurrent = i === currentStageIdx;
                  return (
                    <div key={stage} className="flex items-center gap-1 flex-1">
                      <div className="flex flex-col items-center flex-1">
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mb-1
                          ${isDone ? 'bg-green-500 border-green-500' : isCurrent ? 'border-indigo-500' : 'border-slate-200'}`}
                        >
                          {isDone && (
                            <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          )}
                          {isCurrent && <span className="w-2 h-2 rounded-full bg-indigo-500 block" />}
                        </div>
                        <span className="text-[10px] font-semibold text-slate-600">{stageLabels[stage]}</span>
                        <span className="text-[9px] text-slate-400 text-center">{stageTime[stage]}</span>
                      </div>
                      {i < stageOrder.length - 1 && (
                        <div className={`h-0.5 w-6 mt-[-18px] ${isDone ? 'bg-green-400' : 'bg-slate-200'}`} />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Participants */}
            {contract.participants?.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-[13px] font-bold text-slate-700">Participants</h4>
                  <button className="w-6 h-6 rounded-lg bg-slate-100 flex items-center justify-center">
                    <svg className="w-3 h-3 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                    </svg>
                  </button>
                </div>
                <div className="space-y-2">
                  {contract.participants.map((p) => (
                    <div key={p.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-300 to-purple-400 flex items-center justify-center text-white text-[10px] font-bold">{p.avatar}</div>
                        <div>
                          <p className="text-[12px] font-semibold text-slate-700">{p.name}</p>
                          <p className="text-[10px] text-slate-400">{p.company}</p>
                        </div>
                      </div>
                      <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">{p.role}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Timeline */}
            {contract.timeline?.length > 0 && (
              <div>
                <h4 className="text-[13px] font-bold text-slate-700 mb-2">Timeline</h4>
                {contract.timeline.map((t, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-pink-300 to-rose-400 flex items-center justify-center text-white text-[10px] font-bold">{t.avatar}</div>
                      <div>
                        <p className="text-[12px] font-semibold text-slate-700">{t.name}</p>
                        <p className="text-[10px] text-slate-400">{t.status}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-[10px] text-slate-400">{t.time}</span>
                      <svg className="w-3 h-3 text-slate-300" viewBox="0 0 24 24" fill="currentColor"><path d="M7 10l5 5 5-5H7z" /></svg>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Contract Details sidebar */}
        <div className="px-4 pb-4 border-t border-slate-100 pt-4 space-y-4">
          <div>
            <h4 className="text-[13px] font-bold text-slate-700 mb-2">Contract Details</h4>
            <div className="space-y-1.5 text-[11px]">
              {[
                { label: 'Type', value: contract.type },
                { label: 'Created', value: contract.createdBy, link: true },
                { label: 'Created on', value: contract.createdOn },
                { label: 'Recipient', value: contract.recipient },
                { label: 'Signature request', value: contract.signatureRequest, more: true },
              ].map(({ label, value, link, more }) => (
                <div key={label} className="flex items-center gap-2 text-slate-500">
                  <PaperclipIcon className="w-3 h-3 text-slate-300 shrink-0" />
                  <span className="text-slate-400 w-[90px] shrink-0">{label}:</span>
                  <span className={`${link ? 'text-indigo-500 font-semibold' : 'text-slate-600 font-medium'}`}>{value}</span>
                  {more && <span className="text-slate-400 ml-auto">→</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Attachments */}
          {contract.attachments?.length > 0 && (
            <div>
              <h4 className="text-[13px] font-bold text-slate-700 mb-2">Attachments</h4>
              {contract.attachments.map((a) => (
                <div key={a.name} className="flex items-center justify-between bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-red-500 rounded flex items-center justify-center text-white text-[8px] font-bold">PDF</div>
                    <span className="text-[11px] text-slate-700 font-medium">{a.name}</span>
                  </div>
                  <button className="text-slate-400 hover:text-slate-600"><DownloadIcon className="w-3.5 h-3.5" /></button>
                </div>
              ))}
            </div>
          )}

          {/* Reminders */}
          {contract.reminders?.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-2">
                <svg className="w-3.5 h-3.5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>
                <h4 className="text-[13px] font-bold text-slate-700">Reminders</h4>
              </div>
              {contract.reminders.map((r, i) => (
                <div key={i} className="text-[11px] text-slate-500 space-y-1">
                  <div className="flex items-center gap-2">
                    <CalendarIcon className="w-3 h-3 text-slate-300" />
                    <span>Due: {r.due}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-3 h-3 text-teal-400" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10" /></svg>
                    <span>{r.assignee}</span>
                  </div>
                </div>
              ))}
              <button className="flex items-center gap-1 text-[11px] text-slate-500 hover:text-indigo-600 mt-2 font-medium transition-colors">
                <span className="text-lg leading-none">+</span> Add Reminder
              </button>
            </div>
          )}

          {/* CTA */}
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-4 text-center">
            <p className="text-[13px] font-bold text-slate-700 mb-3">Need to make changes?</p>
            <button className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2.5 rounded-xl text-[13px] font-bold transition-colors w-full justify-center">
              <EditIcon className="w-4 h-4" />
              Edit Contract
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
