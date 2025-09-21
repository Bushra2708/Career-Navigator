import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { analyzeAssessmentResponse } from '../../../services/aiService';

const CompletionSummary = ({ assessmentData, onViewResults }) => {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (assessmentData) {
      performAIAnalysis();
    }
  }, [assessmentData]);

  const performAIAnalysis = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await analyzeAssessmentResponse(assessmentData);
      setAnalysis(result);
    } catch (err) {
      console.error('Error analyzing assessment:', err);
      setError('Unable to complete analysis. Please try again.');
      // Fallback to sample data
      setAnalysis({
        personalityProfile: {
          primaryTraits: ["Analytical", "Collaborative", "Detail-oriented", "Growth-minded"],
          workStyle: "Collaborative problem-solver with strong attention to detail",
          communicationStyle: "Clear and inclusive communicator",
          leadershipPotential: "High - natural ability to guide and influence others",
          summary: "You demonstrate strong analytical capabilities combined with excellent interpersonal skills, making you well-suited for leadership roles in technology and innovation."
        },
        skillsAnalysis: {
          strengths: ["Problem solving", "Technical communication", "Team collaboration", "Analytical thinking"],
          developmentAreas: ["Public speaking", "Project management", "Strategic planning"],
          technicalSkills: ["Programming", "Data analysis", "System design"],
          softSkills: ["Communication", "Leadership", "Adaptability", "Empathy"]
        },
        careerRecommendations: [
          {
            title: "Senior Software Engineer",
            matchPercentage: 95,
            reasons: ["Strong technical skills", "Problem-solving ability", "Team collaboration"],
            requiredSkills: ["Advanced programming", "System architecture", "Mentoring"],
            growth: "Excellent",
            salary: "$120,000 - $180,000"
          },
          {
            title: "Technical Product Manager",
            matchPercentage: 88,
            reasons: ["Technical background", "Communication skills", "User empathy"],
            requiredSkills: ["Product strategy", "User research", "Cross-functional leadership"],
            growth: "Very Good",
            salary: "$110,000 - $160,000"
          }
        ],
        insights: [
          {
            type: "strength",
            title: "Technical Leadership Potential",
            description: "Your combination of technical skills and communication abilities makes you an ideal candidate for technical leadership roles.",
            actionItem: "Consider pursuing technical team lead or engineering management opportunities."
          },
          {
            type: "opportunity",
            title: "Expand Your Network",
            description: "Building professional relationships could accelerate your career growth significantly.",
            actionItem: "Join professional communities and attend industry events in your field."
          }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-card rounded-xl p-12 border border-border text-center">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
            <Icon name="Brain" size={40} color="white" />
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-center space-x-2">
              <Icon name="Loader" size={20} className="animate-spin text-primary" />
              <h2 className="text-2xl font-semibold text-foreground">AI Analysis in Progress</h2>
            </div>
            <p className="text-muted-foreground">
              Our AI is analyzing your responses to create personalized career insights...
            </p>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-6">
              <motion.div 
                className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 3 }}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-card rounded-xl p-12 border border-border text-center">
          <Icon name="AlertCircle" size={48} className="mx-auto mb-4 text-red-500" />
          <h2 className="text-2xl font-semibold text-foreground mb-2">Analysis Error</h2>
          <p className="text-red-600 mb-6">{error}</p>
          <div className="space-x-4">
            <Button onClick={performAIAnalysis} iconName="RefreshCw">
              Retry Analysis
            </Button>
            <Button variant="outline" onClick={onViewResults}>
              View Basic Results
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      className="max-w-6xl mx-auto space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Completion Header */}
      <motion.div 
        className="text-center space-y-6 py-12"
        variants={itemVariants}
      >
        <div className="w-24 h-24 mx-auto bg-gradient-to-br from-success to-emerald-600 rounded-full flex items-center justify-center shadow-lg">
          <Icon name="CheckCircle" size={48} color="white" />
        </div>
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-foreground">Assessment Complete!</h1>
          <p className="text-xl text-muted-foreground">Your personalized career insights are ready</p>
        </div>
        <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
          <div className="flex items-center space-x-2">
            <Icon name="Target" size={16} className="text-primary" />
            <span>{analysis?.careerRecommendations?.length || 0} Career Matches</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Lightbulb" size={16} className="text-warning" />
            <span>{analysis?.insights?.length || 0} AI Insights</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="TrendingUp" size={16} className="text-success" />
            <span>Personalized Growth Path</span>
          </div>
        </div>
      </motion.div>
      {/* Quick Summary Cards */}
      <motion.div 
        className="grid md:grid-cols-3 gap-6"
        variants={itemVariants}
      >
        {/* Personality Summary */}
        <div className="bg-card rounded-xl p-6 border border-border">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="User" size={20} className="text-primary" />
            </div>
            <h3 className="font-semibold text-foreground">Your Profile</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            {analysis?.personalityProfile?.summary?.slice(0, 120)}...
          </p>
          <div className="flex flex-wrap gap-2">
            {analysis?.personalityProfile?.primaryTraits?.slice(0, 3)?.map((trait, index) => (
              <span key={index} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                {trait}
              </span>
            ))}
          </div>
        </div>

        {/* Top Career Match */}
        <div className="bg-card rounded-xl p-6 border border-border">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <Icon name="Target" size={20} className="text-success" />
            </div>
            <h3 className="font-semibold text-foreground">Top Match</h3>
          </div>
          {analysis?.careerRecommendations?.[0] && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-foreground">{analysis?.careerRecommendations?.[0]?.title}</h4>
                <span className="text-success font-semibold">{analysis?.careerRecommendations?.[0]?.matchPercentage}%</span>
              </div>
              <p className="text-sm text-muted-foreground">{analysis?.careerRecommendations?.[0]?.salary}</p>
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <Icon name="TrendingUp" size={14} className="text-success" />
                <span>{analysis?.careerRecommendations?.[0]?.growth} growth outlook</span>
              </div>
            </div>
          )}
        </div>

        {/* Key Insight */}
        <div className="bg-card rounded-xl p-6 border border-border">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
              <Icon name="Lightbulb" size={20} className="text-warning" />
            </div>
            <h3 className="font-semibold text-foreground">Key Insight</h3>
          </div>
          {analysis?.insights?.[0] && (
            <div className="space-y-2">
              <h4 className="font-medium text-foreground">{analysis?.insights?.[0]?.title}</h4>
              <p className="text-sm text-muted-foreground">{analysis?.insights?.[0]?.description?.slice(0, 100)}...</p>
            </div>
          )}
        </div>
      </motion.div>
      {/* Career Recommendations Preview */}
      <motion.div 
        className="bg-card rounded-xl p-8 border border-border"
        variants={itemVariants}
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Your Career Matches</h3>
            <p className="text-muted-foreground">AI-powered recommendations based on your unique profile</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">{analysis?.careerRecommendations?.length || 0}</div>
            <div className="text-sm text-muted-foreground">Matches Found</div>
          </div>
        </div>

        <div className="space-y-4">
          {analysis?.careerRecommendations?.slice(0, 2)?.map((career, index) => (
            <div key={index} className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-foreground">{career?.title}</h4>
                <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                  {career?.matchPercentage}% match
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-2">{career?.salary}</p>
              <div className="flex flex-wrap gap-2">
                {career?.reasons?.slice(0, 3)?.map((reason, idx) => (
                  <span key={idx} className="px-2 py-1 bg-success/10 text-success text-xs rounded-full">
                    {reason}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
      {/* Action Buttons */}
      <motion.div 
        className="flex flex-col sm:flex-row gap-4 justify-center pt-8"
        variants={itemVariants}
      >
        <Button 
          onClick={onViewResults} 
          size="lg" 
          iconName="BarChart3" 
          iconPosition="left"
          className="w-full sm:w-auto"
        >
          View Full Analysis
        </Button>
        <Button 
          variant="outline" 
          size="lg" 
          iconName="Download" 
          iconPosition="left"
          className="w-full sm:w-auto"
        >
          Download Report
        </Button>
        <Button 
          variant="outline" 
          size="lg" 
          iconName="Share" 
          iconPosition="left"
          className="w-full sm:w-auto"
        >
          Share Results
        </Button>
      </motion.div>
      {/* Next Steps */}
      <motion.div 
        className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl p-6 border border-primary/10"
        variants={itemVariants}
      >
        <div className="text-center space-y-4">
          <Icon name="Rocket" size={32} className="mx-auto text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Ready to Take Action?</h3>
          <p className="text-muted-foreground">
            Your career journey starts now. Explore detailed insights, develop skills, and connect with opportunities.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CompletionSummary;