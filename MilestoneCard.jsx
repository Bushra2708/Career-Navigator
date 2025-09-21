import React from 'react';
import Icon from '../../../components/AppIcon';

const MilestoneCard = ({ milestone, isActive, onCelebrate }) => {
  if (!isActive) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden animate-scale-in">
        {/* Celebration Header */}
        <div className="bg-gradient-to-r from-primary to-secondary p-6 text-center text-white">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name={milestone?.icon} size={32} color="white" strokeWidth={2} />
          </div>
          <h3 className="text-2xl font-bold mb-2">🎉 Milestone Achieved!</h3>
          <p className="text-white/90">{milestone?.title}</p>
        </div>

        {/* Achievement Details */}
        <div className="p-6">
          <div className="text-center mb-6">
            <p className="text-gray-600 mb-4">{milestone?.description}</p>
            
            {/* Achievement Badge */}
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-amber-100 to-yellow-100 px-4 py-2 rounded-full border border-amber-200">
              <Icon name="Award" size={20} className="text-amber-600" />
              <span className="font-semibold text-amber-800">{milestone?.badge}</span>
            </div>
          </div>

          {/* Progress Stats */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{milestone?.stats?.completed}</div>
              <div className="text-sm text-blue-700">Questions Completed</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{milestone?.stats?.insights}</div>
              <div className="text-sm text-green-700">Insights Discovered</div>
            </div>
          </div>

          {/* Motivational Message */}
          <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg p-4 mb-6">
            <div className="flex items-start space-x-3">
              <Icon name="MessageCircle" size={20} className="text-primary mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-800 mb-1">Keep Going!</p>
                <p className="text-sm text-gray-600">{milestone?.motivation}</p>
              </div>
            </div>
          </div>

          {/* Continue Button */}
          <button
            onClick={onCelebrate}
            className="w-full bg-gradient-to-r from-primary to-secondary text-white font-semibold py-3 px-6 rounded-lg hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2"
          >
            <span>Continue Assessment</span>
            <Icon name="ArrowRight" size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MilestoneCard;