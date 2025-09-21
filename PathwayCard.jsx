import React, { useState } from 'react';

import Button from '../../../components/ui/Button';

const PathwayCard = ({ pathway, onCompare, onBookmark, isBookmarked, onViewDetails }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getDifficultyColor = (level) => {
    switch (level) {
      case 'Beginner': return 'text-emerald-600 bg-emerald-50';
      case 'Intermediate': return 'text-amber-600 bg-amber-50';
      case 'Advanced': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getTimelineColor = (months) => {
    if (months <= 6) return 'text-emerald-600';
    if (months <= 12) return 'text-amber-600';
    return 'text-red-600';
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{pathway?.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{pathway?.description}</p>
          </div>
          <div className="flex items-center space-x-2 ml-4">
            <Button
              variant="ghost"
              size="sm"
              iconName={isBookmarked ? "Bookmark" : "BookmarkPlus"}
              onClick={() => onBookmark(pathway?.id)}
              className={isBookmarked ? "text-primary" : ""}
            />
            <Button
              variant="ghost"
              size="sm"
              iconName="BarChart3"
              onClick={() => onCompare(pathway?.id)}
            />
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-primary mb-1">{pathway?.averageTime}</div>
            <div className="text-xs text-gray-600">Timeline</div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-emerald-600 mb-1">{pathway?.salaryRange}</div>
            <div className="text-xs text-gray-600">Salary Range</div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-amber-600 mb-1">{pathway?.successRate}%</div>
            <div className="text-xs text-gray-600">Success Rate</div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(pathway?.difficulty)}`}>
              {pathway?.difficulty}
            </div>
          </div>
        </div>
      </div>
      {/* Pathway Steps Preview */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-gray-900">Career Progression</h4>
          <Button
            variant="ghost"
            size="sm"
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? 'Less' : 'More'}
          </Button>
        </div>

        <div className="space-y-3">
          {pathway?.steps?.slice(0, isExpanded ? pathway?.steps?.length : 3)?.map((step, index) => (
            <div key={index} className="flex items-center space-x-4">
              <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-sm font-semibold text-primary">{index + 1}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h5 className="font-medium text-gray-900">{step?.role}</h5>
                  <span className={`text-sm font-medium ${getTimelineColor(step?.timeMonths)}`}>
                    {step?.timeMonths}mo
                  </span>
                </div>
                <p className="text-sm text-gray-600 mt-1">{step?.description}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="text-sm text-emerald-600 font-medium">{step?.salaryRange}</span>
                  <div className="flex items-center space-x-1">
                    {step?.skills?.slice(0, 3)?.map((skill, skillIndex) => (
                      <span key={skillIndex} className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-50 text-blue-700">
                        {skill}
                      </span>
                    ))}
                    {step?.skills?.length > 3 && (
                      <span className="text-xs text-gray-500">+{step?.skills?.length - 3} more</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Action Buttons */}
      <div className="px-6 pb-6 flex items-center space-x-3">
        <Button
          variant="default"
          size="sm"
          iconName="ArrowRight"
          iconPosition="right"
          onClick={() => onViewDetails(pathway?.id)}
          className="flex-1"
        >
          Explore Pathway
        </Button>
        <Button
          variant="outline"
          size="sm"
          iconName="Download"
          onClick={() => {/* Handle download */}}
        >
          Export
        </Button>
      </div>
    </div>
  );
};

export default PathwayCard;