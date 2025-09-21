import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PersonalizedQuickStart = () => {
  const [selectedPath, setSelectedPath] = useState(null);
  const [userBehavior, setUserBehavior] = useState('graduate'); // Mock user behavior detection
  const [hoveredPath, setHoveredPath] = useState(null);

  const quickStartPaths = [
    {
      id: 'graduate',
      title: 'New Graduate',
      subtitle: 'Launch Your Career',
      description: 'Perfect for recent graduates ready to discover their ideal career path and build professional confidence.',
      icon: 'GraduationCap',
      color: 'from-blue-500 to-blue-600',
      bgPattern: 'bg-blue-50',
      features: [
        'Career exploration assessment',
        'Entry-level role matching',
        'Skill development roadmap',
        'Interview preparation'
      ],
      stats: {
        users: '15,000+',
        successRate: '92%',
        avgTime: '3-4 months'
      },
      nextSteps: [
        'Complete 15-minute career assessment',
        'Explore 5+ career matches',
        'Build your first professional profile',
        'Connect with entry-level opportunities'
      ],
      ctaText: 'Start Career Discovery',
      ctaLink: '/career-assessment'
    },
    {
      id: 'changer',
      title: 'Career Changer',
      subtitle: 'Transform Your Path',
      description: 'Designed for professionals seeking meaningful career transitions with strategic planning and skill mapping.',
      icon: 'RefreshCw',
      color: 'from-purple-500 to-purple-600',
      bgPattern: 'bg-purple-50',
      features: [
        'Transferable skills analysis',
        'Transition timeline planning',
        'Industry switching guidance',
        'Network building strategies'
      ],
      stats: {
        users: '23,000+',
        successRate: '89%',
        avgTime: '6-8 months'
      },
      nextSteps: [
        'Analyze your transferable skills',
        'Identify optimal transition paths',
        'Create strategic learning plan',
        'Build transition timeline'
      ],
      ctaText: 'Plan Your Transition',
      ctaLink: '/career-pathways-explorer'
    },
    {
      id: 'advancer',
      title: 'Skill Advancer',
      subtitle: 'Accelerate Growth',
      description: 'Ideal for established professionals looking to level up their skills and advance in their current field.',
      icon: 'TrendingUp',
      color: 'from-green-500 to-green-600',
      bgPattern: 'bg-green-50',
      features: [
        'Skills gap identification',
        'Leadership development',
        'Specialization pathways',
        'Performance optimization'
      ],
      stats: {
        users: '18,000+',
        successRate: '96%',
        avgTime: '4-6 months'
      },
      nextSteps: [
        'Assess current skill level',
        'Identify advancement opportunities',
        'Create targeted learning plan',
        'Track progress milestones'
      ],
      ctaText: 'Advance Your Skills',
      ctaLink: '/skills-development-center'
    }
  ];

  // Mock behavior detection based on time of day, scroll patterns, etc.
  useEffect(() => {
    const behaviors = ['graduate', 'changer', 'advancer'];
    const randomBehavior = behaviors?.[Math.floor(Math.random() * behaviors?.length)];
    setUserBehavior(randomBehavior);
  }, []);

  const getRecommendedPath = () => {
    return quickStartPaths?.find(path => path?.id === userBehavior) || quickStartPaths?.[0];
  };

  const handlePathSelect = (pathId) => {
    setSelectedPath(pathId);
  };

  const PathPreview = ({ path, isRecommended = false }) => (
    <div
      className={`relative group cursor-pointer transition-all duration-300 ${
        selectedPath === path?.id ? 'scale-105' : 'hover:scale-102'
      }`}
      onClick={() => handlePathSelect(path?.id)}
      onMouseEnter={() => setHoveredPath(path?.id)}
      onMouseLeave={() => setHoveredPath(null)}
    >
      <div className={`bg-white rounded-2xl shadow-lg border-2 transition-all duration-300 ${
        selectedPath === path?.id 
          ? 'border-primary shadow-2xl' 
          : 'border-gray-200 hover:border-gray-300 hover:shadow-xl'
      }`}>
        {/* Recommended Badge */}
        {isRecommended && (
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
            <div className="bg-gradient-to-r from-accent to-warning px-4 py-1 rounded-full shadow-lg">
              <div className="flex items-center space-x-1">
                <Icon name="Star" size={12} color="white" className="fill-current" />
                <span className="text-xs font-bold text-white">Recommended for You</span>
              </div>
            </div>
          </div>
        )}

        <div className="p-8">
          {/* Header */}
          <div className="flex items-center space-x-4 mb-6">
            <div className={`w-16 h-16 bg-gradient-to-r ${path?.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
              <Icon name={path?.icon} size={28} color="white" strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">{path?.title}</h3>
              <p className="text-sm font-medium text-primary">{path?.subtitle}</p>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-600 mb-6 leading-relaxed">
            {path?.description}
          </p>

          {/* Features */}
          <div className="space-y-3 mb-6">
            <h4 className="font-semibold text-gray-900 text-sm">What's Included:</h4>
            <div className="grid grid-cols-1 gap-2">
              {path?.features?.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Icon name="Check" size={14} className="text-success flex-shrink-0" />
                  <span className="text-sm text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-gray-50 rounded-xl">
            <div className="text-center">
              <div className="text-lg font-bold text-gray-900">{path?.stats?.users}</div>
              <div className="text-xs text-gray-600">Users</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-success">{path?.stats?.successRate}</div>
              <div className="text-xs text-gray-600">Success</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-primary">{path?.stats?.avgTime}</div>
              <div className="text-xs text-gray-600">Timeline</div>
            </div>
          </div>

          {/* CTA */}
          <Link to={path?.ctaLink}>
            <Button
              variant={selectedPath === path?.id ? "default" : "outline"}
              size="sm"
              fullWidth
              iconName="ArrowRight"
              iconPosition="right"
            >
              {path?.ctaText}
            </Button>
          </Link>
        </div>

        {/* Hover Effect Overlay */}
        {hoveredPath === path?.id && (
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl pointer-events-none" />
        )}
      </div>
    </div>
  );

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
            <Icon name="Compass" size={16} className="text-primary" />
            <span className="text-sm font-medium text-primary">Personalized Quick Start</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Choose Your{' '}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Career Journey
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Every career path is unique. Select the journey that best matches your current situation 
            and goals to get personalized guidance and resources.
          </p>
        </div>

        {/* Path Selection */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {quickStartPaths?.map((path) => (
            <PathPreview
              key={path?.id}
              path={path}
              isRecommended={path?.id === userBehavior}
            />
          ))}
        </div>

        {/* Selected Path Details */}
        {selectedPath && (
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Next Steps */}
              <div className="space-y-6">
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold text-gray-900">
                    Your Next Steps
                  </h3>
                  <p className="text-gray-600">
                    Here's exactly what happens when you start your{' '}
                    {quickStartPaths?.find(p => p?.id === selectedPath)?.title?.toLowerCase()} journey:
                  </p>
                </div>

                <div className="space-y-4">
                  {quickStartPaths?.find(p => p?.id === selectedPath)?.nextSteps?.map((step, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-primary">{index + 1}</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-700 leading-relaxed">{step}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-6">
                  <Link to={quickStartPaths?.find(p => p?.id === selectedPath)?.ctaLink || '/career-assessment'}>
                    <Button
                      variant="default"
                      size="lg"
                      iconName="ArrowRight"
                      iconPosition="right"
                      className="w-full sm:w-auto"
                    >
                      Get Started Now
                    </Button>
                  </Link>
                  
                  <Button
                    variant="outline"
                    size="lg"
                    iconName="MessageCircle"
                    iconPosition="left"
                    className="w-full sm:w-auto"
                  >
                    Talk to Advisor
                  </Button>
                </div>
              </div>

              {/* Visual Timeline */}
              <div className="relative">
                <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8">
                  <h4 className="font-semibold text-gray-900 mb-6 text-center">
                    Your Journey Timeline
                  </h4>
                  
                  <div className="space-y-6">
                    {['Week 1-2', 'Month 1-2', 'Month 3-4', 'Month 5+']?.map((period, index) => (
                      <div key={index} className="flex items-center space-x-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center">
                          <Icon 
                            name={
                              index === 0 ? 'Play' :
                              index === 1 ? 'BookOpen' :
                              index === 2 ? 'Target' : 'Trophy'
                            } 
                            size={20} 
                            className="text-primary" 
                          />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-gray-900">{period}</div>
                          <div className="text-sm text-gray-600">
                            {index === 0 && 'Assessment & Goal Setting'}
                            {index === 1 && 'Skill Development & Learning'}
                            {index === 2 && 'Practice & Portfolio Building'}
                            {index === 3 && 'Job Search & Success'}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-accent rounded-full animate-bounce opacity-60" />
                <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-secondary rounded-full animate-pulse opacity-60" />
              </div>
            </div>
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 lg:p-12 text-white">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              Ready to Transform Your Career?
            </h3>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Join thousands of professionals who have successfully navigated their career transitions 
              with our AI-powered guidance and personalized support.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/career-assessment">
                <Button
                  variant="secondary"
                  size="lg"
                  iconName="Zap"
                  iconPosition="left"
                  className="w-full sm:w-auto"
                >
                  Start Free Assessment
                </Button>
              </Link>
              
              <Button
                variant="outline"
                size="lg"
                iconName="Calendar"
                iconPosition="left"
                className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-primary"
              >
                Schedule Consultation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PersonalizedQuickStart;