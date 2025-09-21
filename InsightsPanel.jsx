import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const InsightsPanel = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('week');

  const weeklyProgressData = [
    { day: 'Mon', activities: 5, learning: 2, networking: 1, assessment: 2 },
    { day: 'Tue', activities: 7, learning: 3, networking: 2, assessment: 2 },
    { day: 'Wed', activities: 4, learning: 2, networking: 0, assessment: 2 },
    { day: 'Thu', activities: 8, learning: 4, networking: 2, assessment: 2 },
    { day: 'Fri', activities: 6, learning: 3, networking: 1, assessment: 2 },
    { day: 'Sat', activities: 3, learning: 2, networking: 0, assessment: 1 },
    { day: 'Sun', activities: 2, learning: 1, networking: 0, assessment: 1 }
  ];

  const monthlyTrendData = [
    { week: 'Week 1', progress: 65, goals: 3, completed: 2 },
    { week: 'Week 2', progress: 72, goals: 4, completed: 3 },
    { week: 'Week 3', progress: 78, goals: 5, completed: 4 },
    { week: 'Week 4', progress: 85, goals: 4, completed: 3 }
  ];

  const skillDistributionData = [
    { name: 'Technical Skills', value: 40, color: '#3B82F6' },
    { name: 'Soft Skills', value: 25, color: '#10B981' },
    { name: 'Industry Knowledge', value: 20, color: '#F59E0B' },
    { name: 'Networking', value: 15, color: '#8B5CF6' }
  ];

  const insights = [
    {
      id: 1,
      type: 'trend',
      title: "Learning Consistency Improved",
      description: "Your daily learning streak has increased by 40% this week compared to last week.",
      impact: "positive",
      icon: "TrendingUp",
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      recommendation: "Continue this momentum by setting a daily 30-minute learning goal."
    },
    {
      id: 2,
      type: 'opportunity',
      title: "Networking Gap Identified",
      description: "You\'ve completed 75% of technical goals but only 30% of networking objectives.",
      impact: "attention",
      icon: "Users",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      recommendation: "Schedule 2 networking activities this week to balance your development."
    },
    {
      id: 3,
      type: 'achievement',
      title: "Assessment Completion Rate",
      description: "You\'re in the top 20% of users for assessment completion speed.",
      impact: "positive",
      icon: "Award",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      recommendation: "Consider helping other users by sharing your assessment strategies."
    },
    {
      id: 4,
      type: 'pattern',
      title: "Peak Performance Hours",
      description: "Your highest productivity occurs between 9-11 AM based on activity completion.",
      impact: "insight",
      icon: "Clock",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      recommendation: "Schedule your most challenging tasks during these peak hours."
    }
  ];

  const weeklyStats = {
    totalActivities: 35,
    completionRate: 89,
    streakDays: 5,
    improvementAreas: ['Networking', 'Portfolio Building'],
    strongAreas: ['Learning', 'Skill Assessment']
  };

  const getImpactIcon = (impact) => {
    switch (impact) {
      case 'positive': return 'TrendingUp';
      case 'attention': return 'AlertTriangle';
      case 'insight': return 'Lightbulb';
      default: return 'Info';
    }
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900">{label}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {entry?.name}: {entry?.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-xl shadow-elegant border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Weekly Insights</h2>
          <p className="text-sm text-gray-600 mt-1">Analyze your progress patterns and trends</p>
        </div>
        <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
          {['week', 'month']?.map((period) => (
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
      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
          <div className="text-2xl font-bold text-blue-700">{weeklyStats?.totalActivities}</div>
          <div className="text-xs text-blue-600">Total Activities</div>
        </div>
        <div className="text-center p-3 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg">
          <div className="text-2xl font-bold text-emerald-700">{weeklyStats?.completionRate}%</div>
          <div className="text-xs text-emerald-600">Completion Rate</div>
        </div>
        <div className="text-center p-3 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg">
          <div className="text-2xl font-bold text-orange-700">{weeklyStats?.streakDays}</div>
          <div className="text-xs text-orange-600">Streak Days</div>
        </div>
        <div className="text-center p-3 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
          <div className="text-2xl font-bold text-purple-700">A+</div>
          <div className="text-xs text-purple-600">Performance Grade</div>
        </div>
      </div>
      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Activity Chart */}
        <div className="border border-gray-200 rounded-lg p-4">
          <h3 className="font-medium text-gray-900 mb-3">Daily Activity Breakdown</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyProgressData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="learning" stackId="a" fill="#3B82F6" />
                <Bar dataKey="networking" stackId="a" fill="#8B5CF6" />
                <Bar dataKey="assessment" stackId="a" fill="#10B981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Skill Distribution */}
        <div className="border border-gray-200 rounded-lg p-4">
          <h3 className="font-medium text-gray-900 mb-3">Focus Area Distribution</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={skillDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {skillDistributionData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {skillDistributionData?.map((item, index) => (
              <div key={index} className="flex items-center space-x-1">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item?.color }}
                />
                <span className="text-xs text-gray-600">{item?.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Insights List */}
      <div className="space-y-4">
        <h3 className="font-medium text-gray-900">Key Insights & Recommendations</h3>
        {insights?.map((insight) => (
          <div key={insight?.id} className={`${insight?.bgColor} border border-gray-200 rounded-lg p-4`}>
            <div className="flex items-start space-x-3">
              <div className={`w-10 h-10 ${insight?.bgColor} rounded-lg flex items-center justify-center border`}>
                <Icon name={insight?.icon} size={20} className={insight?.color} />
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-medium text-gray-900">{insight?.title}</h4>
                  <Icon name={getImpactIcon(insight?.impact)} size={16} className={insight?.color} />
                </div>
                <p className="text-sm text-gray-700 mb-2">{insight?.description}</p>
                <div className="bg-white bg-opacity-60 rounded-lg p-2">
                  <div className="flex items-center space-x-2">
                    <Icon name="Lightbulb" size={14} className="text-gray-600" />
                    <span className="text-xs font-medium text-gray-700">Recommendation:</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">{insight?.recommendation}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Performance Summary */}
      <div className="mt-6 p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg border border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-medium text-gray-900">Performance Summary</h4>
          <Icon name="BarChart3" size={20} className="text-blue-600" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h5 className="text-sm font-medium text-gray-700 mb-2">Strong Areas</h5>
            <div className="space-y-1">
              {weeklyStats?.strongAreas?.map((area, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Icon name="CheckCircle" size={14} className="text-emerald-500" />
                  <span className="text-sm text-gray-600">{area}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h5 className="text-sm font-medium text-gray-700 mb-2">Improvement Areas</h5>
            <div className="space-y-1">
              {weeklyStats?.improvementAreas?.map((area, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Icon name="AlertCircle" size={14} className="text-orange-500" />
                  <span className="text-sm text-gray-600">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsightsPanel;