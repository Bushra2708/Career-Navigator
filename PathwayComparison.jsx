import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PathwayComparison = ({ pathways, onClose, onRemoveFromComparison }) => {
  if (!pathways || pathways?.length === 0) return null;

  const getMetricColor = (value, type) => {
    switch (type) {
      case 'time':
        if (value <= 6) return 'text-emerald-600';
        if (value <= 12) return 'text-amber-600';
        return 'text-red-600';
      case 'salary':
        const numValue = parseInt(value?.replace(/[^0-9]/g, ''));
        if (numValue >= 100) return 'text-emerald-600';
        if (numValue >= 75) return 'text-amber-600';
        return 'text-red-600';
      case 'success':
        if (value >= 80) return 'text-emerald-600';
        if (value >= 60) return 'text-amber-600';
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getDifficultyIcon = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'Circle';
      case 'Intermediate': return 'CircleDot';
      case 'Advanced': return 'Target';
      default: return 'Circle';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Pathway Comparison</h2>
            <p className="text-gray-600 mt-1">Compare career pathways side by side</p>
          </div>
          <Button variant="ghost" size="sm" iconName="X" onClick={onClose} />
        </div>

        {/* Comparison Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {pathways?.map((pathway) => (
              <div key={pathway?.id} className="bg-gray-50 rounded-lg p-6 relative">
                {/* Remove Button */}
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="X"
                  onClick={() => onRemoveFromComparison(pathway?.id)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                />

                {/* Pathway Header */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 pr-8">{pathway?.title}</h3>
                  <p className="text-sm text-gray-600">{pathway?.description}</p>
                </div>

                {/* Key Metrics */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Timeline</span>
                    <span className={`font-semibold ${getMetricColor(parseInt(pathway?.averageTime), 'time')}`}>
                      {pathway?.averageTime}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Salary Range</span>
                    <span className={`font-semibold ${getMetricColor(pathway?.salaryRange, 'salary')}`}>
                      {pathway?.salaryRange}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Success Rate</span>
                    <span className={`font-semibold ${getMetricColor(pathway?.successRate, 'success')}`}>
                      {pathway?.successRate}%
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Difficulty</span>
                    <div className="flex items-center space-x-2">
                      <Icon name={getDifficultyIcon(pathway?.difficulty)} size={16} />
                      <span className="font-semibold text-gray-900">{pathway?.difficulty}</span>
                    </div>
                  </div>
                </div>

                {/* Skills Required */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Key Skills Required</h4>
                  <div className="flex flex-wrap gap-2">
                    {pathway?.keySkills?.slice(0, 6)?.map((skill, index) => (
                      <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800">
                        {skill}
                      </span>
                    ))}
                    {pathway?.keySkills?.length > 6 && (
                      <span className="text-xs text-gray-500">+{pathway?.keySkills?.length - 6} more</span>
                    )}
                  </div>
                </div>

                {/* Career Progression */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Career Steps</h4>
                  <div className="space-y-2">
                    {pathway?.steps?.slice(0, 4)?.map((step, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-xs font-semibold text-primary">{index + 1}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">{step?.role}</p>
                          <p className="text-xs text-gray-600">{step?.timeMonths}mo • {step?.salaryRange}</p>
                        </div>
                      </div>
                    ))}
                    {pathway?.steps?.length > 4 && (
                      <p className="text-xs text-gray-500 ml-9">+{pathway?.steps?.length - 4} more steps</p>
                    )}
                  </div>
                </div>

                {/* Pros and Cons */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-semibold text-emerald-700 mb-2 flex items-center">
                      <Icon name="Plus" size={14} className="mr-1" />
                      Pros
                    </h4>
                    <ul className="space-y-1">
                      {pathway?.pros?.slice(0, 3)?.map((pro, index) => (
                        <li key={index} className="text-xs text-gray-600">• {pro}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-red-700 mb-2 flex items-center">
                      <Icon name="Minus" size={14} className="mr-1" />
                      Cons
                    </h4>
                    <ul className="space-y-1">
                      {pathway?.cons?.slice(0, 3)?.map((con, index) => (
                        <li key={index} className="text-xs text-gray-600">• {con}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Comparison Actions */}
          <div className="mt-8 flex items-center justify-center space-x-4">
            <Button variant="outline" iconName="Download">
              Export Comparison
            </Button>
            <Button variant="default" iconName="BookmarkPlus">
              Save Comparison
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PathwayComparison;