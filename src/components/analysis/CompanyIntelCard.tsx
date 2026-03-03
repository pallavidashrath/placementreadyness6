import React from 'react';
import { Building2, Briefcase, Users, Target, Info } from 'lucide-react';
import type { CompanyIntel } from '../../types/analysis';

interface CompanyIntelCardProps {
  intel: CompanyIntel;
}

export const CompanyIntelCard: React.FC<CompanyIntelCardProps> = ({ intel }) => {
  const getSizeColor = (size: string) => {
    switch (size) {
      case 'enterprise':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'mid':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'startup':
        return 'bg-green-100 text-green-700 border-green-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/5 to-primary/10 px-6 py-4 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Building2 className="text-primary" size={20} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{intel.name}</h3>
              <p className="text-sm text-gray-500">Company Intelligence</p>
            </div>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getSizeColor(intel.size)}`}>
            {intel.sizeLabel}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-5">
        {/* Industry & Size Row */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
              <Briefcase className="text-blue-600" size={16} />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Industry</p>
              <p className="text-sm font-medium text-gray-900">{intel.industry}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center flex-shrink-0">
              <Users className="text-indigo-600" size={16} />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">Company Size</p>
              <p className="text-sm font-medium text-gray-900">{intel.sizeLabel}</p>
            </div>
          </div>
        </div>

        {/* Hiring Focus */}
        <div className="bg-amber-50 rounded-lg p-4 border border-amber-100">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
              <Target className="text-amber-600" size={16} />
            </div>
            <div>
              <p className="text-xs text-amber-700 uppercase tracking-wide font-medium mb-1">
                Typical Hiring Focus
              </p>
              <p className="text-sm text-amber-900 leading-relaxed">{intel.hiringFocus}</p>
            </div>
          </div>
        </div>

        {/* Demo Mode Note */}
        <div className="flex items-center gap-2 text-xs text-gray-400 pt-2 border-t border-gray-100">
          <Info size={12} />
          <span>Demo Mode: Company intel generated heuristically</span>
        </div>
      </div>
    </div>
  );
};
