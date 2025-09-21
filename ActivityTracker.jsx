import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ActivityTracker = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  const streakData = {
    current: 12,
    longest: 28,
    thisWeek: 5,
    thisMonth: 18
  };

  const activityData = {
    daily: [
      { date: '2025-08-10', activities: 3, completed: true },
      { date: '2025-08-11', activities: 5, completed: true },
      { date: '2025-08-12', activities: 2, completed: true },
      { date: '2025-08-13', activities: 4, completed: true },
      { date: '2025-08-14', activities: 6, completed: true },
      { date: '2025-08-15', activities: 3, completed: true },
      { date: '2025-08-16', activities: 2, completed: false }
    ],
    weekly: [
      { week: 'Week 1', activities: 25, target: 30, percentage: 83 },
      { week: 'Week 2', activities: 32, target: 30, percentage: 107 },
      { week: 'Week 3', activities: 28, target: 30, percentage: 93 },
      { week: 'Current', activities: 23, target: 30, percentage: 77 }
    ],
    monthly: [
      { month: 'June', activities: 95, target: 120, percentage: 79 },
      { month: 'July', activities: 118, target: 120, percentage: 98 },
      { month: 'August', activities: 67, target: 120, percentage: 56 }
    ]
  };

  const recentActivities = [
    {
      id: 1,
      type: "assessment",
      title: "Completed Personality Quiz Section",
      description: "Finished 5 questions on work preferences",
      timestamp: "2 hours ago",
      icon: "CheckCircle",
      color: "text-emerald-600"
    },
    {
      id: 2,
      type: "learning",
      title: "Watched Career Video",
      description: "Data Science Career Path Overview",
      timestamp: "5 hours ago",
      icon: "Play",
      color: "text-blue-600"
    },
    {
      id: 3,
      type: "goal",
      title: "Set New Milestone",
      description: "Complete Python certification by month-end",
      timestamp: "1 day ago",
      icon: "Target",
      color: "text-purple-600"
    },
    {
      id: 4,
      type: "networking",
      title: "Connected with Mentor",
      description: "Scheduled meeting with Sarah Johnson",
      timestamp: "2 days ago",
      icon: "Users",
      color: "text-orange-600"
    }
  ];

  const getDayName = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-US', { weekday: 'short' });
  };

  return (
    <div className="bg-white rounded-xl shadow-elegant border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Activity Tracker</h2>
          <p className="text-sm text-gray-600 mt-1">Monitor your daily progress and streaks</p>
        </div>
        <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
          {['day', 'week', 'month']?.map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                selectedPeriod === period
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {period?.charAt(0)?.toUpperCase() + period?.slice(1)}
            </button>
          ))}
        </div>
      </div>
      {/* Streak Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center p-3 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg">
          <div className="flex items-center justify-center mb-2">
            <Icon name="Flame" size={20} className="text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-emerald-700">{streakData?.current}</div>
          <div className="text-xs text-emerald-600">Current Streak</div>
        </div>
        <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
          <div className="flex items-center justify-center mb-2">
            <Icon name="Trophy" size={20} className="text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-blue-700">{streakData?.longest}</div>
          <div className="text-xs text-blue-600">Longest Streak</div>
        </div>
        <div className="text-center p-3 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
          <div className="flex items-center justify-center mb-2">
            <Icon name="Calendar" size={20} className="text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-purple-700">{streakData?.thisWeek}</div>
          <div className="text-xs text-purple-600">This Week</div>
        </div>
        <div className="text-center p-3 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg">
          <div className="flex items-center justify-center mb-2">
            <Icon name="BarChart3" size={20} className="text-orange-600" />
          </div>
          <div className="text-2xl font-bold text-orange-700">{streakData?.thisMonth}</div>
          <div className="text-xs text-orange-600">This Month</div>
        </div>
      </div>
      {/* Activity Visualization */}
      {selectedPeriod === 'day' && (
        <div className="mb-6">
          <h3 className="font-medium text-gray-900 mb-3">Daily Activity</h3>
          <div className="flex items-center justify-between space-x-2">
            {activityData?.daily?.map((day, index) => (
              <div key={index} className="flex flex-col items-center space-y-2">
                <div className="text-xs text-gray-600">{getDayName(day?.date)}</div>
                <div 
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-medium ${
                    day?.completed 
                      ? 'bg-emerald-500 text-white' :'bg-gray-200 text-gray-600'
                  }`}
                >
                  {day?.activities}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {selectedPeriod === 'week' && (
        <div className="mb-6">
          <h3 className="font-medium text-gray-900 mb-3">Weekly Progress</h3>
          <div className="space-y-3">
            {activityData?.weekly?.map((week, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-sm font-medium text-gray-900 w-16">{week?.week}</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2 w-32">
                    <div 
                      className={`h-2 rounded-full ${
                        week?.percentage >= 100 ? 'bg-emerald-500' : 'bg-blue-500'
                      }`}
                      style={{ width: `${Math.min(week?.percentage, 100)}%` }}
                    />
                  </div>
                </div>
                <span className="text-sm text-gray-600">{week?.activities}/{week?.target}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Recent Activities */}
      <div>
        <h3 className="font-medium text-gray-900 mb-3">Recent Activities</h3>
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {recentActivities?.map((activity) => (
            <div key={activity?.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
              <Icon name={activity?.icon} size={16} className={activity?.color} />
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-gray-900">{activity?.title}</h4>
                <p className="text-xs text-gray-600 mt-1">{activity?.description}</p>
                <span className="text-xs text-gray-500">{activity?.timestamp}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ActivityTracker;