import React, { useState, useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';

const LiveStatistics = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedStats, setAnimatedStats] = useState({
    careersTransformed: 0,
    skillsAnalyzed: 0,
    successRate: 0,
    activeUsers: 0
  });
  const sectionRef = useRef(null);

  const finalStats = {
    careersTransformed: 47832,
    skillsAnalyzed: 2847293,
    successRate: 94,
    activeUsers: 12847
  };

  const statsConfig = [
    {
      key: 'careersTransformed',
      label: 'Careers Transformed',
      icon: 'TrendingUp',
      color: 'text-success',
      bgColor: 'bg-success/10',
      suffix: '+',
      description: 'Professionals who successfully transitioned to new careers'
    },
    {
      key: 'skillsAnalyzed',
      label: 'Skills Analyzed',
      icon: 'Brain',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      suffix: '+',
      description: 'Individual skills assessed and mapped by our AI'
    },
    {
      key: 'successRate',
      label: 'Success Rate',
      icon: 'Target',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      suffix: '%',
      description: 'Users who achieved their career goals within 12 months'
    },
    {
      key: 'activeUsers',
      label: 'Active Users',
      icon: 'Users',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      suffix: '+',
      description: 'Currently engaged in their career transformation journey'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef?.current) {
      observer?.observe(sectionRef?.current);
    }

    return () => observer?.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      const duration = 2000; // 2 seconds
      const steps = 60;
      const stepDuration = duration / steps;

      let currentStep = 0;
      const interval = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);

        setAnimatedStats({
          careersTransformed: Math.floor(finalStats?.careersTransformed * easeOutQuart),
          skillsAnalyzed: Math.floor(finalStats?.skillsAnalyzed * easeOutQuart),
          successRate: Math.floor(finalStats?.successRate * easeOutQuart),
          activeUsers: Math.floor(finalStats?.activeUsers * easeOutQuart)
        });

        if (currentStep >= steps) {
          clearInterval(interval);
          setAnimatedStats(finalStats);
        }
      }, stepDuration);

      return () => clearInterval(interval);
    }
  }, [isVisible]);

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return (num / 1000000)?.toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000)?.toFixed(0) + 'K';
    }
    return num?.toLocaleString();
  };

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-r from-primary via-secondary to-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
            <Icon name="Activity" size={16} className="text-white" />
            <span className="text-sm font-medium text-white">Live Platform Statistics</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Trusted by Thousands of{' '}
            <span className="text-accent">
              Career Changers
            </span>
          </h2>
          
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Join a growing community of professionals who have transformed their careers 
            with the power of AI-driven insights and personalized guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {statsConfig?.map((stat, index) => (
            <div
              key={stat?.key}
              className="relative group"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-white/20 hover:shadow-3xl transition-all duration-300 hover:-translate-y-2">
                {/* Icon */}
                <div className={`w-16 h-16 ${stat?.bgColor} rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300`}>
                  <Icon name={stat?.icon} size={28} className={stat?.color} strokeWidth={2.5} />
                </div>

                {/* Number */}
                <div className="text-center mb-4">
                  <div className="text-4xl lg:text-5xl font-bold text-gray-900 mb-2">
                    {stat?.key === 'skillsAnalyzed' 
                      ? formatNumber(animatedStats?.[stat?.key])
                      : animatedStats?.[stat?.key]?.toLocaleString()
                    }
                    <span className={`${stat?.color} text-3xl`}>{stat?.suffix}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {stat?.label}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {stat?.description}
                  </p>
                </div>

                {/* Progress Indicator */}
                <div className="w-full bg-gray-200 rounded-full h-1 mb-4">
                  <div
                    className={`h-1 rounded-full bg-gradient-to-r ${
                      stat?.key === 'careersTransformed' ? 'from-success to-success/80' :
                      stat?.key === 'skillsAnalyzed' ? 'from-primary to-primary/80' :
                      stat?.key === 'successRate'? 'from-accent to-accent/80' : 'from-secondary to-secondary/80'
                    } transition-all duration-2000 ease-out`}
                    style={{
                      width: isVisible ? '100%' : '0%'
                    }}
                  />
                </div>

                {/* Live Indicator */}
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                  <span className="text-xs text-gray-500 font-medium">Live Data</span>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-accent rounded-full animate-bounce opacity-60" />
              <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-secondary rounded-full animate-pulse opacity-60" />
            </div>
          ))}
        </div>

        {/* Additional Metrics */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <Icon name="Clock" size={24} className="text-white mx-auto mb-3" />
              <div className="text-2xl font-bold text-white mb-1">8.3 months</div>
              <div className="text-sm text-white/80">Average transition time</div>
            </div>
          </div>
          
          <div className="text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <Icon name="DollarSign" size={24} className="text-white mx-auto mb-3" />
              <div className="text-2xl font-bold text-white mb-1">$28K</div>
              <div className="text-sm text-white/80">Average salary increase</div>
            </div>
          </div>
          
          <div className="text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <Icon name="Star" size={24} className="text-white mx-auto mb-3" />
              <div className="text-2xl font-bold text-white mb-1">4.9/5</div>
              <div className="text-sm text-white/80">User satisfaction rating</div>
            </div>
          </div>
        </div>

        {/* Real-time Updates Indicator */}
        <div className="flex justify-center mt-12">
          <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <div className="w-2 h-2 bg-white rounded-full animate-pulse delay-100" />
              <div className="w-2 h-2 bg-white rounded-full animate-pulse delay-200" />
            </div>
            <span className="text-sm text-white/90 font-medium">
              Statistics updated in real-time
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LiveStatistics;