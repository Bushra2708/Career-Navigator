import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AchievementTracker = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const achievements = [
    {
      id: 1,
      title: 'Assessment Master',
      description: 'Completed comprehensive career assessment',
      category: 'assessment',
      progress: 100,
      maxProgress: 100,
      status: 'completed',
      unlockedDate: '2025-01-10',
      icon: 'CheckCircle',
      color: '#059669',
      reward: 'Unlocked detailed career insights',
      nextLevel: null
    },
    {
      id: 2,
      title: 'Skill Explorer',
      description: 'Evaluated skills across 3 different categories',
      category: 'skills',
      progress: 3,
      maxProgress: 5,
      status: 'in-progress',
      unlockedDate: null,
      icon: 'Target',
      color: '#D97706',
      reward: 'Unlock advanced skill recommendations',
      nextLevel: 'Complete 2 more skill assessments'
    },
    {
      id: 3,
      title: 'Career Pathfinder',
      description: 'Explored 5 different career pathways',
      category: 'exploration',
      progress: 5,
      maxProgress: 5,
      status: 'completed',
      unlockedDate: '2025-01-12',
      icon: 'Route',
      color: '#1E3A8A',
      reward: 'Unlocked pathway comparison tool',
      nextLevel: null
    },
    {
      id: 4,
      title: 'Learning Enthusiast',
      description: 'Started 3 skill development courses',
      category: 'learning',
      progress: 2,
      maxProgress: 3,
      status: 'in-progress',
      unlockedDate: null,
      icon: 'BookOpen',
      color: '#7C3AED',
      reward: 'Unlock personalized learning paths',
      nextLevel: 'Start 1 more course'
    },
    {
      id: 5,
      title: 'AI Collaborator',
      description: 'Had 10 meaningful conversations with AI coach',
      category: 'ai-interaction',
      progress: 7,
      maxProgress: 10,
      status: 'in-progress',
      unlockedDate: null,
      icon: 'MessageSquare',
      color: '#0F766E',
      reward: 'Unlock advanced AI coaching features',
      nextLevel: '3 more AI conversations needed'
    },
    {
      id: 6,
      title: 'Profile Perfectionist',
      description: 'Completed 100% of profile information',
      category: 'profile',
      progress: 85,
      maxProgress: 100,
      status: 'in-progress',
      unlockedDate: null,
      icon: 'User',
      color: '#DC2626',
      reward: 'Unlock premium matching algorithm',
      nextLevel: 'Complete remaining profile sections'
    },
    {
      id: 7,
      title: 'Goal Setter',
      description: 'Set and tracked 5 career goals',
      category: 'goals',
      progress: 0,
      maxProgress: 5,
      status: 'locked',
      unlockedDate: null,
      icon: 'Flag',
      color: '#6B7280',
      reward: 'Unlock goal tracking dashboard',
      nextLevel: 'Complete skills assessment to unlock'
    },
    {
      id: 8,
      title: 'Network Builder',
      description: 'Connected with 3 industry professionals',
      category: 'networking',
      progress: 0,
      maxProgress: 3,
      status: 'locked',
      unlockedDate: null,
      icon: 'Users',
      color: '#6B7280',
      reward: 'Unlock networking recommendations',
      nextLevel: 'Complete career exploration to unlock'
    }
  ];

  const categories = [
    { key: 'all', name: 'All Achievements', icon: 'Trophy' },
    { key: 'assessment', name: 'Assessment', icon: 'ClipboardList' },
    { key: 'skills', name: 'Skills', icon: 'Target' },
    { key: 'exploration', name: 'Exploration', icon: 'Compass' },
    { key: 'learning', name: 'Learning', icon: 'BookOpen' },
    { key: 'ai-interaction', name: 'AI Coach', icon: 'Bot' },
    { key: 'profile', name: 'Profile', icon: 'User' },
    { key: 'goals', name: 'Goals', icon: 'Flag' },
    { key: 'networking', name: 'Network', icon: 'Users' }
  ];

  const filteredAchievements = selectedCategory === 'all' 
    ? achievements 
    : achievements?.filter(achievement => achievement?.category === selectedCategory);

  const completedCount = achievements?.filter(a => a?.status === 'completed')?.length;
  const inProgressCount = achievements?.filter(a => a?.status === 'in-progress')?.length;
  const totalPoints = achievements?.filter(a => a?.status === 'completed')?.length * 100;

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return 'CheckCircle';
      case 'in-progress': return 'Clock';
      case 'locked': return 'Lock';
      default: return 'Circle';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-success';
      case 'in-progress': return 'text-warning';
      case 'locked': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  const getProgressColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-success';
      case 'in-progress': return 'bg-warning';
      case 'locked': return 'bg-muted-foreground/30';
      default: return 'bg-muted-foreground';
    }
  };

  return (
    <div className="bg-card rounded-xl p-6 border border-border">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Achievement Tracker</h3>
          <p className="text-sm text-muted-foreground">Track your progress and unlock new insights</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">{totalPoints}</div>
            <div className="text-xs text-muted-foreground">Points Earned</div>
          </div>
          <Button variant="outline" size="sm" iconName="Award">
            View All
          </Button>
        </div>
      </div>
      {/* Progress Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-surface rounded-lg">
        <div className="text-center">
          <div className="text-2xl font-bold text-success mb-1">{completedCount}</div>
          <div className="text-xs text-muted-foreground">Completed</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-warning mb-1">{inProgressCount}</div>
          <div className="text-xs text-muted-foreground">In Progress</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-muted-foreground mb-1">
            {achievements?.length - completedCount - inProgressCount}
          </div>
          <div className="text-xs text-muted-foreground">Locked</div>
        </div>
      </div>
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories?.map((category) => (
          <button
            key={category?.key}
            onClick={() => setSelectedCategory(category?.key)}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              selectedCategory === category?.key
                ? 'bg-primary text-primary-foreground'
                : 'bg-surface text-muted-foreground hover:text-foreground hover:bg-surface-hover'
            }`}
          >
            <Icon name={category?.icon} size={16} />
            <span className="hidden sm:inline">{category?.name}</span>
          </button>
        ))}
      </div>
      {/* Achievements Grid */}
      <div className="grid gap-4">
        {filteredAchievements?.map((achievement) => (
          <div
            key={achievement?.id}
            className={`border rounded-lg p-4 transition-all duration-200 ${
              achievement?.status === 'completed' 
                ? 'border-success/30 bg-success/5 hover:shadow-elevated' 
                : achievement?.status === 'in-progress' ?'border-warning/30 bg-warning/5 hover:shadow-elevated' :'border-border bg-muted/20 opacity-60'
            }`}
          >
            <div className="flex items-start space-x-4">
              <div 
                className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  achievement?.status === 'locked' ? 'bg-muted/30' : ''
                }`}
                style={{ 
                  backgroundColor: achievement?.status !== 'locked' ? `${achievement?.color}15` : undefined 
                }}
              >
                <Icon 
                  name={achievement?.status === 'locked' ? 'Lock' : achievement?.icon} 
                  size={24} 
                  color={achievement?.status === 'locked' ? '#6B7280' : achievement?.color} 
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-foreground">{achievement?.title}</h4>
                  <Icon 
                    name={getStatusIcon(achievement?.status)} 
                    size={20} 
                    className={getStatusColor(achievement?.status)}
                  />
                </div>
                
                <p className="text-sm text-muted-foreground mb-3">{achievement?.description}</p>
                
                {/* Progress Bar */}
                <div className="mb-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-muted-foreground">Progress</span>
                    <span className="text-xs font-medium text-foreground">
                      {achievement?.progress}/{achievement?.maxProgress}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${getProgressColor(achievement?.status)}`}
                      style={{ width: `${(achievement?.progress / achievement?.maxProgress) * 100}%` }}
                    />
                  </div>
                </div>
                
                {/* Reward & Next Level */}
                <div className="space-y-2">
                  <div className="flex items-start space-x-2">
                    <Icon name="Gift" size={14} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-muted-foreground">{achievement?.reward}</span>
                  </div>
                  
                  {achievement?.nextLevel && (
                    <div className="flex items-start space-x-2">
                      <Icon name="ArrowRight" size={14} className="text-warning flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-muted-foreground">{achievement?.nextLevel}</span>
                    </div>
                  )}
                  
                  {achievement?.unlockedDate && (
                    <div className="flex items-center space-x-2">
                      <Icon name="Calendar" size={14} className="text-success" />
                      <span className="text-xs text-success">
                        Unlocked on {new Date(achievement.unlockedDate)?.toLocaleDateString()}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Call to Action */}
      <div className="mt-6 p-4 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg border border-primary/10">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-semibold text-foreground mb-1">Keep Going!</h4>
            <p className="text-sm text-muted-foreground">
              Complete more assessments to unlock advanced features and insights.
            </p>
          </div>
          <Button variant="default" iconName="Zap">
            Continue Journey
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AchievementTracker;