import React from 'react';
import Icon from '../../../components/AppIcon';

const SkillProgressCard = ({ skill, onViewDetails, onStartLearning }) => {
  const getProgressColor = (level) => {
    if (level >= 80) return 'bg-success';
    if (level >= 60) return 'bg-accent';
    if (level >= 40) return 'bg-warning';
    return 'bg-error';
  };

  const getSkillIcon = (category) => {
    const icons = {
      'Technical': 'Code',
      'Design': 'Palette',
      'Business': 'TrendingUp',
      'Communication': 'MessageCircle',
      'Leadership': 'Users',
      'Data': 'BarChart3',
      'Marketing': 'Megaphone',
      'Project Management': 'Calendar'
    };
    return icons?.[category] || 'BookOpen';
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 hover:shadow-elevated transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 rounded-lg ${getProgressColor(skill?.currentLevel)} bg-opacity-10 flex items-center justify-center`}>
            <Icon 
              name={getSkillIcon(skill?.category)} 
              size={24} 
              className={`${getProgressColor(skill?.currentLevel)?.replace('bg-', 'text-')}`}
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
              {skill?.name}
            </h3>
            <p className="text-sm text-muted-foreground">{skill?.category}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-xs font-medium text-muted-foreground">
            {skill?.currentLevel}%
          </span>
          <Icon name="TrendingUp" size={16} className="text-success" />
        </div>
      </div>
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-foreground">Progress</span>
          <span className="text-sm text-muted-foreground">
            {skill?.currentLevel}% of {skill?.targetLevel}%
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className={`h-2 rounded-full ${getProgressColor(skill?.currentLevel)} transition-all duration-500`}
            style={{ width: `${(skill?.currentLevel / skill?.targetLevel) * 100}%` }}
          />
        </div>
      </div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <Icon name="Clock" size={14} className="text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{skill?.timeToComplete}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Award" size={14} className="text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{skill?.badges} badges</span>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          {skill?.difficulty === 'Beginner' && <Icon name="Circle" size={12} className="text-success" />}
          {skill?.difficulty === 'Intermediate' && <Icon name="Circle" size={12} className="text-warning" />}
          {skill?.difficulty === 'Advanced' && <Icon name="Circle" size={12} className="text-error" />}
          <span className="text-xs font-medium text-muted-foreground">{skill?.difficulty}</span>
        </div>
      </div>
      <div className="flex space-x-2">
        <button
          onClick={() => onViewDetails(skill)}
          className="flex-1 px-4 py-2 bg-surface hover:bg-surface-hover text-foreground text-sm font-medium rounded-lg transition-colors"
        >
          View Details
        </button>
        <button
          onClick={() => onStartLearning(skill)}
          className="flex-1 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium rounded-lg transition-colors"
        >
          Continue Learning
        </button>
      </div>
    </div>
  );
};

export default SkillProgressCard;