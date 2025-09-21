import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressInsight = ({ insight, isVisible }) => {
  if (!isVisible || !insight) return null;

  const getInsightIcon = (type) => {
    switch (type) {
      case 'strength': return 'TrendingUp';
      case 'interest': return 'Heart';
      case 'skill': return 'Target';
      case 'personality': return 'User';
      default: return 'Lightbulb';
    }
  };

  const getInsightColor = (type) => {
    switch (type) {
      case 'strength': return 'text-green-600 bg-green-50 border-green-200';
      case 'interest': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'skill': return 'text-purple-600 bg-purple-50 border-purple-200';
      case 'personality': return 'text-amber-600 bg-amber-50 border-amber-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className={`animate-fade-in-up border-2 rounded-lg p-4 mb-6 ${getInsightColor(insight?.type)}`}>
      <div className="flex items-start space-x-3">
        <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
          insight?.type === 'strength' ? 'bg-green-100' :
          insight?.type === 'interest' ? 'bg-blue-100' :
          insight?.type === 'skill' ? 'bg-purple-100' :
          insight?.type === 'personality' ? 'bg-amber-100' : 'bg-gray-100'
        }`}>
          <Icon 
            name={getInsightIcon(insight?.type)} 
            size={16} 
            className={
              insight?.type === 'strength' ? 'text-green-600' :
              insight?.type === 'interest' ? 'text-blue-600' :
              insight?.type === 'skill' ? 'text-purple-600' :
              insight?.type === 'personality' ? 'text-amber-600' : 'text-gray-600'
            }
          />
        </div>
        <div className="flex-1">
          <h4 className={`font-semibold mb-1 ${
            insight?.type === 'strength' ? 'text-green-800' :
            insight?.type === 'interest' ? 'text-blue-800' :
            insight?.type === 'skill' ? 'text-purple-800' :
            insight?.type === 'personality' ? 'text-amber-800' : 'text-gray-800'
          }`}>
            {insight?.title}
          </h4>
          <p className={`text-sm ${
            insight?.type === 'strength' ? 'text-green-700' :
            insight?.type === 'interest' ? 'text-blue-700' :
            insight?.type === 'skill' ? 'text-purple-700' :
            insight?.type === 'personality' ? 'text-amber-700' : 'text-gray-700'
          }`}>
            {insight?.message}
          </p>
          {insight?.suggestion && (
            <div className="mt-2 p-2 bg-white/50 rounded border">
              <p className="text-xs font-medium text-gray-700">
                💡 {insight?.suggestion}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProgressInsight;