'use client';

import { useState } from 'react';
import { ChartIcon, DocumentIcon, GridIcon, PeopleIcon, PhoneIcon, SettingsIcon, PlusIcon } from './icons';
import { themes } from '../data/themes';

const navItems = [
  { icon: ChartIcon, label: 'Dashboard' },
  { icon: DocumentIcon, label: 'Product Tour' },

  { icon: GridIcon, label: 'Templates' },
  { icon: PeopleIcon, label: 'People' },
  { icon: PhoneIcon, label: 'Contact' },
  { icon: SettingsIcon, label: 'Settings' },
];

export default function Sidebar({ activeNav, setActiveNav, themeName, setThemeName, onContactClick, onProductTourClick, onSettingsClick, }) {
  const [tooltip, setTooltip] = useState(null);
  const theme = themes[themeName];

  return (
    <aside className="w-[60px] min-h-screen bg-white border-r border-slate-100 flex flex-col items-center py-4 gap-1 shrink-0">
      {/* Logo */}
      <div className={`w-9 h-9 ${theme.logoBg} rounded-lg flex items-center justify-center mb-5 shrink-0`}>
        <ChartIcon className="w-4 h-4 text-white" />
      </div>

      {/* Nav icons */}
      <div className="flex flex-col gap-1 w-full items-center">
        {navItems.map(({ icon: Icon, label }) => {
          const isActive = activeNav === label;
          const isContact = label === 'Contact';
          const isProductTour = label === 'Product Tour';
          const isSettings = label === 'Settings';


          return (
            <div
              key={label}
              className="relative"
              onMouseEnter={() => setTooltip(label)}
              onMouseLeave={() => setTooltip(null)}
            >
              <button
                onClick={() => {
                  if (isContact) {
                    onContactClick();
                  } else if (isProductTour) {
                    onProductTourClick();
                  } else if (isSettings) {
                    onSettingsClick();
                  } else {
                    setActiveNav(label);
                  }
                }}
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors
                  ${isActive
                    ? `${theme.activeBg} ${theme.activeText}`
                    : `text-slate-400 ${theme.hoverBg} ${theme.hoverText}`
                  }`}
              >
                <Icon className="w-[18px] h-[18px]" />
              </button>

              {/* Tooltip */}
              {tooltip === label && (
                <div className="absolute left-[52px] top-1/2 -translate-y-1/2 z-50 pointer-events-none">
                  <div className={`${theme.tooltip} text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg whitespace-nowrap shadow-lg`}>
                    {label}
                    <span className={`absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent ${theme.tooltipArrow}`} />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>





    </aside>
  );
}
