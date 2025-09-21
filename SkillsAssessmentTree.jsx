import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SkillsAssessmentTree = () => {
  const [selectedCategory, setSelectedCategory] = useState('technical');
  const [expandedSkills, setExpandedSkills] = useState(new Set());

  const skillCategories = {
    technical: {
      name: 'Technical Skills',
      icon: 'Code',
      color: '#1E3A8A',
      skills: [
        {
          id: 1,
          name: 'Programming Languages',
          level: 85,
          status: 'strength',
          subSkills: [
            { name: 'JavaScript', level: 90, experience: '3+ years' },
            { name: 'Python', level: 80, experience: '2+ years' },
            { name: 'Java', level: 75, experience: '1+ years' }
          ],
          recommendations: ['Advanced React patterns', 'Node.js backend development']
        },
        {
          id: 2,
          name: 'Database Management',
          level: 72,
          status: 'developing',
          subSkills: [
            { name: 'SQL', level: 75, experience: '2+ years' },
            { name: 'MongoDB', level: 65, experience: '1+ years' },
            { name: 'Redis', level: 45, experience: '6+ months' }
          ],
          recommendations: ['Database optimization', 'NoSQL advanced concepts']
        },
        {
          id: 3,
          name: 'Cloud Technologies',
          level: 58,
          status: 'opportunity',
          subSkills: [
            { name: 'AWS', level: 60, experience: '1+ years' },
            { name: 'Docker', level: 55, experience: '6+ months' },
            { name: 'Kubernetes', level: 35, experience: '3+ months' }
          ],
          recommendations: ['AWS certification', 'Container orchestration']
        }
      ]
    },
    soft: {
      name: 'Soft Skills',
      icon: 'Users',
      color: '#059669',
      skills: [
        {
          id: 4,
          name: 'Communication',
          level: 88,
          status: 'strength',
          subSkills: [
            { name: 'Written Communication', level: 90, experience: 'Excellent' },
            { name: 'Presentation Skills', level: 85, experience: 'Very Good' },
            { name: 'Active Listening', level: 80, experience: 'Good' }
          ],
          recommendations: ['Public speaking workshops', 'Technical writing courses']
        },
        {
          id: 5,
          name: 'Leadership',
          level: 76,
          status: 'developing',
          subSkills: [
            { name: 'Team Management', level: 75, experience: 'Good' },
            { name: 'Conflict Resolution', level: 70, experience: 'Developing' },
            { name: 'Mentoring', level: 80, experience: 'Very Good' }
          ],
          recommendations: ['Leadership certification', 'Management training']
        },
        {
          id: 6,
          name: 'Problem Solving',
          level: 92,
          status: 'strength',
          subSkills: [
            { name: 'Analytical Thinking', level: 95, experience: 'Excellent' },
            { name: 'Creative Solutions', level: 88, experience: 'Very Good' },
            { name: 'Decision Making', level: 85, experience: 'Very Good' }
          ],
          recommendations: ['Advanced problem-solving frameworks', 'Design thinking']
        }
      ]
    },
    industry: {
      name: 'Industry Knowledge',
      icon: 'Building',
      color: '#D97706',
      skills: [
        {
          id: 7,
          name: 'Software Development',
          level: 82,
          status: 'strength',
          subSkills: [
            { name: 'Agile Methodologies', level: 85, experience: '2+ years' },
            { name: 'DevOps Practices', level: 70, experience: '1+ years' },
            { name: 'Testing Strategies', level: 75, experience: '2+ years' }
          ],
          recommendations: ['Scrum Master certification', 'Advanced DevOps']
        },
        {
          id: 8,
          name: 'Product Management',
          level: 64,
          status: 'opportunity',
          subSkills: [
            { name: 'Market Research', level: 60, experience: 'Basic' },
            { name: 'User Experience', level: 70, experience: 'Developing' },
            { name: 'Strategy Planning', level: 55, experience: 'Basic' }
          ],
          recommendations: ['Product management bootcamp', 'UX design principles']
        }
      ]
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'strength': return 'text-success';
      case 'developing': return 'text-warning';
      case 'opportunity': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case 'strength': return 'bg-success/10';
      case 'developing': return 'bg-warning/10';
      case 'opportunity': return 'bg-error/10';
      default: return 'bg-muted/10';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'strength': return 'TrendingUp';
      case 'developing': return 'Clock';
      case 'opportunity': return 'Target';
      default: return 'Circle';
    }
  };

  const toggleSkillExpansion = (skillId) => {
    const newExpanded = new Set(expandedSkills);
    if (newExpanded?.has(skillId)) {
      newExpanded?.delete(skillId);
    } else {
      newExpanded?.add(skillId);
    }
    setExpandedSkills(newExpanded);
  };

  const currentCategory = skillCategories?.[selectedCategory];

  return (
    <div className="bg-card rounded-xl p-6 border border-border">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Skills Assessment Tree</h3>
          <p className="text-sm text-muted-foreground">Your competency map with development pathways</p>
        </div>
        <Button variant="outline" size="sm" iconName="Download">
          Export Report
        </Button>
      </div>
      {/* Category Tabs */}
      <div className="flex space-x-1 mb-6 bg-surface rounded-lg p-1">
        {Object.entries(skillCategories)?.map(([key, category]) => (
          <button
            key={key}
            onClick={() => setSelectedCategory(key)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 flex-1 justify-center ${
              selectedCategory === key
                ? 'bg-white text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name={category?.icon} size={16} />
            <span>{category?.name}</span>
          </button>
        ))}
      </div>
      {/* Skills Tree */}
      <div className="space-y-4">
        {currentCategory?.skills?.map((skill) => (
          <div key={skill?.id} className="border border-border rounded-lg overflow-hidden">
            <div
              className="p-4 cursor-pointer hover:bg-surface-hover transition-colors"
              onClick={() => toggleSkillExpansion(skill?.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`w-3 h-3 rounded-full ${getStatusBg(skill?.status)}`}>
                    <Icon 
                      name={getStatusIcon(skill?.status)} 
                      size={12} 
                      className={`${getStatusColor(skill?.status)} m-0.5`}
                    />
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-foreground">{skill?.name}</h4>
                    <div className="flex items-center space-x-3 mt-1">
                      <div className="flex items-center space-x-2">
                        <div className="w-24 h-2 bg-surface rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all duration-300 ${
                              skill?.status === 'strength' ? 'bg-success' :
                              skill?.status === 'developing' ? 'bg-warning' : 'bg-error'
                            }`}
                            style={{ width: `${skill?.level}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-foreground">{skill?.level}%</span>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${getStatusBg(skill?.status)} ${getStatusColor(skill?.status)}`}>
                        {skill?.status?.charAt(0)?.toUpperCase() + skill?.status?.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>
                
                <Icon 
                  name={expandedSkills?.has(skill?.id) ? "ChevronUp" : "ChevronDown"} 
                  size={20} 
                  className="text-muted-foreground"
                />
              </div>
            </div>

            {expandedSkills?.has(skill?.id) && (
              <div className="px-4 pb-4 bg-surface/50">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-medium text-foreground mb-3">Sub-Skills Breakdown</h5>
                    <div className="space-y-3">
                      {skill?.subSkills?.map((subSkill, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm text-foreground">{subSkill?.name}</span>
                              <span className="text-xs text-muted-foreground">{subSkill?.level}%</span>
                            </div>
                            <div className="w-full h-1.5 bg-border rounded-full overflow-hidden">
                              <div
                                className="h-full bg-primary transition-all duration-300"
                                style={{ width: `${subSkill?.level}%` }}
                              />
                            </div>
                            <span className="text-xs text-muted-foreground mt-1">{subSkill?.experience}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h5 className="font-medium text-foreground mb-3">Development Recommendations</h5>
                    <ul className="space-y-2">
                      {skill?.recommendations?.map((rec, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm text-muted-foreground">
                          <Icon name="ArrowRight" size={14} className="text-primary flex-shrink-0 mt-0.5" />
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="mt-4 flex space-x-2">
                      <Button variant="default" size="sm" iconName="BookOpen">
                        Start Learning
                      </Button>
                      <Button variant="outline" size="sm" iconName="Target">
                        Set Goal
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Summary Stats */}
      <div className="mt-6 grid grid-cols-3 gap-4 p-4 bg-surface rounded-lg">
        <div className="text-center">
          <div className="text-2xl font-bold text-success mb-1">
            {currentCategory?.skills?.filter(s => s?.status === 'strength')?.length}
          </div>
          <div className="text-xs text-muted-foreground">Strengths</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-warning mb-1">
            {currentCategory?.skills?.filter(s => s?.status === 'developing')?.length}
          </div>
          <div className="text-xs text-muted-foreground">Developing</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-error mb-1">
            {currentCategory?.skills?.filter(s => s?.status === 'opportunity')?.length}
          </div>
          <div className="text-xs text-muted-foreground">Opportunities</div>
        </div>
      </div>
    </div>
  );
};

export default SkillsAssessmentTree;