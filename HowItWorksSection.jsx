import React, { useState, useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';

const HowItWorksSection = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const steps = [
    {
      id: 1,
      title: "Assess",
      subtitle: "Discover Your Potential",
      description: "Complete our comprehensive AI-powered assessment that analyzes your skills, interests, personality, and values to create a detailed professional profile.",
      icon: "ClipboardList",
      color: "from-blue-500 to-blue-600",
      features: [
        "120+ data points analyzed",
        "Personality & skills mapping",
        "Interest & value alignment",
        "Learning style identification"
      ],
      visualization: {
        type: "progress",
        data: [
          { label: "Skills", value: 85, color: "bg-blue-500" },
          { label: "Interests", value: 92, color: "bg-blue-400" },
          { label: "Values", value: 78, color: "bg-blue-600" },
          { label: "Personality", value: 88, color: "bg-blue-300" }
        ]
      }
    },
    {
      id: 2,
      title: "Analyze",
      subtitle: "AI-Powered Insights",
      description: "Our advanced AI engine processes your assessment data against millions of career patterns to identify your optimal career matches and growth opportunities.",
      icon: "Brain",
      color: "from-purple-500 to-purple-600",
      features: [
        "Machine learning analysis",
        "Career pattern matching",
        "Market trend integration",
        "Personalized recommendations"
      ],
      visualization: {
        type: "network",
        data: [
          { name: "Software Engineer", match: 94, connections: 8 },
          { name: "Product Manager", match: 87, connections: 6 },
          { name: "UX Designer", match: 82, connections: 5 },
          { name: "Data Analyst", match: 79, connections: 4 }
        ]
      }
    },
    {
      id: 3,
      title: "Plan",
      subtitle: "Strategic Roadmap",
      description: "Receive a personalized career roadmap with specific milestones, skill development paths, and actionable steps to achieve your career goals.",
      icon: "Route",
      color: "from-green-500 to-green-600",
      features: [
        "Customized learning paths",
        "Milestone tracking",
        "Skills gap analysis",
        "Timeline optimization"
      ],
      visualization: {
        type: "timeline",
        data: [
          { phase: "Foundation", duration: "2-3 months", status: "completed" },
          { phase: "Skill Building", duration: "4-6 months", status: "active" },
          { phase: "Portfolio", duration: "2-3 months", status: "upcoming" },
          { phase: "Job Search", duration: "1-2 months", status: "upcoming" }
        ]
      }
    },
    {
      id: 4,
      title: "Achieve",
      subtitle: "Transform Your Career",
      description: "Execute your plan with continuous support, progress tracking, and adaptive guidance to successfully transition into your ideal career role.",
      icon: "Trophy",
      color: "from-amber-500 to-amber-600",
      features: [
        "Progress monitoring",
        "Adaptive guidance",
        "Community support",
        "Success celebration"
      ],
      visualization: {
        type: "achievement",
        data: [
          { metric: "Skills Mastered", value: 15, target: 18, icon: "BookOpen" },
          { metric: "Projects Completed", value: 8, target: 10, icon: "Briefcase" },
          { metric: "Network Connections", value: 42, target: 50, icon: "Users" },
          { metric: "Interview Success", value: 85, target: 100, icon: "Target", isPercentage: true }
        ]
      }
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef?.current) {
      observer?.observe(sectionRef?.current);
    }

    return () => observer?.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      const interval = setInterval(() => {
        setActiveStep((prev) => (prev + 1) % steps?.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isVisible, steps?.length]);

  const renderVisualization = (step) => {
    const { visualization } = step;

    switch (visualization?.type) {
      case 'progress':
        return (
          <div className="space-y-3">
            {visualization?.data?.map((item, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">{item?.label}</span>
                  <span className="font-medium">{item?.value}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${item?.color} transition-all duration-1000 ease-out`}
                    style={{ width: activeStep === 0 ? `${item?.value}%` : '0%' }}
                  />
                </div>
              </div>
            ))}
          </div>
        );

      case 'network':
        return (
          <div className="space-y-3">
            {visualization?.data?.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-white/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full" />
                  <span className="text-sm font-medium">{item?.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-purple-600 font-semibold">{item?.match}%</span>
                  <div className="flex space-x-1">
                    {Array.from({ length: item?.connections })?.map((_, i) => (
                      <div key={i} className="w-1 h-1 bg-purple-400 rounded-full" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        );

      case 'timeline':
        return (
          <div className="space-y-4">
            {visualization?.data?.map((item, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${
                  item?.status === 'completed' ? 'bg-green-500' :
                  item?.status === 'active'? 'bg-green-400 animate-pulse' : 'bg-gray-300'
                }`} />
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">{item?.phase}</span>
                    <span className="text-xs text-gray-500">{item?.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );

      case 'achievement':
        return (
          <div className="grid grid-cols-2 gap-3">
            {visualization?.data?.map((item, index) => (
              <div key={index} className="bg-white/50 rounded-lg p-3 text-center">
                <Icon name={item?.icon} size={16} className="text-amber-600 mx-auto mb-1" />
                <div className="text-lg font-bold text-amber-600">
                  {item?.value}{item?.isPercentage ? '%' : ''}
                </div>
                <div className="text-xs text-gray-600">{item?.metric}</div>
              </div>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
            <Icon name="Zap" size={16} className="text-primary" />
            <span className="text-sm font-medium text-primary">How It Works</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Your Journey to{' '}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Career Success
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our AI-powered platform guides you through a proven four-step process 
            that transforms career uncertainty into clear, actionable success.
          </p>
        </div>

        {/* Step Navigation */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center space-x-4 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-lg">
            {steps?.map((step, index) => (
              <button
                key={step?.id}
                onClick={() => setActiveStep(index)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${
                  activeStep === index
                    ? 'bg-primary text-white shadow-md'
                    : 'text-gray-600 hover:text-primary hover:bg-primary/10'
                }`}
              >
                <Icon name={step?.icon} size={16} />
                <span className="font-medium text-sm">{step?.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Active Step Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Step Details */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 bg-gradient-to-r ${steps?.[activeStep]?.color} rounded-xl flex items-center justify-center shadow-lg`}>
                  <Icon name={steps?.[activeStep]?.icon} size={24} color="white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    Step {activeStep + 1}: {steps?.[activeStep]?.title}
                  </h3>
                  <p className="text-lg text-primary font-medium">
                    {steps?.[activeStep]?.subtitle}
                  </p>
                </div>
              </div>
              
              <p className="text-gray-600 leading-relaxed text-lg">
                {steps?.[activeStep]?.description}
              </p>
            </div>

            {/* Features List */}
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-900">Key Features:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {steps?.[activeStep]?.features?.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Icon name="Check" size={16} className="text-success flex-shrink-0" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Progress Indicator */}
            <div className="flex items-center space-x-4">
              <div className="flex-1 bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${((activeStep + 1) / steps?.length) * 100}%` }}
                />
              </div>
              <span className="text-sm font-medium text-gray-600">
                {activeStep + 1} of {steps?.length}
              </span>
            </div>
          </div>

          {/* Visualization */}
          <div className="relative">
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-white/20">
              <div className="mb-6">
                <h4 className="font-semibold text-gray-900 mb-2">Live Preview</h4>
                <p className="text-sm text-gray-600">
                  See how this step works in real-time
                </p>
              </div>
              
              {renderVisualization(steps?.[activeStep])}
            </div>

            {/* Floating Animation Elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-full animate-bounce" />
            <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-gradient-to-r from-accent to-warning rounded-full animate-pulse" />
          </div>
        </div>

        {/* Auto-advance Indicator */}
        <div className="flex justify-center mt-12">
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Icon name="RotateCw" size={14} className="animate-spin" />
            <span>Auto-advancing every 4 seconds</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;