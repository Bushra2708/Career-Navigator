import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressOverview = () => {
  const progressData = [
    {
      id: 1,
      title: "Career Assessment",
      description: "Complete personality and skills evaluation",
      progress: 85,
      status: "in-progress",
      icon: "ClipboardList",
      color: "bg-blue-500",
      completedSteps: 17,
      totalSteps: 20
    },
    {
      id: 2,
      title: "Skill Development",
      description: "Build expertise in target areas",
      progress: 62,
      status: "in-progress",
      icon: "GraduationCap",
      color: "bg-emerald-500",
      completedSteps: 31,
      totalSteps: 50
    },
    {
      id: 3,
      title: "Pathway Exploration",
      description: "Research career opportunities",
      progress: 40,
      status: "in-progress",
      icon: "Route",
      color: "bg-purple-500",
      completedSteps: 8,
      totalSteps: 20
    },
    {
      id: 4,
      title: "Goal Achievement",
      description: "Complete career milestones",
      progress: 25,
      status: "pending",
      icon: "Target",
      color: "bg-orange-500",
      completedSteps: 3,
      totalSteps: 12
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-emerald-600 bg-emerald-50';
      case 'in-progress': return 'text-blue-600 bg-blue-50';
      case 'pending': return 'text-gray-600 bg-gray-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-elegant border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Progress Overview</h2>
          <p className="text-sm text-gray-600 mt-1">Track your career development journey</p>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="TrendingUp" size={20} className="text-emerald-500" />
          <span className="text-sm font-medium text-emerald-600">On Track</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {progressData?.map((item) => (
          <div key={item?.id} className="border border-gray-100 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 ${item?.color} rounded-lg flex items-center justify-center`}>
                  <Icon name={item?.icon} size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">{item?.title}</h3>
                  <p className="text-xs text-gray-600">{item?.description}</p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item?.status)}`}>
                {item?.status === 'in-progress' ? 'Active' : item?.status}
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">{item?.completedSteps}/{item?.totalSteps} completed</span>
                <span className="font-medium text-gray-900">{item?.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-300 ${item?.color}`}
                  style={{ width: `${item?.progress}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100">
        <div className="flex items-center space-x-3">
          <Icon name="Lightbulb" size={20} className="text-blue-600" />
          <div>
            <h4 className="font-medium text-blue-900">Next Recommended Action</h4>
            <p className="text-sm text-blue-700 mt-1">Complete your personality assessment to unlock personalized career recommendations</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressOverview;