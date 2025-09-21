import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AchievementCenter = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const achievements = [
    {
      id: 1,
      title: "Assessment Master",
      description: "Completed comprehensive career assessment",
      category: "assessment",
      icon: "Award",
      color: "bg-blue-500",
      earned: true,
      earnedDate: "2025-08-10",
      points: 100,
      rarity: "common"
    },
    {
      id: 2,
      title: "Learning Streak",
      description: "Maintained 7-day learning streak",
      category: "learning",
      icon: "Flame",
      color: "bg-orange-500",
      earned: true,
      earnedDate: "2025-08-15",
      points: 150,
      rarity: "uncommon"
    },
    {
      id: 3,
      title: "Skill Builder",
      description: "Completed first skill development module",
      category: "skills",
      icon: "GraduationCap",
      color: "bg-emerald-500",
      earned: true,
      earnedDate: "2025-08-12",
      points: 200,
      rarity: "common"
    },
    {
      id: 4,
      title: "Network Connector",
      description: "Connected with 5 industry professionals",
      category: "networking",
      icon: "Users",
      color: "bg-purple-500",
      earned: false,
      progress: 60,
      target: 5,
      current: 3,
      points: 250,
      rarity: "uncommon"
    },
    {
      id: 5,
      title: "Goal Achiever",
      description: "Completed first career milestone",
      category: "goals",
      icon: "Target",
      color: "bg-red-500",
      earned: false,
      progress: 25,
      target: 1,
      current: 0,
      points: 300,
      rarity: "rare"
    },
    {
      id: 6,
      title: "Portfolio Pioneer",
      description: "Created professional portfolio website",
      category: "portfolio",
      icon: "Briefcase",
      color: "bg-indigo-500",
      earned: false,
      progress: 20,
      target: 1,
      current: 0,
      points: 400,
      rarity: "rare"
    }
  ];

  const categories = [
    { id: 'all', name: 'All', icon: 'Grid3X3' },
    { id: 'assessment', name: 'Assessment', icon: 'ClipboardList' },
    { id: 'learning', name: 'Learning', icon: 'BookOpen' },
    { id: 'skills', name: 'Skills', icon: 'GraduationCap' },
    { id: 'networking', name: 'Network', icon: 'Users' },
    { id: 'goals', name: 'Goals', icon: 'Target' },
    { id: 'portfolio', name: 'Portfolio', icon: 'Briefcase' }
  ];

  const stats = {
    totalEarned: achievements?.filter(a => a?.earned)?.length,
    totalPoints: achievements?.filter(a => a?.earned)?.reduce((sum, a) => sum + a?.points, 0),
    totalAvailable: achievements?.length,
    completionRate: Math.round((achievements?.filter(a => a?.earned)?.length / achievements?.length) * 100)
  };

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'common': return 'text-gray-600 bg-gray-100';
      case 'uncommon': return 'text-green-600 bg-green-100';
      case 'rare': return 'text-blue-600 bg-blue-100';
      case 'epic': return 'text-purple-600 bg-purple-100';
      case 'legendary': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const filteredAchievements = selectedCategory === 'all' 
    ? achievements 
    : achievements?.filter(a => a?.category === selectedCategory);

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-elegant border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Achievement Center</h2>
          <p className="text-sm text-gray-600 mt-1">Celebrate your career development milestones</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          iconName="Share2"
          iconPosition="left"
        >
          Share Progress
        </Button>
      </div>
      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
          <div className="text-2xl font-bold text-blue-700">{stats?.totalEarned}</div>
          <div className="text-xs text-blue-600">Earned</div>
        </div>
        <div className="text-center p-3 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg">
          <div className="text-2xl font-bold text-emerald-700">{stats?.totalPoints}</div>
          <div className="text-xs text-emerald-600">Points</div>
        </div>
        <div className="text-center p-3 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
          <div className="text-2xl font-bold text-purple-700">{stats?.completionRate}%</div>
          <div className="text-xs text-purple-600">Complete</div>
        </div>
        <div className="text-center p-3 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg">
          <div className="text-2xl font-bold text-orange-700">{stats?.totalAvailable}</div>
          <div className="text-xs text-orange-600">Available</div>
        </div>
      </div>
      {/* Category Filter */}
      <div className="flex items-center space-x-2 mb-6 overflow-x-auto pb-2">
        {categories?.map((category) => (
          <button
            key={category?.id}
            onClick={() => setSelectedCategory(category?.id)}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              selectedCategory === category?.id
                ? 'bg-blue-100 text-blue-700 border border-blue-200' :'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Icon name={category?.icon} size={16} />
            <span>{category?.name}</span>
          </button>
        ))}
      </div>
      {/* Achievements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredAchievements?.map((achievement) => (
          <div 
            key={achievement?.id} 
            className={`border rounded-lg p-4 transition-all duration-200 ${
              achievement?.earned 
                ? 'border-emerald-200 bg-emerald-50 hover:shadow-md' 
                : 'border-gray-200 bg-gray-50 hover:bg-gray-100'
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className={`w-12 h-12 ${achievement?.color} rounded-lg flex items-center justify-center ${
                !achievement?.earned ? 'opacity-50' : ''
              }`}>
                <Icon name={achievement?.icon} size={24} className="text-white" />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className={`font-medium ${
                    achievement?.earned ? 'text-gray-900' : 'text-gray-600'
                  }`}>
                    {achievement?.title}
                  </h3>
                  {achievement?.earned && (
                    <Icon name="CheckCircle" size={16} className="text-emerald-500" />
                  )}
                </div>
                
                <p className={`text-sm mb-2 ${
                  achievement?.earned ? 'text-gray-700' : 'text-gray-500'
                }`}>
                  {achievement?.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRarityColor(achievement?.rarity)}`}>
                      {achievement?.rarity}
                    </span>
                    <span className="text-xs text-gray-500">
                      {achievement?.points} pts
                    </span>
                  </div>
                  
                  {achievement?.earned ? (
                    <span className="text-xs text-emerald-600">
                      Earned {formatDate(achievement?.earnedDate)}
                    </span>
                  ) : (
                    <span className="text-xs text-gray-500">
                      {achievement?.progress}% complete
                    </span>
                  )}
                </div>
                
                {!achievement?.earned && achievement?.progress !== undefined && (
                  <div className="mt-2">
                    <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                      <span>Progress</span>
                      <span>{achievement?.current}/{achievement?.target}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div 
                        className="bg-blue-500 h-1.5 rounded-full transition-all duration-300"
                        style={{ width: `${achievement?.progress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Recent Achievement Highlight */}
      {achievements?.filter(a => a?.earned)?.length > 0 && (
        <div className="mt-6 p-4 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-lg border border-emerald-100">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
              <Icon name="Trophy" size={20} className="text-white" />
            </div>
            <div>
              <h4 className="font-medium text-emerald-900">Latest Achievement</h4>
              <p className="text-sm text-emerald-700 mt-1">
                You earned "Learning Streak" on {formatDate("2025-08-15")}! Keep up the great work.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AchievementCenter;