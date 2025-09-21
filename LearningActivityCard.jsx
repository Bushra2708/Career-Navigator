import React from 'react';
import Icon from '../../../components/AppIcon';

const LearningActivityCard = ({ activity, onStartActivity, onViewActivity }) => {
  const getActivityIcon = (type) => {
    const icons = {
      'Flashcards': 'Brain',
      'Project': 'FolderOpen',
      'Quiz': 'HelpCircle',
      'Video': 'Play',
      'Reading': 'BookOpen',
      'Practice': 'Code',
      'Assessment': 'ClipboardCheck',
      'Workshop': 'Users'
    };
    return icons?.[type] || 'BookOpen';
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'text-success bg-success/10 border-success/20';
      case 'Intermediate': return 'text-warning bg-warning/10 border-warning/20';
      case 'Advanced': return 'text-error bg-error/10 border-error/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'text-success bg-success/10';
      case 'In Progress': return 'text-warning bg-warning/10';
      case 'Not Started': return 'text-muted-foreground bg-muted';
      case 'Locked': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 hover:shadow-elevated transition-all duration-300 group">
      <div className="flex items-start space-x-4">
        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
          <Icon name={getActivityIcon(activity?.type)} size={20} className="text-primary" />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1 min-w-0">
              <h4 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                {activity?.title}
              </h4>
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                {activity?.description}
              </p>
            </div>
            <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(activity?.status)} flex-shrink-0`}>
              {activity?.status}
            </span>
          </div>

          <div className="flex items-center space-x-4 mb-3">
            <div className="flex items-center space-x-1">
              <Icon name="Clock" size={14} className="text-muted-foreground" />
              <span className="text-xs text-muted-foreground">{activity?.duration}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Users" size={14} className="text-muted-foreground" />
              <span className="text-xs text-muted-foreground">{activity?.participants} learners</span>
            </div>
            <span className={`px-2 py-1 rounded-md text-xs font-medium border ${getDifficultyColor(activity?.difficulty)}`}>
              {activity?.difficulty}
            </span>
          </div>

          {activity?.progress !== undefined && (
            <div className="mb-3">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-medium text-foreground">Progress</span>
                <span className="text-xs text-muted-foreground">{activity?.progress}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-1.5">
                <div 
                  className="h-1.5 bg-primary rounded-full transition-all duration-500"
                  style={{ width: `${activity?.progress}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1">
                <Icon name="Star" size={14} className="text-warning fill-current" />
                <span className="text-xs font-medium text-foreground">{activity?.rating}</span>
              </div>
              {activity?.points && (
                <div className="flex items-center space-x-1">
                  <Icon name="Zap" size={14} className="text-accent" />
                  <span className="text-xs font-medium text-accent">{activity?.points} pts</span>
                </div>
              )}
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={() => onViewActivity(activity)}
                className="px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Details
              </button>
              <button
                onClick={() => onStartActivity(activity)}
                disabled={activity?.status === 'Locked'}
                className="px-3 py-1.5 bg-primary hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground text-primary-foreground text-xs font-medium rounded-md transition-colors"
              >
                {activity?.status === 'Completed' ? 'Review' : 
                 activity?.status === 'In Progress' ? 'Continue' : 
                 activity?.status === 'Locked' ? 'Locked' : 'Start'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningActivityCard;