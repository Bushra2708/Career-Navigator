import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const GoalManager = () => {
  const [activeTab, setActiveTab] = useState('current');
  const [showAddGoal, setShowAddGoal] = useState(false);

  const currentGoals = [
    {
      id: 1,
      title: "Complete Data Science Certification",
      description: "Finish Python for Data Science course and obtain certification",
      category: "skill-development",
      priority: "high",
      progress: 75,
      deadline: "2025-09-15",
      milestones: [
        { id: 1, title: "Complete Module 1-3", completed: true },
        { id: 2, title: "Finish Practice Projects", completed: true },
        { id: 3, title: "Take Final Assessment", completed: false },
        { id: 4, title: "Submit Capstone Project", completed: false }
      ],
      aiSuggestions: [
        "Schedule 2 hours daily for course completion",
        "Join study group for peer support",
        "Practice with real datasets"
      ]
    },
    {
      id: 2,
      title: "Network with Industry Professionals",
      description: "Connect with 10 data science professionals on LinkedIn",
      category: "networking",
      priority: "medium",
      progress: 40,
      deadline: "2025-08-30",
      milestones: [
        { id: 1, title: "Update LinkedIn Profile", completed: true },
        { id: 2, title: "Connect with 4 professionals", completed: true },
        { id: 3, title: "Engage with 6 more professionals", completed: false },
        { id: 4, title: "Schedule informational interviews", completed: false }
      ],
      aiSuggestions: [
        "Comment on industry posts to increase visibility",
        "Attend virtual networking events",
        "Share relevant articles to build thought leadership"
      ]
    },
    {
      id: 3,
      title: "Build Portfolio Website",
      description: "Create a professional portfolio showcasing data science projects",
      category: "portfolio",
      priority: "high",
      progress: 20,
      deadline: "2025-09-30",
      milestones: [
        { id: 1, title: "Choose website platform", completed: true },
        { id: 2, title: "Design layout and structure", completed: false },
        { id: 3, title: "Add project case studies", completed: false },
        { id: 4, title: "Optimize for SEO", completed: false }
      ],
      aiSuggestions: [
        "Use GitHub Pages for free hosting",
        "Include interactive visualizations",
        "Add detailed project explanations"
      ]
    }
  ];

  const completedGoals = [
    {
      id: 4,
      title: "Complete Career Assessment",
      description: "Finish comprehensive personality and skills evaluation",
      category: "assessment",
      completedDate: "2025-08-10",
      impact: "Discovered strong analytical and problem-solving abilities"
    },
    {
      id: 5,
      title: "Research Data Science Career Path",
      description: "Explore different roles and requirements in data science",
      category: "research",
      completedDate: "2025-08-05",
      impact: "Identified Machine Learning Engineer as target role"
    }
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'skill-development': return 'GraduationCap';
      case 'networking': return 'Users';
      case 'portfolio': return 'Briefcase';
      case 'assessment': return 'ClipboardList';
      case 'research': return 'Search';
      default: return 'Target';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const getDaysUntilDeadline = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="bg-white rounded-xl shadow-elegant border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Goal Manager</h2>
          <p className="text-sm text-gray-600 mt-1">Set and track your career objectives</p>
        </div>
        <Button
          variant="default"
          size="sm"
          iconName="Plus"
          iconPosition="left"
          onClick={() => setShowAddGoal(true)}
        >
          Add Goal
        </Button>
      </div>
      {/* Tab Navigation */}
      <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1 mb-6">
        <button
          onClick={() => setActiveTab('current')}
          className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'current' ?'bg-white text-blue-600 shadow-sm' :'text-gray-600 hover:text-gray-900'
          }`}
        >
          Current Goals ({currentGoals?.length})
        </button>
        <button
          onClick={() => setActiveTab('completed')}
          className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'completed'
              ? 'bg-white text-blue-600 shadow-sm' :'text-gray-600 hover:text-gray-900'
          }`}
        >
          Completed ({completedGoals?.length})
        </button>
      </div>
      {/* Current Goals */}
      {activeTab === 'current' && (
        <div className="space-y-4">
          {currentGoals?.map((goal) => (
            <div key={goal?.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Icon name={getCategoryIcon(goal?.category)} size={20} className="text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{goal?.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{goal?.description}</p>
                    <div className="flex items-center space-x-3 mt-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(goal?.priority)}`}>
                        {goal?.priority} priority
                      </span>
                      <span className="text-xs text-gray-500">
                        Due: {formatDate(goal?.deadline)} ({getDaysUntilDeadline(goal?.deadline)} days)
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-gray-900">{goal?.progress}%</div>
                  <div className="text-xs text-gray-500">Complete</div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${goal?.progress}%` }}
                  />
                </div>
              </div>

              {/* Milestones */}
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-900 mb-2">Milestones</h4>
                <div className="space-y-2">
                  {goal?.milestones?.map((milestone) => (
                    <div key={milestone?.id} className="flex items-center space-x-2">
                      <Icon 
                        name={milestone?.completed ? "CheckCircle" : "Circle"} 
                        size={16} 
                        className={milestone?.completed ? "text-emerald-500" : "text-gray-400"} 
                      />
                      <span className={`text-sm ${
                        milestone?.completed ? "text-gray-900 line-through" : "text-gray-700"
                      }`}>
                        {milestone?.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Suggestions */}
              <div className="bg-blue-50 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Lightbulb" size={16} className="text-blue-600" />
                  <span className="text-sm font-medium text-blue-900">AI Suggestions</span>
                </div>
                <ul className="space-y-1">
                  {goal?.aiSuggestions?.map((suggestion, index) => (
                    <li key={index} className="text-sm text-blue-700 flex items-start space-x-2">
                      <span className="text-blue-400 mt-1">•</span>
                      <span>{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* Completed Goals */}
      {activeTab === 'completed' && (
        <div className="space-y-4">
          {completedGoals?.map((goal) => (
            <div key={goal?.id} className="border border-gray-200 rounded-lg p-4 bg-gray-50">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <Icon name={getCategoryIcon(goal?.category)} size={20} className="text-emerald-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-medium text-gray-900">{goal?.title}</h3>
                    <Icon name="CheckCircle" size={16} className="text-emerald-500" />
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{goal?.description}</p>
                  <div className="text-xs text-gray-500 mb-2">
                    Completed on {formatDate(goal?.completedDate)}
                  </div>
                  <div className="bg-emerald-50 rounded-lg p-2">
                    <div className="flex items-center space-x-2 mb-1">
                      <Icon name="TrendingUp" size={14} className="text-emerald-600" />
                      <span className="text-xs font-medium text-emerald-900">Impact</span>
                    </div>
                    <p className="text-xs text-emerald-700">{goal?.impact}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* Add Goal Modal Placeholder */}
      {showAddGoal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Add New Goal</h3>
              <Button
                variant="ghost"
                size="sm"
                iconName="X"
                onClick={() => setShowAddGoal(false)}
              />
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Goal creation form would be implemented here with fields for title, description, category, priority, and deadline.
            </p>
            <div className="flex space-x-3">
              <Button variant="outline" onClick={() => setShowAddGoal(false)}>
                Cancel
              </Button>
              <Button variant="default" onClick={() => setShowAddGoal(false)}>
                Create Goal
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GoalManager;