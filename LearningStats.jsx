import React from 'react';
import Icon from '../../../components/AppIcon';

const LearningStats = ({ stats }) => {
  const statCards = [
    {
      title: 'Learning Streak',
      value: stats?.learningStreak,
      unit: 'days',
      icon: 'Flame',
      color: 'text-warning bg-warning/10',
      trend: stats?.streakTrend,
      description: 'Consecutive days of learning'
    },
    {
      title: 'Skills Mastered',
      value: stats?.skillsMastered,
      unit: 'skills',
      icon: 'Award',
      color: 'text-success bg-success/10',
      trend: stats?.skillsTrend,
      description: 'Total skills completed'
    },
    {
      title: 'Hours Learned',
      value: stats?.hoursLearned,
      unit: 'hours',
      icon: 'Clock',
      color: 'text-primary bg-primary/10',
      trend: stats?.hoursTrend,
      description: 'This month'
    },
    {
      title: 'Projects Built',
      value: stats?.projectsBuilt,
      unit: 'projects',
      icon: 'FolderOpen',
      color: 'text-secondary bg-secondary/10',
      trend: stats?.projectsTrend,
      description: 'Portfolio pieces created'
    }
  ];

  const getTrendIcon = (trend) => {
    if (trend > 0) return 'TrendingUp';
    if (trend < 0) return 'TrendingDown';
    return 'Minus';
  };

  const getTrendColor = (trend) => {
    if (trend > 0) return 'text-success';
    if (trend < 0) return 'text-error';
    return 'text-muted-foreground';
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards?.map((stat, index) => (
        <div
          key={index}
          className="bg-card border border-border rounded-xl p-6 hover:shadow-elevated transition-all duration-300 group"
        >
          <div className="flex items-start justify-between mb-4">
            <div className={`w-12 h-12 rounded-lg ${stat?.color} flex items-center justify-center`}>
              <Icon name={stat?.icon} size={24} />
            </div>
            <div className="flex items-center space-x-1">
              <Icon 
                name={getTrendIcon(stat?.trend)} 
                size={16} 
                className={getTrendColor(stat?.trend)}
              />
              <span className={`text-xs font-medium ${getTrendColor(stat?.trend)}`}>
                {Math.abs(stat?.trend)}%
              </span>
            </div>
          </div>

          <div className="mb-2">
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                {stat?.value}
              </span>
              <span className="text-sm font-medium text-muted-foreground">
                {stat?.unit}
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-1">
              {stat?.title}
            </h4>
            <p className="text-xs text-muted-foreground">
              {stat?.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LearningStats;