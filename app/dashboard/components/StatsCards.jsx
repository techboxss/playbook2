'use client';

import { stats } from '../data/contracts';

const colorMap = {
  purple: { bar: 'bg-purple-400', icon: 'bg-purple-50 text-purple-600' },
  green: { bar: 'bg-emerald-400', icon: 'bg-emerald-50 text-emerald-600' },
  orange: { bar: 'bg-orange-400', icon: 'bg-orange-50 text-orange-500' },
  teal: { bar: 'bg-teal-400', icon: 'bg-teal-50 text-teal-600' },
};

const iconPaths = {
  total: <path d="M9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4zm2 2H5V5h14v14zM3 3v18h18V3H3z" fill="currentColor" />,
  active: <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" fill="currentColor" />,
  draft: <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" fill="currentColor" />,
  completed: <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5l-4-4 1.41-1.41L10 13.67l6.59-6.59L18 8.5l-8 8z" fill="currentColor" />,
};

export default function StatsCards() {
  return (
    <div className="grid grid-cols-4 gap-4 px-5 mt-4">
      {stats.map((stat) => {
        const colors = colorMap[stat.color] || colorMap.purple;
        return (
          <div key={stat.label} className="bg-white rounded-[14px] p-3 border border-slate-100 shadow-sm transition-all hover:shadow-md group flex flex-col justify-between">
            <div>
              <div className={`w-7 h-7 rounded-md flex items-center justify-center mb-2 transition-colors ${colors.icon}`}>
                <svg className="w-[14px] h-[14px] opacity-80" viewBox="0 0 24 24">{iconPaths[stat.icon]}</svg>
              </div>

              <div className="mb-2">
                <p className="text-[10px] text-slate-400 font-bold tracking-tight mb-[2px] uppercase leading-none">{stat.label}</p>
                <h3 className="text-[18px] font-black text-slate-800 tracking-tight leading-none">
                  {stat.value.toLocaleString()}
                </h3>
              </div>
            </div>

            {stat.progress !== null && (
              <div className="mt-auto">
                <div className="h-[4px] bg-slate-50 rounded-full overflow-hidden border border-slate-100/50">
                  <div 
                    className={`h-full rounded-full transition-all duration-700 ${colors.bar}`} 
                    style={{ width: `${stat.progress}%` }} 
                  />
                </div>
                <p className="text-[10px] text-slate-400 mt-1.5 font-bold leading-none">{stat.progress}%</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
