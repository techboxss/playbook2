'use client';

import { UserIcon, SettingsIcon, SupportIcon, LogoutIcon } from './icons';

export default function ProfileDropdown({ isOpen, onClose, userEmail = 'simpleuser@domain.com' }) {
  if (!isOpen) return null;

  const userName = userEmail.split('@')[0];
  const displayName = userName.charAt(0).toUpperCase() + userName.slice(1);

  return (
    <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-slate-100 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
      {/* Arrow pointer */}
      <div className="absolute -top-1.5 right-6 w-3 h-3 bg-white border-t border-l border-slate-100 rotate-45" />

      {/* User Info Header */}
      <div className="p-5 border-b border-slate-50 relative bg-white">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-slate-50 ring-2 ring-slate-100/50 bg-indigo-600 flex items-center justify-center text-white font-bold text-[20px] shadow-inner shrink-0">
            {displayName.charAt(0)}
          </div>
          <div className="flex-1">
            <h3 className="text-[15px] font-bold text-slate-800 leading-tight truncate w-[180px]">{displayName}</h3>
            <p className="text-[13px] text-slate-500 mt-0.5 truncate w-[180px]" title={userEmail}>{userEmail}</p>
            
            <div className="mt-2.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-600 text-[11px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                Admin
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="py-2">
        <button className="w-full flex items-center gap-3 px-5 py-2.5 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors text-[14px]">
          <UserIcon className="w-[18px] h-[18px] text-slate-400" />
          <span>Profile</span>
        </button>
        
        <button className="w-full flex items-center gap-3 px-5 py-2.5 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors text-[14px]">
          <SettingsIcon className="w-[18px] h-[18px] text-slate-400" />
          <span>Settings</span>
        </button>
        
        <button className="w-full flex items-center gap-3 px-5 py-2.5 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors text-[14px]">
          <SupportIcon className="w-[18px] h-[18px] text-slate-400" />
          <span>Support</span>
        </button>
      </div>

      {/* Footer / Sign Out */}
      <div className="p-3 bg-slate-50/50">
        <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-slate-600 hover:bg-white hover:text-slate-900 hover:shadow-sm transition-all text-[14px] font-medium border border-transparent hover:border-slate-100">
          <LogoutIcon className="w-[18px] h-[18px] text-slate-400" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
}
