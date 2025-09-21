import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const SuccessStoriesCarousel = () => {
  const [currentStory, setCurrentStory] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const successStories = [
    {
      id: 1,
      name: "Sarah Chen",
      beforeRole: "Marketing Coordinator",
      afterRole: "UX Design Lead",
      beforeSalary: "$45,000",
      afterSalary: "$95,000",
      timeline: "8 months",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
      story: `I was stuck in marketing but always loved design. Career Navigator AI identified my visual thinking strengths and mapped a clear transition path. The skills gap analysis showed exactly what I needed to learn, and the milestone tracking kept me motivated throughout my journey.`,
      keyMetrics: {
        skillsGained: 12,
        coursesCompleted: 8,
        projectsBuilt: 15,
        networkConnections: 45
      },
      transformation: [
        "Discovered hidden design aptitude through AI assessment",
        "Completed targeted UX bootcamp with 94% success rate",
        "Built portfolio with 15 real-world projects",
        "Landed dream job at tech startup"
      ]
    },
    {
      id: 2,
      name: "Marcus Rodriguez",
      beforeRole: "Retail Manager",
      afterRole: "Data Scientist",
      beforeSalary: "$38,000",
      afterSalary: "$110,000",
      timeline: "14 months",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      story: `After 10 years in retail, I thought it was too late to change careers. The AI analysis revealed my analytical strengths and love for problem-solving. The structured learning path made the transition manageable, and the community support kept me going during tough moments.`,
      keyMetrics: {
        skillsGained: 18,
        coursesCompleted: 12,
        projectsBuilt: 8,
        networkConnections: 67
      },
      transformation: [
        "Identified analytical potential through comprehensive assessment",
        "Mastered Python, SQL, and machine learning fundamentals",
        "Completed 3 industry-relevant capstone projects",
        "Secured position at Fortune 500 company"
      ]
    },
    {
      id: 3,
      name: "Emily Watson",
      beforeRole: "Administrative Assistant",
      afterRole: "Product Manager",
      beforeSalary: "$35,000",
      afterSalary: "$85,000",
      timeline: "11 months",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
      story: `I had great organizational skills but no clear career direction. The platform identified my leadership potential and strategic thinking abilities. The personalized roadmap helped me transition into product management, where I now lead cross-functional teams.`,
      keyMetrics: {
        skillsGained: 15,
        coursesCompleted: 10,
        projectsBuilt: 6,
        networkConnections: 52
      },
      transformation: [
        "Uncovered leadership and strategic thinking strengths",
        "Gained product management certification with honors",
        "Led 2 successful product launches during transition",
        "Promoted to senior role within 6 months"
      ]
    },
    {
      id: 4,
      name: "David Kim",
      beforeRole: "Customer Service Rep",
      afterRole: "Software Engineer",
      beforeSalary: "$32,000",
      afterSalary: "$105,000",
      timeline: "16 months",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
      story: `I always enjoyed solving technical problems but never thought I could become a programmer. The AI assessment revealed my logical thinking patterns and recommended coding as a perfect fit. The structured learning approach made complex concepts accessible.`,
      keyMetrics: {
        skillsGained: 22,
        coursesCompleted: 15,
        projectsBuilt: 20,
        networkConnections: 73
      },
      transformation: [
        "Discovered coding aptitude through skills assessment",
        "Completed full-stack development bootcamp",
        "Built 20+ projects including 3 deployed applications",
        "Joined innovative fintech startup as mid-level engineer"
      ]
    }
  ];

  useEffect(() => {
    if (isAutoPlaying) {
      const interval = setInterval(() => {
        setCurrentStory((prev) => (prev + 1) % successStories?.length);
      }, 6000);
      return () => clearInterval(interval);
    }
  }, [isAutoPlaying, successStories?.length]);

  const nextStory = () => {
    setCurrentStory((prev) => (prev + 1) % successStories?.length);
    setIsAutoPlaying(false);
  };

  const prevStory = () => {
    setCurrentStory((prev) => (prev - 1 + successStories?.length) % successStories?.length);
    setIsAutoPlaying(false);
  };

  const goToStory = (index) => {
    setCurrentStory(index);
    setIsAutoPlaying(false);
  };

  const currentStoryData = successStories?.[currentStory];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-success/10 px-4 py-2 rounded-full mb-6">
            <Icon name="Trophy" size={16} className="text-success" />
            <span className="text-sm font-medium text-success">Success Stories</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Real People, Real{' '}
            <span className="bg-gradient-to-r from-success to-primary bg-clip-text text-transparent">
              Transformations
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover how our AI-powered platform has helped thousands of professionals 
            unlock their potential and achieve remarkable career transformations.
          </p>
        </div>

        <div className="relative">
          {/* Main Story Card */}
          <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-3xl p-8 lg:p-12 shadow-2xl border border-white/20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Story Content */}
              <div className="space-y-8">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Image
                      src={currentStoryData?.image}
                      alt={currentStoryData?.name}
                      className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-lg"
                    />
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full border-2 border-white flex items-center justify-center">
                      <Icon name="Check" size={12} color="white" strokeWidth={3} />
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{currentStoryData?.name}</h3>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <span>{currentStoryData?.beforeRole}</span>
                      <Icon name="ArrowRight" size={14} />
                      <span className="font-semibold text-primary">{currentStoryData?.afterRole}</span>
                    </div>
                  </div>
                </div>

                <blockquote className="text-lg text-gray-700 leading-relaxed italic">
                  "{currentStoryData?.story}"
                </blockquote>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/80 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-success mb-1">
                      {currentStoryData?.beforeSalary} → {currentStoryData?.afterSalary}
                    </div>
                    <div className="text-sm text-gray-600">Salary Increase</div>
                  </div>
                  
                  <div className="bg-white/80 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-primary mb-1">
                      {currentStoryData?.timeline}
                    </div>
                    <div className="text-sm text-gray-600">Transition Time</div>
                  </div>
                </div>

                {/* Transformation Steps */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900">Transformation Journey:</h4>
                  <div className="space-y-2">
                    {currentStoryData?.transformation?.map((step, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="flex-shrink-0 w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-0.5">
                          <span className="text-xs font-bold text-primary">{index + 1}</span>
                        </div>
                        <span className="text-sm text-gray-700">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Metrics Visualization */}
              <div className="space-y-6">
                <div className="bg-white/90 rounded-2xl p-6 shadow-lg">
                  <h4 className="font-semibold text-gray-900 mb-4 text-center">Achievement Metrics</h4>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-2">
                        <Icon name="BookOpen" size={20} color="white" />
                      </div>
                      <div className="text-2xl font-bold text-primary">{currentStoryData?.keyMetrics?.skillsGained}</div>
                      <div className="text-xs text-gray-600">Skills Gained</div>
                    </div>
                    
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-accent to-warning rounded-full flex items-center justify-center mx-auto mb-2">
                        <Icon name="GraduationCap" size={20} color="white" />
                      </div>
                      <div className="text-2xl font-bold text-accent">{currentStoryData?.keyMetrics?.coursesCompleted}</div>
                      <div className="text-xs text-gray-600">Courses Completed</div>
                    </div>
                    
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-success to-secondary rounded-full flex items-center justify-center mx-auto mb-2">
                        <Icon name="Briefcase" size={20} color="white" />
                      </div>
                      <div className="text-2xl font-bold text-success">{currentStoryData?.keyMetrics?.projectsBuilt}</div>
                      <div className="text-xs text-gray-600">Projects Built</div>
                    </div>
                    
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Icon name="Users" size={20} color="white" />
                      </div>
                      <div className="text-2xl font-bold text-purple-600">{currentStoryData?.keyMetrics?.networkConnections}</div>
                      <div className="text-xs text-gray-600">Network Connections</div>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <Button 
                    variant="default" 
                    size="lg" 
                    iconName="ArrowRight" 
                    iconPosition="right"
                    className="w-full"
                  >
                    Start Your Transformation
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8">
            <Button
              variant="outline"
              size="sm"
              onClick={prevStory}
              iconName="ChevronLeft"
              iconPosition="left"
            >
              Previous
            </Button>

            {/* Story Indicators */}
            <div className="flex items-center space-x-2">
              {successStories?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToStory(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentStory 
                      ? 'bg-primary scale-125' :'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={nextStory}
              iconName="ChevronRight"
              iconPosition="right"
            >
              Next
            </Button>
          </div>

          {/* Auto-play Toggle */}
          <div className="flex justify-center mt-4">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="flex items-center space-x-2 text-sm text-gray-600 hover:text-gray-800 transition-colors"
            >
              <Icon name={isAutoPlaying ? "Pause" : "Play"} size={14} />
              <span>{isAutoPlaying ? "Pause" : "Play"} Auto-rotation</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessStoriesCarousel;