import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import CareerCompatibilityRadar from './components/CareerCompatibilityRadar';

import SkillsAssessmentTree from './components/SkillsAssessmentTree';
import PersonalityInsights from './components/PersonalityInsights';
import AchievementTracker from './components/AchievementTracker';
import CareerComparisonTool from './components/CareerComparisonTool';

const AIAnalysisDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showInsightModal, setShowInsightModal] = useState(false);

  const dashboardTabs = [
    { key: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { key: 'compatibility', label: 'Compatibility', icon: 'Target' },
    { key: 'skills', label: 'Skills Analysis', icon: 'BookOpen' },
    { key: 'personality', label: 'Personality', icon: 'User' },
    { key: 'achievements', label: 'Progress', icon: 'Trophy' },
    { key: 'comparison', label: 'Compare', icon: 'GitCompare' }
  ];

  const quickStats = [
    {
      label: 'Career Matches Found',
      value: '12',
      change: '+3 this week',
      icon: 'Target',
      color: '#1E3A8A'
    },
    {
      label: 'Skills Assessed',
      value: '24',
      change: '+6 completed',
      icon: 'BookOpen',
      color: '#059669'
    },
    {
      label: 'Compatibility Score',
      value: '92%',
      change: '+5% improved',
      icon: 'TrendingUp',
      color: '#D97706'
    },
    {
      label: 'Insights Unlocked',
      value: '8',
      change: '2 new today',
      icon: 'Lightbulb',
      color: '#7C3AED'
    }
  ];

  const recentInsights = [
    {
      id: 1,
      title: 'Strong Technical Leadership Potential',
      description: 'Your analytical skills and communication abilities suggest excellent potential for technical leadership roles.',
      type: 'strength',
      timestamp: '2 hours ago',
      icon: 'Crown'
    },
    {
      id: 2,
      title: 'Cloud Computing Skills Gap',
      description: 'Consider developing cloud platform expertise to enhance your software engineering profile.',
      type: 'opportunity',
      timestamp: '5 hours ago',
      icon: 'Cloud'
    },
    {
      id: 3,
      title: 'High Compatibility with Data Science',
      description: 'Your mathematical background and problem-solving skills align perfectly with data science roles.',
      type: 'match',
      timestamp: '1 day ago',
      icon: 'BarChart3'
    }
  ];

  const getInsightColor = (type) => {
    switch (type) {
      case 'strength': return 'text-success';
      case 'opportunity': return 'text-warning';
      case 'match': return 'text-primary';
      default: return 'text-muted-foreground';
    }
  };

  const getInsightBg = (type) => {
    switch (type) {
      case 'strength': return 'bg-success/10';
      case 'opportunity': return 'bg-warning/10';
      case 'match': return 'bg-primary/10';
      default: return 'bg-muted/10';
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {quickStats?.map((stat, index) => (
                <div key={index} className="bg-card rounded-xl p-6 border border-border hover:shadow-elevated transition-all duration-200">
                  <div className="flex items-center justify-between mb-4">
                    <div 
                      className="w-12 h-12 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${stat?.color}15` }}
                    >
                      <Icon name={stat?.icon} size={24} color={stat?.color} />
                    </div>
                    <Icon name="TrendingUp" size={16} className="text-success" />
                  </div>
                  <div className="text-2xl font-bold text-foreground mb-1">{stat?.value}</div>
                  <div className="text-sm text-muted-foreground mb-2">{stat?.label}</div>
                  <div className="text-xs text-success">{stat?.change}</div>
                </div>
              ))}
            </div>
            {/* Recent Insights */}
            <div className="bg-card rounded-xl p-6 border border-border">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">Recent AI Insights</h3>
                  <p className="text-sm text-muted-foreground">Latest discoveries about your career profile</p>
                </div>
                <Button variant="outline" size="sm" iconName="Sparkles">
                  Generate New Insights
                </Button>
              </div>

              <div className="space-y-4">
                {recentInsights?.map((insight) => (
                  <div key={insight?.id} className="flex items-start space-x-4 p-4 rounded-lg hover:bg-surface-hover transition-colors cursor-pointer">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getInsightBg(insight?.type)}`}>
                      <Icon name={insight?.icon} size={20} className={getInsightColor(insight?.type)} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-foreground mb-1">{insight?.title}</h4>
                      <p className="text-sm text-muted-foreground mb-2">{insight?.description}</p>
                      <div className="text-xs text-muted-foreground">{insight?.timestamp}</div>
                    </div>
                    <Icon name="ChevronRight" size={16} className="text-muted-foreground" />
                  </div>
                ))}
              </div>
            </div>
            {/* Quick Actions */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-xl p-6 border border-primary/10">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name="Target" size={20} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Explore Career Matches</h4>
                    <p className="text-sm text-muted-foreground">View your top career recommendations</p>
                  </div>
                </div>
                <Button variant="default" fullWidth iconName="ArrowRight">
                  View Matches
                </Button>
              </div>

              <div className="bg-gradient-to-br from-success/5 to-teal-500/5 rounded-xl p-6 border border-success/10">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                    <Icon name="BookOpen" size={20} className="text-success" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Develop Skills</h4>
                    <p className="text-sm text-muted-foreground">Start learning recommended skills</p>
                  </div>
                </div>
                <Link to="/skills-development-center">
                  <Button variant="default" fullWidth iconName="ArrowRight">
                    Start Learning
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        );
      case 'compatibility':
        return <CareerCompatibilityRadar />;
      case 'skills':
        return <SkillsAssessmentTree />;
      case 'personality':
        return <PersonalityInsights />;
      case 'achievements':
        return <AchievementTracker />;
      case 'comparison':
        return <CareerComparisonTool />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                <Icon name="Brain" size={24} color="white" strokeWidth={2} />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">AI Analysis Dashboard</h1>
                <p className="text-muted-foreground">Personalized career insights powered by artificial intelligence</p>
              </div>
            </div>

            {/* Breadcrumb */}
            <nav className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Link to="/personal-dashboard" className="hover:text-foreground transition-colors">Dashboard</Link>
              <Icon name="ChevronRight" size={16} />
              <span className="text-foreground">AI Analysis</span>
            </nav>
          </div>

          {/* Tab Navigation */}
          <div className="mb-8">
            <div className="flex space-x-1 bg-surface rounded-lg p-1 overflow-x-auto">
              {dashboardTabs?.map((tab) => (
                <button
                  key={tab?.key}
                  onClick={() => setActiveTab(tab?.key)}
                  className={`flex items-center space-x-2 px-4 py-3 rounded-md text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                    activeTab === tab?.key
                      ? 'bg-white text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon name={tab?.icon} size={18} />
                  <span>{tab?.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="mb-8">
            {renderTabContent()}
          </div>

          {/* Bottom Navigation */}
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/career-pathways-explorer">
              <Button variant="outline" iconName="Route" iconPosition="left">
                Explore Career Paths
              </Button>
            </Link>
            <Link to="/career-assessment">
              <Button variant="outline" iconName="ClipboardList" iconPosition="left">
                Retake Assessment
              </Button>
            </Link>
            <Link to="/personal-dashboard">
              <Button variant="outline" iconName="LayoutDashboard" iconPosition="left">
                View Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </div>
      {/* AI Insight Modal */}
      {showInsightModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-xl p-6 max-w-md w-full border border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">New AI Insight</h3>
              <button
                onClick={() => setShowInsightModal(false)}
                className="w-8 h-8 rounded-lg hover:bg-surface-hover flex items-center justify-center transition-colors"
              >
                <Icon name="X" size={20} className="text-muted-foreground" />
              </button>
            </div>
            <div className="text-center py-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Sparkles" size={32} className="text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">
                Your AI analysis is generating new insights based on your recent activity. Check back soon for personalized recommendations!
              </p>
            </div>
            <Button variant="default" fullWidth onClick={() => setShowInsightModal(false)}>
              Got it
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAnalysisDashboard;