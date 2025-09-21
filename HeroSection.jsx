import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import AICareerChatbot from '../../../components/AICareerChatbot';

const HeroSection = () => {
  const [showChatbot, setShowChatbot] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const floatingVariants = {
    initial: { y: 0 },
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const stats = [
    { value: "50K+", label: "Career Assessments Completed", icon: "Target" },
    { value: "92%", label: "User Satisfaction Rate", icon: "Heart" },
    { value: "15K+", label: "Successful Career Transitions", icon: "TrendingUp" },
    { value: "200+", label: "Career Paths Mapped", icon: "Route" }
  ];

  return (
    <div className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.15)_1px,transparent_0)] [background-size:20px_20px] opacity-30" />
      {/* Floating Elements */}
      <motion.div 
        className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl"
        variants={floatingVariants}
        initial="initial"
        animate="animate"
        style={{ animationDelay: '0s' }}
      />
      <motion.div 
        className="absolute top-40 right-20 w-32 h-32 bg-secondary/10 rounded-full blur-xl"
        variants={floatingVariants}
        initial="initial"
        animate="animate"
        style={{ animationDelay: '2s' }}
      />
      <motion.div 
        className="absolute bottom-40 left-1/4 w-16 h-16 bg-accent/10 rounded-full blur-xl"
        variants={floatingVariants}
        initial="initial"
        animate="animate"
        style={{ animationDelay: '1s' }}
      />
      <div className="container mx-auto px-6 py-20 relative z-10">
        <motion.div 
          className="max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content Side */}
            <motion.div className="space-y-8" variants={itemVariants}>
              {/* Badge */}
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                <Icon name="Sparkles" size={16} />
                <span>AI-Powered Career Discovery</span>
              </div>

              {/* Main Headline */}
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                  Your Career
                  <span className="block text-transparent bg-gradient-to-r from-primary to-secondary bg-clip-text">
                    Potential,
                  </span>
                  <span className="block">
                    Intelligently 
                    <span className="text-transparent bg-gradient-to-r from-secondary to-accent bg-clip-text"> Revealed</span>
                  </span>
                </h1>
                
                <p className="text-xl text-muted-foreground max-w-xl">
                  Transform uncertainty into clarity with our AI-powered platform that analyzes your unique strengths, 
                  maps career pathways, and guides your professional journey with personalized insights.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/career-assessment">
                  <Button size="lg" iconName="Rocket" iconPosition="right" className="w-full sm:w-auto">
                    Start Free Assessment
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  size="lg" 
                  iconName="MessageCircle" 
                  iconPosition="left"
                  onClick={() => setShowChatbot(true)}
                  className="w-full sm:w-auto"
                >
                  Try AI Career Chat
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <Icon name="Shield" size={16} className="text-success" />
                  <span>100% Free</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Clock" size={16} className="text-primary" />
                  <span>15 min assessment</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Users" size={16} className="text-secondary" />
                  <span>50K+ users</span>
                </div>
              </div>
            </motion.div>

            {/* Visual Side */}
            <motion.div className="relative" variants={itemVariants}>
              {/* Main Visual Container */}
              <div className="relative">
                {/* Central AI Brain Visualization */}
                <motion.div 
                  className="relative bg-gradient-to-br from-card to-card/50 backdrop-blur-sm rounded-3xl p-8 border border-border shadow-2xl"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-center space-y-6">
                    {/* AI Icon */}
                    <div className="w-20 h-20 mx-auto bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-lg">
                      <Icon name="Brain" size={40} color="white" />
                    </div>
                    
                    {/* Dynamic Text */}
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold text-foreground">AI Career Analysis</h3>
                      <p className="text-muted-foreground">Processing your unique profile...</p>
                    </div>

                    {/* Progress Simulation */}
                    <div className="space-y-3">
                      <div className="bg-surface rounded-full h-2 overflow-hidden">
                        <motion.div 
                          className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: "85%" }}
                          transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                        />
                      </div>
                      <div className="text-sm text-muted-foreground">Analyzing compatibility: 85%</div>
                    </div>
                  </div>

                  {/* Floating Cards */}
                  <motion.div 
                    className="absolute -top-4 -left-4 bg-success/10 text-success p-3 rounded-xl shadow-lg"
                    animate={{ y: [-5, 5, -5] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div className="flex items-center space-x-2">
                      <Icon name="Target" size={16} />
                      <span className="text-sm font-medium">12 Matches Found</span>
                    </div>
                  </motion.div>

                  <motion.div 
                    className="absolute -bottom-4 -right-4 bg-primary/10 text-primary p-3 rounded-xl shadow-lg"
                    animate={{ y: [5, -5, 5] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                  >
                    <div className="flex items-center space-x-2">
                      <Icon name="TrendingUp" size={16} />
                      <span className="text-sm font-medium">92% Match</span>
                    </div>
                  </motion.div>
                </motion.div>

                {/* Background Decorative Elements */}
                <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl -z-10 blur-xl" />
              </div>
            </motion.div>
          </div>

          {/* Stats Section */}
          <motion.div 
            className="mt-20 pt-12 border-t border-border"
            variants={itemVariants}
          >
            <div className="text-center mb-10">
              <h2 className="text-2xl font-semibold text-foreground mb-2">Trusted by Professionals Worldwide</h2>
              <p className="text-muted-foreground">Join thousands who have transformed their careers with AI guidance</p>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats?.map((stat, index) => (
                <motion.div 
                  key={index}
                  className="text-center group"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="w-12 h-12 mx-auto bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full flex items-center justify-center mb-4 group-hover:shadow-lg transition-shadow">
                    <Icon name={stat?.icon} size={24} className="text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-1">{stat?.value}</div>
                  <div className="text-sm text-muted-foreground">{stat?.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
      {/* AI Career Chatbot */}
      <AICareerChatbot isOpen={showChatbot} onToggle={() => setShowChatbot(!showChatbot)} />
    </div>
  );
};

export default HeroSection;