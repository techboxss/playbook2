'use client';

import { contracts } from '../data/contracts';
import { DotsIcon, SearchIcon, PlusIcon } from './icons';

const statusStyles = {
  Draft: 'bg-blue-50 text-blue-500',
  Signed: 'bg-emerald-50 text-emerald-500',
  Updated: 'bg-slate-50 text-slate-500',
  'Pending Review': 'bg-orange-50 text-orange-500',
};

export default function ContractsGrid({ onSelect, selectedId }) {
  return (
    <div className="px-5 mt-3">
      {/* Section header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <h3 className="text-[16px] font-black text-slate-800 tracking-tight">Contracts</h3>

        </div>

        <div className="flex-1 max-w-[300px] relative group">

        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {contracts.map((contract) => (
          <div
            key={contract.id}
            onClick={() => onSelect(contract)}
            className={`bg-white rounded-2xl p-4 border cursor-pointer transition-all hover:shadow-xl group
              ${selectedId === contract.id ? 'border-indigo-300 ring-4 ring-indigo-50/50 shadow-lg' : 'border-slate-100 shadow-sm'}`}
          >
            {/* Card header */}
            <div className="flex items-start justify-between mb-4">
              <h4 className="text-[13px] font-bold text-slate-800 leading-tight group-hover:text-indigo-600 transition-colors">
                {contract.title}
              </h4>
              <button className="text-slate-300 hover:text-slate-500 p-1 -mr-1 transition-colors">
                <DotsIcon className="w-4 h-4" />
              </button>
            </div>

            {/* Client Section */}
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500 text-[10px] font-bold">
                {contract.client?.charAt(0) || 'J'}
              </div>
              <p className="text-[12px] text-slate-600 font-semibold">{contract.client}</p>
            </div>

            {/* Footer row */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-50">
              <span className={`text-[11px] font-bold px-3 py-1 rounded-lg ${statusStyles[contract.status] || 'bg-slate-50 text-slate-400'}`}>
                {contract.status}
              </span>
              <span className="text-[12px] font-bold text-slate-400">{contract.progress}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
