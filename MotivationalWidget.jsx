import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MotivationalWidget = () => {
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [showSuccessStory, setShowSuccessStory] = useState(false);

  const inspirationalQuotes = [
    {
      id: 1,
      text: "The future belongs to those who believe in the beauty of their dreams.",
      author: "Eleanor Roosevelt",
      category: "dreams"
    },
    {
      id: 2,
      text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
      author: "Winston Churchill",
      category: "perseverance"
    },
    {
      id: 3,
      text: "The only way to do great work is to love what you do.",
      author: "Steve Jobs",
      category: "passion"
    },
    {
      id: 4,
      text: "Your career is a marathon, not a sprint. Pace yourself and enjoy the journey.",
      author: "Career Navigator AI",
      category: "journey"
    },
    {
      id: 5,
      text: "Every expert was once a beginner. Every pro was once an amateur.",
      author: "Robin Sharma",
      category: "growth"
    }
  ];

  const peerSuccessHighlights = [
    {
      id: 1,
      name: "Alex Chen",
      achievement: "Landed Dream Job at Google",
      description: "Completed data science certification and built 3 portfolio projects",
      timeframe: "6 months",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      previousRole: "Marketing Analyst",
      newRole: "Data Scientist",
      keyActions: ["Completed Python certification", "Built ML portfolio", "Networked with 15 professionals"]
    },
    {
      id: 2,
      name: "Sarah Johnson",
      achievement: "Career Pivot to UX Design",
      description: "Transitioned from finance to UX design through strategic skill building",
      timeframe: "8 months",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      previousRole: "Financial Analyst",
      newRole: "UX Designer",
      keyActions: ["Completed UX bootcamp", "Created 5 case studies", "Joined design communities"]
    },
    {
      id: 3,
      name: "Michael Rodriguez",
      achievement: "Promoted to Team Lead",
      description: "Advanced leadership skills led to promotion within current company",
      timeframe: "4 months",
      avatar: "https://randomuser.me/api/portraits/men/56.jpg",
      previousRole: "Software Developer",
      newRole: "Engineering Team Lead",
      keyActions: ["Completed leadership course", "Mentored 3 junior developers", "Led 2 major projects"]
    }
  ];

  const progressComparisons = [
    {
      metric: "Assessment Completion",
      userValue: 85,
      averageValue: 65,
      status: "above-average"
    },
    {
      metric: "Learning Streak",
      userValue: 12,
      averageValue: 8,
      status: "above-average"
    },
    {
      metric: "Networking Activities",
      userValue: 3,
      averageValue: 7,
      status: "below-average"
    },
    {
      metric: "Skill Development",
      userValue: 62,
      averageValue: 58,
      status: "above-average"
    }
  ];

  const motivationalMilestones = [
    {
      id: 1,
      title: "First Week Complete!",
      description: "You\'ve successfully completed your first week of career development",
      icon: "Calendar",
      color: "bg-blue-500",
      achieved: true,
      date: "2025-08-09"
    },
    {
      id: 2,
      title: "Assessment Master",
      description: "Completed comprehensive career assessment with 85% thoroughness",
      icon: "Award",
      color: "bg-emerald-500",
      achieved: true,
      date: "2025-08-10"
    },
    {
      id: 3,
      title: "Learning Streak",
      description: "Maintained consistent daily learning for 12 consecutive days",
      icon: "Flame",
      color: "bg-orange-500",
      achieved: true,
      date: "2025-08-16"
    },
    {
      id: 4,
      title: "Goal Setter",
      description: "Set and structured 3 SMART career goals with AI assistance",
      icon: "Target",
      color: "bg-purple-500",
      achieved: false,
      progress: 67
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuoteIndex((prev) => (prev + 1) % inspirationalQuotes?.length);
    }, 10000); // Change quote every 10 seconds

    return () => clearInterval(interval);
  }, [inspirationalQuotes?.length]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'above-average': return 'text-emerald-600 bg-emerald-100';
      case 'below-average': return 'text-orange-600 bg-orange-100';
      case 'average': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'above-average': return 'TrendingUp';
      case 'below-average': return 'TrendingDown';
      case 'average': return 'Minus';
      default: return 'Minus';
    }
  };

  const currentQuote = inspirationalQuotes?.[currentQuoteIndex];
  const currentSuccessStory = peerSuccessHighlights?.[0];

  return (
    <div className="bg-white rounded-xl shadow-elegant border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Motivation Center</h2>
          <p className="text-sm text-gray-600 mt-1">Stay inspired on your career journey</p>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="Heart" size={20} className="text-red-500" />
          <span className="text-sm font-medium text-red-600">Keep Going!</span>
        </div>
      </div>
      {/* Daily Inspiration */}
      <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-100">
        <div className="flex items-center space-x-2 mb-3">
          <Icon name="Quote" size={20} className="text-blue-600" />
          <h3 className="font-medium text-blue-900">Daily Inspiration</h3>
        </div>
        <blockquote className="text-gray-700 italic mb-2">
          "{currentQuote?.text}"
        </blockquote>
        <cite className="text-sm text-gray-600">— {currentQuote?.author}</cite>
        <div className="flex items-center justify-between mt-3">
          <div className="flex space-x-1">
            {inspirationalQuotes?.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === currentQuoteIndex ? 'bg-blue-500' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
          <Button
            variant="ghost"
            size="sm"
            iconName="RefreshCw"
            onClick={() => setCurrentQuoteIndex((prev) => (prev + 1) % inspirationalQuotes?.length)}
          />
        </div>
      </div>
      {/* Progress Comparison */}
      <div className="mb-6">
        <h3 className="font-medium text-gray-900 mb-3">Your Progress vs Community</h3>
        <div className="space-y-3">
          {progressComparisons?.map((comparison, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Icon name={getStatusIcon(comparison?.status)} size={16} className={
                  comparison?.status === 'above-average' ? 'text-emerald-500' : 
                  comparison?.status === 'below-average' ? 'text-orange-500' : 'text-blue-500'
                } />
                <span className="text-sm font-medium text-gray-900">{comparison?.metric}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">You: {comparison?.userValue}</span>
                <span className="text-xs text-gray-500">|</span>
                <span className="text-sm text-gray-500">Avg: {comparison?.averageValue}</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(comparison?.status)}`}>
                  {comparison?.status === 'above-average' ? '+' : comparison?.status === 'below-average' ? '-' : '='}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Recent Achievements */}
      <div className="mb-6">
        <h3 className="font-medium text-gray-900 mb-3">Recent Achievements</h3>
        <div className="space-y-2">
          {motivationalMilestones?.slice(0, 3)?.map((milestone) => (
            <div key={milestone?.id} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg transition-colors">
              <div className={`w-8 h-8 ${milestone?.color} rounded-lg flex items-center justify-center`}>
                <Icon name={milestone?.icon} size={16} className="text-white" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-medium text-gray-900">{milestone?.title}</h4>
                <p className="text-xs text-gray-600">{milestone?.description}</p>
              </div>
              {milestone?.achieved && (
                <Icon name="CheckCircle" size={16} className="text-emerald-500" />
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Peer Success Story */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-medium text-gray-900">Success Story</h3>
          <Button
            variant="ghost"
            size="sm"
            iconName="ExternalLink"
            onClick={() => setShowSuccessStory(true)}
          />
        </div>
        <div className="p-4 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-lg border border-emerald-100">
          <div className="flex items-start space-x-3">
            <img
              src={currentSuccessStory?.avatar}
              alt={currentSuccessStory?.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className="flex-1">
              <h4 className="font-medium text-gray-900">{currentSuccessStory?.name}</h4>
              <p className="text-sm text-emerald-700 font-medium">{currentSuccessStory?.achievement}</p>
              <p className="text-sm text-gray-600 mt-1">{currentSuccessStory?.description}</p>
              <div className="flex items-center space-x-4 mt-2">
                <span className="text-xs text-gray-500">
                  {currentSuccessStory?.previousRole} → {currentSuccessStory?.newRole}
                </span>
                <span className="text-xs text-emerald-600 font-medium">
                  {currentSuccessStory?.timeframe}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Encouragement Message */}
      <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-100">
        <div className="flex items-center space-x-3">
          <Icon name="Sparkles" size={20} className="text-purple-600" />
          <div>
            <h4 className="font-medium text-purple-900">You're Making Great Progress!</h4>
            <p className="text-sm text-purple-700 mt-1">
              You've completed 85% of your assessment and maintained a 12-day learning streak. 
              You're on track to achieve your career goals faster than 78% of users!
            </p>
          </div>
        </div>
      </div>
      {/* Success Story Modal */}
      {showSuccessStory && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4 max-h-96 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Success Story Details</h3>
              <Button
                variant="ghost"
                size="sm"
                iconName="X"
                onClick={() => setShowSuccessStory(false)}
              />
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <img
                  src={currentSuccessStory?.avatar}
                  alt={currentSuccessStory?.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-medium text-gray-900">{currentSuccessStory?.name}</h4>
                  <p className="text-sm text-emerald-600 font-medium">{currentSuccessStory?.achievement}</p>
                  <p className="text-xs text-gray-500">{currentSuccessStory?.timeframe} journey</p>
                </div>
              </div>
              <div>
                <h5 className="font-medium text-gray-900 mb-2">Key Actions Taken:</h5>
                <ul className="space-y-1">
                  {currentSuccessStory?.keyActions?.map((action, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <Icon name="CheckCircle" size={14} className="text-emerald-500" />
                      <span className="text-sm text-gray-600">{action}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-sm text-gray-600">{currentSuccessStory?.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MotivationalWidget;