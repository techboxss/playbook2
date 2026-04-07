'use client';

import { useState, useRef, useEffect } from 'react';
import { SearchIcon, HeartIcon, ChevronDownIcon } from './icons';
import { themes } from '../data/themes';
import ProfileDropdown from './ProfileDropdown';
import { useToggle } from '../../hooks/useToggle';
import { useClickOutside } from '../../hooks/useClickOutside';
import { useDebounce } from '../../hooks/useDebounce';

export default function Header({ activeNav, themeName }) {
  const [isProfileOpen, toggleProfile, { close: closeProfile }] = useToggle(false);
  const profileRef = useRef(null);
  useClickOutside(profileRef, closeProfile);

  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  const [userEmail, setUserEmail] = useState('simpleuser@domain.com');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('userEmail');
      if (stored) {
        setUserEmail(stored);
      }
    }
  }, []);

  const theme = themes[themeName];
  const userName = userEmail.split('@')[0];
  const initial = userName.charAt(0).toUpperCase();

  return (
    <header className="flex items-center justify-between px-8 py-2.5 bg-white border-b border-slate-100 shadow-sm shrink-0 relative z-30 w-full">
      {/* Dynamic title */}
      <h1 className="text-[18px] font-extrabold text-slate-900 tracking-tight">{activeNav}</h1>

      {/* Right group — search + avatar + heart */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <SearchIcon className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 pr-4 py-1.5 text-[12px] bg-white border border-slate-200 text-slate-600 placeholder-slate-400 rounded-lg outline-none w-[180px] focus:border-slate-300 transition-colors"
          />
        </div>
        
        <div className="relative" ref={profileRef}>
          <button 
            onClick={toggleProfile}
            className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl border border-slate-200 hover:border-slate-300 transition-all ${isProfileOpen ? 'bg-slate-50 border-slate-300' : 'bg-white'}`}
          >
            <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-[13px] overflow-hidden flex-shrink-0 shadow-sm">
              {initial}
            </div>
            <span className="text-[13px] font-medium text-slate-600 hidden md:inline">{userEmail}</span>
            <ChevronDownIcon className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''}`} />
          </button>
          
          <ProfileDropdown 
            isOpen={isProfileOpen} 
            onClose={closeProfile} 
            userEmail={userEmail}
          />
        </div>

        <button className="text-slate-400 hover:text-slate-600 transition-colors">
          <HeartIcon className="w-[18px] h-[18px]" />
        </button>
      </div>
    </header>
  );
}
