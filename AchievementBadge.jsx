import React from 'react';
import Icon from '../../../components/AppIcon';

const AchievementBadge = ({ achievement, size = 'default', showDetails = true }) => {
  const getBadgeColor = (type) => {
    switch (type) {
      case 'gold': return 'from-yellow-400 to-yellow-600';
      case 'silver': return 'from-gray-300 to-gray-500';
      case 'bronze': return 'from-orange-400 to-orange-600';
      case 'platinum': return 'from-purple-400 to-purple-600';
      default: return 'from-primary to-secondary';
    }
  };

  const getBadgeIcon = (category) => {
    const icons = {
      'Completion': 'CheckCircle',
      'Streak': 'Flame',
      'Mastery': 'Award',
      'Collaboration': 'Users',
      'Innovation': 'Lightbulb',
      'Leadership': 'Crown',
      'Dedication': 'Target',
      'Excellence': 'Star'
    };
    return icons?.[category] || 'Award';
  };

  const sizeClasses = {
    small: 'w-12 h-12',
    default: 'w-16 h-16',
    large: 'w-20 h-20'
  };

  const iconSizes = {
    small: 16,
    default: 20,
    large: 24
  };

  return (
    <div className="flex flex-col items-center space-y-2 group">
      <div className={`${sizeClasses?.[size]} relative`}>
        <div className={`w-full h-full rounded-full bg-gradient-to-br ${getBadgeColor(achievement?.type)} shadow-lg flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300`}>
          <Icon 
            name={getBadgeIcon(achievement?.category)} 
            size={iconSizes?.[size]} 
            className="text-white drop-shadow-sm"
          />
        </div>
        {achievement?.isNew && (
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-error rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
          </div>
        )}
      </div>
      {showDetails && (
        <div className="text-center">
          <h4 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
            {achievement?.title}
          </h4>
          <p className="text-xs text-muted-foreground mt-1 max-w-24 line-clamp-2">
            {achievement?.description}
          </p>
          <div className="flex items-center justify-center space-x-1 mt-1">
            <Icon name="Calendar" size={10} className="text-muted-foreground" />
            <span className="text-xs text-muted-foreground">
              {new Date(achievement.earnedDate)?.toLocaleDateString()}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default AchievementBadge;