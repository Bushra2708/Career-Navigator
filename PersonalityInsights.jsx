import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PersonalityInsights = () => {
  const [activeInsight, setActiveInsight] = useState('traits');

  const personalityData = {
    traits: {
      title: 'Core Personality Traits',
      icon: 'User',
      insights: [
        {
          trait: 'Analytical Thinking',
          score: 92,
          description: 'You excel at breaking down complex problems into manageable components and finding logical solutions.',
          workplaceApplication: 'Perfect for roles requiring data analysis, strategic planning, and systematic problem-solving.',
          color: '#1E3A8A',
          icon: 'Brain'
        },
        {
          trait: 'Collaboration',
          score: 85,
          description: 'You work exceptionally well in team environments and value collective success over individual recognition.',
          workplaceApplication: 'Ideal for cross-functional projects, team leadership, and collaborative development environments.',
          color: '#059669',
          icon: 'Users'
        },
        {
          trait: 'Adaptability',
          score: 78,
          description: 'You demonstrate good flexibility when facing changing requirements and new challenges.',
          workplaceApplication: 'Well-suited for dynamic industries, startup environments, and evolving technology landscapes.',
          color: '#D97706',
          icon: 'Shuffle'
        },
        {
          trait: 'Innovation',
          score: 71,
          description: 'You show creative thinking and openness to new ideas, though you prefer proven approaches.',
          workplaceApplication: 'Great for improvement initiatives, process optimization, and incremental innovation projects.',
          color: '#7C3AED',
          icon: 'Lightbulb'
        }
      ]
    },
    workStyle: {
      title: 'Work Style Preferences',
      icon: 'Briefcase',
      insights: [
        {
          trait: 'Structure vs Flexibility',
          score: 68,
          description: 'You prefer some structure but appreciate flexibility in how you achieve your goals.',
          workplaceApplication: 'Thrives in environments with clear objectives but autonomy in execution methods.',
          color: '#1E3A8A',
          icon: 'Calendar'
        },
        {
          trait: 'Independent vs Collaborative',
          score: 75,
          description: 'You balance independent work with collaborative efforts, leaning slightly toward teamwork.',
          workplaceApplication: 'Excellent for roles that combine individual contributions with team coordination.',
          color: '#059669',
          icon: 'UserCheck'
        },
        {
          trait: 'Detail vs Big Picture',
          score: 82,
          description: 'You maintain strong attention to detail while keeping the broader vision in mind.',
          workplaceApplication: 'Perfect for project management, quality assurance, and strategic implementation roles.',
          color: '#D97706',
          icon: 'Eye'
        },
        {
          trait: 'Risk Taking',
          score: 64,
          description: 'You take calculated risks and prefer to have contingency plans in place.',
          workplaceApplication: 'Suitable for roles requiring balanced decision-making and risk assessment.',
          color: '#DC2626',
          icon: 'Shield'
        }
      ]
    },
    communication: {
      title: 'Communication Style',
      icon: 'MessageSquare',
      insights: [
        {
          trait: 'Direct Communication',
          score: 79,
          description: 'You communicate clearly and directly, preferring straightforward conversations.',
          workplaceApplication: 'Excellent for client-facing roles, presentations, and leadership positions.',
          color: '#1E3A8A',
          icon: 'MessageCircle'
        },
        {
          trait: 'Active Listening',
          score: 88,
          description: 'You excel at understanding others\' perspectives and incorporating feedback.',
          workplaceApplication: 'Perfect for consulting, mentoring, and collaborative problem-solving roles.',
          color: '#059669',
          icon: 'Ear'
        },
        {
          trait: 'Written Communication',
          score: 91,
          description: 'Your written communication is clear, well-structured, and professional.',
          workplaceApplication: 'Ideal for documentation, technical writing, and remote collaboration.',
          color: '#7C3AED',
          icon: 'FileText'
        },
        {
          trait: 'Presentation Skills',
          score: 73,
          description: 'You present information effectively, though you may prefer smaller audiences.',
          workplaceApplication: 'Great for team meetings, training sessions, and stakeholder updates.',
          color: '#D97706',
          icon: 'Presentation'
        }
      ]
    }
  };

  const currentData = personalityData?.[activeInsight];

  const getScoreColor = (score) => {
    if (score >= 85) return 'text-success';
    if (score >= 70) return 'text-warning';
    return 'text-muted-foreground';
  };

  const getScoreBg = (score) => {
    if (score >= 85) return 'bg-success';
    if (score >= 70) return 'bg-warning';
    return 'bg-muted-foreground';
  };

  return (
    <div className="bg-card rounded-xl p-6 border border-border">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Personality Insights</h3>
          <p className="text-sm text-muted-foreground">Understanding your work personality and preferences</p>
        </div>
        <Button variant="outline" size="sm" iconName="Share">
          Share Profile
        </Button>
      </div>
      {/* Insight Categories */}
      <div className="flex space-x-1 mb-6 bg-surface rounded-lg p-1">
        {Object.entries(personalityData)?.map(([key, data]) => (
          <button
            key={key}
            onClick={() => setActiveInsight(key)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 flex-1 justify-center ${
              activeInsight === key
                ? 'bg-white text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name={data?.icon} size={16} />
            <span className="hidden sm:inline">{data?.title}</span>
          </button>
        ))}
      </div>
      {/* Insights Grid */}
      <div className="grid gap-4">
        {currentData?.insights?.map((insight, index) => (
          <div key={index} className="border border-border rounded-lg p-4 hover:shadow-elevated transition-all duration-200">
            <div className="flex items-start space-x-4">
              <div 
                className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${insight?.color}15` }}
              >
                <Icon name={insight?.icon} size={24} color={insight?.color} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-foreground">{insight?.trait}</h4>
                  <div className="flex items-center space-x-2">
                    <div className="w-16 h-2 bg-surface rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${getScoreBg(insight?.score)}`}
                        style={{ width: `${insight?.score}%` }}
                      />
                    </div>
                    <span className={`text-sm font-medium ${getScoreColor(insight?.score)}`}>
                      {insight?.score}%
                    </span>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3">{insight?.description}</p>
                
                <div className="bg-surface/50 rounded-lg p-3">
                  <div className="flex items-start space-x-2">
                    <Icon name="Briefcase" size={16} className="text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-sm font-medium text-foreground mb-1">Workplace Application</h5>
                      <p className="text-sm text-muted-foreground">{insight?.workplaceApplication}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Personality Summary */}
      <div className="mt-6 p-4 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg border border-primary/10">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
            <Icon name="Sparkles" size={20} className="text-primary" />
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-2">Your Personality Profile Summary</h4>
            <p className="text-sm text-muted-foreground mb-3">
              You are an analytical collaborator who thrives in structured yet flexible environments. 
              Your strong communication skills and attention to detail make you excellent for roles 
              that require both independent thinking and team coordination.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full">
                Analytical Thinker
              </span>
              <span className="px-3 py-1 bg-success/10 text-success text-xs rounded-full">
                Team Player
              </span>
              <span className="px-3 py-1 bg-warning/10 text-warning text-xs rounded-full">
                Detail-Oriented
              </span>
              <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs rounded-full">
                Clear Communicator
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="mt-6 flex flex-wrap gap-3">
        <Button variant="default" iconName="BookOpen">
          Explore Matching Careers
        </Button>
        <Button variant="outline" iconName="Users">
          Find Similar Profiles
        </Button>
        <Button variant="ghost" iconName="Download">
          Download Report
        </Button>
      </div>
    </div>
  );
};

export default PersonalityInsights;