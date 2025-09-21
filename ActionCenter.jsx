import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ActionCenter = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('today');

  const todayActions = [
    {
      id: 1,
      title: "Complete Personality Assessment Section",
      description: "Finish the remaining 3 questions in your career assessment",
      category: "assessment",
      priority: "high",
      estimatedTime: "15 min",
      icon: "ClipboardList",
      color: "bg-red-500",
      completed: false
    },
    {
      id: 2,
      title: "Watch Data Science Career Video",
      description: "Learn about machine learning engineer roles and responsibilities",
      category: "learning",
      priority: "medium",
      estimatedTime: "20 min",
      icon: "Play",
      color: "bg-blue-500",
      completed: true
    },
    {
      id: 3,
      title: "Connect with Industry Professional",
      description: "Send connection request to Sarah Johnson, ML Engineer at Google",
      category: "networking",
      priority: "medium",
      estimatedTime: "5 min",
      icon: "Users",
      color: "bg-purple-500",
      completed: false
    },
    {
      id: 4,
      title: "Practice Python Coding",
      description: "Complete 2 coding challenges on data structures",
      category: "skills",
      priority: "high",
      estimatedTime: "45 min",
      icon: "Code",
      color: "bg-emerald-500",
      completed: false
    }
  ];

  const weeklyActions = [
    {
      id: 5,
      title: "Complete Course Module 4",
      description: "Finish machine learning fundamentals module",
      category: "learning",
      priority: "high",
      estimatedTime: "3 hours",
      deadline: "2025-08-20",
      icon: "BookOpen",
      color: "bg-blue-500"
    },
    {
      id: 6,
      title: "Update LinkedIn Profile",
      description: "Add new skills and recent learning achievements",
      category: "portfolio",
      priority: "medium",
      estimatedTime: "30 min",
      deadline: "2025-08-18",
      icon: "User",
      color: "bg-indigo-500"
    },
    {
      id: 7,
      title: "Schedule Informational Interview",
      description: "Reach out to mentor for career guidance session",
      category: "networking",
      priority: "medium",
      estimatedTime: "1 hour",
      deadline: "2025-08-22",
      icon: "Calendar",
      color: "bg-orange-500"
    }
  ];

  const monthlyActions = [
    {
      id: 8,
      title: "Complete Data Science Certification",
      description: "Finish all modules and pass final assessment",
      category: "learning",
      priority: "high",
      estimatedTime: "20 hours",
      deadline: "2025-09-15",
      icon: "Award",
      color: "bg-emerald-500"
    },
    {
      id: 9,
      title: "Build Portfolio Project",
      description: "Create end-to-end machine learning project",
      category: "portfolio",
      priority: "high",
      estimatedTime: "15 hours",
      deadline: "2025-09-30",
      icon: "Briefcase",
      color: "bg-purple-500"
    }
  ];

  const getActionsForTimeframe = () => {
    switch (selectedTimeframe) {
      case 'today': return todayActions;
      case 'week': return weeklyActions;
      case 'month': return monthlyActions;
      default: return todayActions;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-700 bg-red-100 border-red-200';
      case 'medium': return 'text-yellow-700 bg-yellow-100 border-yellow-200';
      case 'low': return 'text-green-700 bg-green-100 border-green-200';
      default: return 'text-gray-700 bg-gray-100 border-gray-200';
    }
  };

  const quickActions = [
    {
      id: 'quick-1',
      title: "Take Skills Quiz",
      description: "5-minute assessment",
      icon: "Zap",
      color: "bg-yellow-500"
    },
    {
      id: 'quick-2',
      title: "Browse Jobs",
      description: "Explore opportunities",
      icon: "Search",
      color: "bg-blue-500"
    },
    {
      id: 'quick-3',
      title: "Read Article",
      description: "Industry insights",
      icon: "BookOpen",
      color: "bg-emerald-500"
    },
    {
      id: 'quick-4',
      title: "Update Goals",
      description: "Review progress",
      icon: "Target",
      color: "bg-purple-500"
    }
  ];

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const currentActions = getActionsForTimeframe();
  const completedCount = currentActions?.filter(action => action?.completed)?.length;
  const totalCount = currentActions?.length;
  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="bg-white rounded-xl shadow-elegant border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Action Center</h2>
          <p className="text-sm text-gray-600 mt-1">Your personalized daily activities</p>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Target" size={20} className="text-blue-500" />
          <span className="text-sm font-medium text-blue-600">{completionRate}% Complete</span>
        </div>
      </div>
      {/* Timeframe Selector */}
      <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1 mb-6">
        {['today', 'week', 'month']?.map((timeframe) => (
          <button
            key={timeframe}
            onClick={() => setSelectedTimeframe(timeframe)}
            className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              selectedTimeframe === timeframe
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {timeframe?.charAt(0)?.toUpperCase() + timeframe?.slice(1)}
          </button>
        ))}
      </div>
      {/* Progress Overview */}
      {selectedTimeframe === 'today' && (
        <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-medium text-blue-900">Today's Progress</h3>
            <span className="text-sm text-blue-700">{completedCount}/{totalCount} completed</span>
          </div>
          <div className="w-full bg-blue-200 rounded-full h-2">
            <div 
              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>
      )}
      {/* Action Items */}
      <div className="space-y-3 mb-6">
        {currentActions?.map((action) => (
          <div 
            key={action?.id} 
            className={`border rounded-lg p-4 transition-all duration-200 ${
              action?.completed 
                ? 'border-emerald-200 bg-emerald-50' :'border-gray-200 hover:shadow-md hover:border-gray-300'
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className={`w-10 h-10 ${action?.color} rounded-lg flex items-center justify-center ${
                action?.completed ? 'opacity-60' : ''
              }`}>
                <Icon name={action?.icon} size={20} className="text-white" />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className={`font-medium ${
                    action?.completed ? 'text-gray-600 line-through' : 'text-gray-900'
                  }`}>
                    {action?.title}
                  </h3>
                  {action?.completed && (
                    <Icon name="CheckCircle" size={16} className="text-emerald-500" />
                  )}
                </div>
                
                <p className={`text-sm mb-2 ${
                  action?.completed ? 'text-gray-500' : 'text-gray-600'
                }`}>
                  {action?.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(action?.priority)}`}>
                      {action?.priority}
                    </span>
                    <span className="text-xs text-gray-500 flex items-center space-x-1">
                      <Icon name="Clock" size={12} />
                      <span>{action?.estimatedTime}</span>
                    </span>
                    {action?.deadline && (
                      <span className="text-xs text-gray-500 flex items-center space-x-1">
                        <Icon name="Calendar" size={12} />
                        <span>Due {formatDate(action?.deadline)}</span>
                      </span>
                    )}
                  </div>
                  
                  {!action?.completed && (
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Play"
                      iconPosition="left"
                    >
                      Start
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Quick Actions */}
      <div>
        <h3 className="font-medium text-gray-900 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {quickActions?.map((action) => (
            <button
              key={action?.id}
              className="flex flex-col items-center space-y-2 p-3 border border-gray-200 rounded-lg hover:shadow-md hover:border-gray-300 transition-all duration-200"
            >
              <div className={`w-10 h-10 ${action?.color} rounded-lg flex items-center justify-center`}>
                <Icon name={action?.icon} size={20} className="text-white" />
              </div>
              <div className="text-center">
                <div className="text-sm font-medium text-gray-900">{action?.title}</div>
                <div className="text-xs text-gray-600">{action?.description}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
      {/* AI Recommendation */}
      <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-100">
        <div className="flex items-center space-x-3">
          <Icon name="Sparkles" size={20} className="text-purple-600" />
          <div>
            <h4 className="font-medium text-purple-900">AI Recommendation</h4>
            <p className="text-sm text-purple-700 mt-1">
              Based on your progress, focus on completing your assessment today. This will unlock personalized career pathways and improve your recommendations by 40%.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActionCenter;