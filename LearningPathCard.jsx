import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { generateLearningPath } from '../../../services/aiService';

const LearningPathCard = ({ targetRole, userSkills = [] }) => {
  const [learningPath, setLearningPath] = useState(null);
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState(false);

  // Sample current skills if not provided
  const currentSkills = userSkills?.length > 0 ? userSkills : [
    { name: 'JavaScript', level: 'Intermediate' },
    { name: 'React', level: 'Intermediate' },
    { name: 'Problem Solving', level: 'Advanced' },
    { name: 'Communication', level: 'Good' }
  ];

  useEffect(() => {
    if (targetRole && !learningPath) {
      generatePath();
    }
  }, [targetRole]);

  const generatePath = async () => {
    try {
      setLoading(true);
      const result = await generateLearningPath(currentSkills, targetRole);
      setLearningPath(result);
    } catch (error) {
      console.error('Error generating learning path:', error);
      // Fallback to sample data
      setLearningPath({
        pathwayTitle: `Path to ${targetRole}`,
        duration: '6-12 months',
        difficulty: 'Intermediate',
        skillsGap: [
          {
            skill: 'System Architecture',
            currentLevel: 'Beginner',
            requiredLevel: 'Advanced',
            priority: 'High'
          },
          {
            skill: 'Team Leadership',
            currentLevel: 'Intermediate',
            requiredLevel: 'Advanced',
            priority: 'Medium'
          },
          {
            skill: 'Cloud Technologies',
            currentLevel: 'Beginner',
            requiredLevel: 'Intermediate',
            priority: 'High'
          }
        ],
        learningModules: [
          {
            title: 'System Design Fundamentals',
            description: 'Learn to design scalable, distributed systems',
            duration: '4-6 weeks',
            difficulty: 'Intermediate',
            skills: ['System Architecture', 'Scalability', 'Database Design'],
            resources: ['System Design Interview Course', 'High Scalability Blog', 'AWS Architecture Center'],
            projects: ['Design a URL shortener', 'Build a chat system', 'Create a file storage service']
          },
          {
            title: 'Technical Leadership',
            description: 'Develop skills to lead engineering teams effectively',
            duration: '3-4 weeks',
            difficulty: 'Intermediate',
            skills: ['Team Leadership', 'Mentoring', 'Technical Communication'],
            resources: ['Engineering Leadership Course', 'The Manager\'s Path Book', 'Leadership podcasts'],
            projects: ['Mentor a junior developer', 'Lead a team project', 'Create technical documentation']
          },
          {
            title: 'Cloud Technologies',
            description: 'Master cloud platforms and DevOps practices',
            duration: '6-8 weeks',
            difficulty: 'Intermediate',
            skills: ['AWS/Azure', 'Container Orchestration', 'CI/CD'],
            resources: ['AWS Solutions Architect Course', 'Docker & Kubernetes Tutorial', 'DevOps practices guide'],
            projects: ['Deploy microservices to AWS', 'Set up CI/CD pipeline', 'Implement monitoring system']
          }
        ],
        milestones: [
          {
            title: 'Foundation Complete',
            description: 'Complete system design fundamentals',
            timeframe: '2 months',
            criteria: ['Complete system design course', 'Build 2 system design projects', 'Pass practice interviews']
          },
          {
            title: 'Leadership Skills Developed',
            description: 'Demonstrate technical leadership capabilities',
            timeframe: '4 months',
            criteria: ['Lead a team project', 'Mentor team members', 'Present technical decisions']
          },
          {
            title: 'Cloud Proficiency',
            description: 'Achieve cloud technology proficiency',
            timeframe: '6 months',
            criteria: ['Deploy production applications', 'Implement DevOps practices', 'Get cloud certification']
          }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'beginner': return 'text-green-600 bg-green-100';
      case 'intermediate': return 'text-blue-600 bg-blue-100';
      case 'advanced': return 'text-purple-600 bg-purple-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (loading) {
    return (
      <div className="bg-card rounded-xl p-6 border border-border">
        <div className="flex items-center space-x-3 mb-4">
          <Icon name="Loader" size={20} className="animate-spin text-primary" />
          <h3 className="font-semibold text-foreground">Generating Learning Path...</h3>
        </div>
        <p className="text-muted-foreground">AI is creating a personalized learning pathway for {targetRole}</p>
      </div>
    );
  }

  if (!learningPath) {
    return (
      <div className="bg-card rounded-xl p-6 border border-border">
        <div className="text-center">
          <Icon name="BookOpen" size={32} className="mx-auto mb-4 text-muted-foreground" />
          <h3 className="font-semibold text-foreground mb-2">No Learning Path Available</h3>
          <p className="text-muted-foreground mb-4">Unable to generate learning path. Please try again.</p>
          <Button onClick={generatePath} variant="outline" iconName="RefreshCw">
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      className="bg-card rounded-xl border border-border overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/5 to-secondary/5 p-6 border-b border-border">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="Route" size={24} className="text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground">{learningPath?.pathwayTitle}</h3>
              <p className="text-muted-foreground">Personalized learning pathway</p>
            </div>
          </div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-2 hover:bg-surface-hover rounded-lg transition-colors"
          >
            <Icon name={expanded ? "ChevronUp" : "ChevronDown"} size={20} className="text-muted-foreground" />
          </button>
        </div>

        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={16} className="text-muted-foreground" />
            <span className="text-muted-foreground">Duration:</span>
            <span className="font-medium text-foreground">{learningPath?.duration}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="BarChart" size={16} className="text-muted-foreground" />
            <span className="text-muted-foreground">Difficulty:</span>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(learningPath?.difficulty)}`}>
              {learningPath?.difficulty}
            </span>
          </div>
        </div>
      </div>
      {/* Skills Gap Analysis */}
      <div className="p-6 border-b border-border">
        <h4 className="font-semibold text-foreground mb-4 flex items-center">
          <Icon name="Target" size={18} className="mr-2 text-warning" />
          Skills Gap Analysis
        </h4>
        <div className="grid gap-3">
          {learningPath?.skillsGap?.slice(0, expanded ? undefined : 3)?.map((gap, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h5 className="font-medium text-foreground">{gap?.skill}</h5>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(gap?.priority)}`}>
                    {gap?.priority}
                  </span>
                </div>
                <div className="text-sm text-muted-foreground">
                  {gap?.currentLevel} → {gap?.requiredLevel}
                </div>
              </div>
              <Icon name="ArrowRight" size={16} className="text-muted-foreground" />
            </div>
          ))}
        </div>
      </div>
      {/* Learning Modules */}
      <AnimatePresence>
        {expanded && (
          <motion.div 
            className="p-6 border-b border-border"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h4 className="font-semibold text-foreground mb-4 flex items-center">
              <Icon name="BookOpen" size={18} className="mr-2 text-primary" />
              Learning Modules
            </h4>
            <div className="space-y-4">
              {learningPath?.learningModules?.map((module, index) => (
                <div key={index} className="border border-border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h5 className="font-medium text-foreground mb-1">{module?.title}</h5>
                      <p className="text-sm text-muted-foreground mb-2">{module?.description}</p>
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                        <span>⏱️ {module?.duration}</span>
                        <span className={`px-2 py-1 rounded-full ${getDifficultyColor(module?.difficulty)}`}>
                          {module?.difficulty}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <h6 className="text-sm font-medium text-foreground mb-2">Skills You'll Learn:</h6>
                      <div className="flex flex-wrap gap-2">
                        {module?.skills?.map((skill, idx) => (
                          <span key={idx} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h6 className="text-sm font-medium text-foreground mb-2">Resources:</h6>
                      <ul className="space-y-1">
                        {module?.resources?.slice(0, 3)?.map((resource, idx) => (
                          <li key={idx} className="text-sm text-muted-foreground flex items-center">
                            <Icon name="ExternalLink" size={14} className="mr-2" />
                            {resource}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h6 className="text-sm font-medium text-foreground mb-2">Practice Projects:</h6>
                      <ul className="space-y-1">
                        {module?.projects?.slice(0, 2)?.map((project, idx) => (
                          <li key={idx} className="text-sm text-muted-foreground flex items-center">
                            <Icon name="Code" size={14} className="mr-2" />
                            {project}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Milestones */}
      <AnimatePresence>
        {expanded && (
          <motion.div 
            className="p-6 border-b border-border"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h4 className="font-semibold text-foreground mb-4 flex items-center">
              <Icon name="Flag" size={18} className="mr-2 text-success" />
              Milestones
            </h4>
            <div className="space-y-4">
              {learningPath?.milestones?.map((milestone, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-success/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-sm font-semibold text-success">{index + 1}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-medium text-foreground">{milestone?.title}</h5>
                      <span className="text-xs text-muted-foreground">{milestone?.timeframe}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{milestone?.description}</p>
                    <div className="space-y-1">
                      {milestone?.criteria?.map((criterion, idx) => (
                        <div key={idx} className="flex items-center text-xs text-muted-foreground">
                          <Icon name="CheckCircle2" size={12} className="mr-2 text-success" />
                          {criterion}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Actions */}
      <div className="p-6">
        <div className="flex flex-wrap gap-3">
          <Button iconName="Play" iconPosition="left">
            Start Learning
          </Button>
          <Button variant="outline" iconName="Bookmark" iconPosition="left">
            Save Path
          </Button>
          <Button variant="outline" iconName="Share" iconPosition="left">
            Share Path
          </Button>
          {!expanded && (
            <Button 
              variant="outline" 
              iconName="ChevronDown" 
              iconPosition="left"
              onClick={() => setExpanded(true)}
            >
              View Details
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default LearningPathCard;