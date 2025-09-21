import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CareerComparisonTool = () => {
  const [selectedCareers, setSelectedCareers] = useState(['software-engineer', 'data-scientist']);
  const [comparisonView, setComparisonView] = useState('overview');

  const availableCareers = [
    {
      id: 'software-engineer',
      title: 'Software Engineer',
      compatibility: 92,
      icon: 'Code',
      color: '#1E3A8A'
    },
    {
      id: 'data-scientist',
      title: 'Data Scientist',
      compatibility: 88,
      icon: 'BarChart3',
      color: '#059669'
    },
    {
      id: 'product-manager',
      title: 'Product Manager',
      compatibility: 84,
      icon: 'Target',
      color: '#D97706'
    },
    {
      id: 'ux-researcher',
      title: 'UX Researcher',
      compatibility: 81,
      icon: 'Users',
      color: '#7C3AED'
    },
    {
      id: 'devops-engineer',
      title: 'DevOps Engineer',
      compatibility: 79,
      icon: 'Settings',
      color: '#DC2626'
    }
  ];

  const careerDetails = {
    'software-engineer': {
      title: 'Software Engineer',
      salaryRange: '$95,000 - $140,000',
      growthRate: '+15%',
      jobSecurity: 'High',
      workLifeBalance: 'Good',
      remoteOptions: 'Excellent',
      learningCurve: 'Moderate',
      skills: ['JavaScript', 'React', 'Node.js', 'Python', 'Git'],
      pros: [
        'High demand in job market',
        'Excellent remote work opportunities',
        'Continuous learning and growth',
        'Good salary progression'
      ],
      cons: [
        'Can be mentally demanding',
        'Technology changes rapidly',
        'Potential for long hours during deadlines'
      ],
      dailyTasks: [
        'Write and review code',
        'Debug and troubleshoot issues',
        'Collaborate with team members',
        'Participate in planning meetings'
      ]
    },
    'data-scientist': {
      title: 'Data Scientist',
      salaryRange: '$110,000 - $160,000',
      growthRate: '+22%',
      jobSecurity: 'Very High',
      workLifeBalance: 'Good',
      remoteOptions: 'Good',
      learningCurve: 'Steep',
      skills: ['Python', 'SQL', 'Machine Learning', 'Statistics', 'Tableau'],
      pros: [
        'Very high growth potential',
        'Intellectually stimulating work',
        'High impact on business decisions',
        'Excellent salary potential'
      ],
      cons: [
        'Requires strong mathematical background',
        'Can involve repetitive data cleaning',
        'Results may take time to materialize'
      ],
      dailyTasks: [
        'Analyze complex datasets',
        'Build predictive models',
        'Create data visualizations',
        'Present findings to stakeholders'
      ]
    },
    'product-manager': {
      title: 'Product Manager',
      salaryRange: '$85,000 - $125,000',
      growthRate: '+18%',
      jobSecurity: 'High',
      workLifeBalance: 'Moderate',
      remoteOptions: 'Good',
      learningCurve: 'Moderate',
      skills: ['Strategy', 'Analytics', 'Communication', 'Project Management', 'UX'],
      pros: [
        'High impact on product direction',
        'Diverse and engaging work',
        'Strong career progression',
        'Cross-functional collaboration'
      ],
      cons: [
        'High responsibility and pressure',
        'Balancing multiple stakeholder needs',
        'Success depends on team execution'
      ],
      dailyTasks: [
        'Define product requirements',
        'Coordinate with development teams',
        'Analyze user feedback and metrics',
        'Present to leadership and stakeholders'
      ]
    }
  };

  const comparisonMetrics = [
    { key: 'salaryRange', label: 'Salary Range', icon: 'DollarSign' },
    { key: 'growthRate', label: 'Growth Rate', icon: 'TrendingUp' },
    { key: 'jobSecurity', label: 'Job Security', icon: 'Shield' },
    { key: 'workLifeBalance', label: 'Work-Life Balance', icon: 'Scale' },
    { key: 'remoteOptions', label: 'Remote Options', icon: 'Home' },
    { key: 'learningCurve', label: 'Learning Curve', icon: 'BookOpen' }
  ];

  const handleCareerToggle = (careerId) => {
    if (selectedCareers?.includes(careerId)) {
      if (selectedCareers?.length > 1) {
        setSelectedCareers(selectedCareers?.filter(id => id !== careerId));
      }
    } else if (selectedCareers?.length < 3) {
      setSelectedCareers([...selectedCareers, careerId]);
    }
  };

  const getSelectedCareerDetails = () => {
    return selectedCareers?.map(id => ({
      id,
      ...availableCareers?.find(career => career?.id === id),
      details: careerDetails?.[id]
    }));
  };

  return (
    <div className="bg-card rounded-xl p-6 border border-border">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Career Comparison Tool</h3>
          <p className="text-sm text-muted-foreground">Compare up to 3 career paths side by side</p>
        </div>
        <Button variant="outline" size="sm" iconName="Download">
          Export Comparison
        </Button>
      </div>
      {/* Career Selection */}
      <div className="mb-6">
        <h4 className="font-medium text-foreground mb-3">Select Careers to Compare</h4>
        <div className="flex flex-wrap gap-2">
          {availableCareers?.map((career) => (
            <button
              key={career?.id}
              onClick={() => handleCareerToggle(career?.id)}
              disabled={!selectedCareers?.includes(career?.id) && selectedCareers?.length >= 3}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                selectedCareers?.includes(career?.id)
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-surface text-muted-foreground hover:text-foreground hover:bg-surface-hover disabled:opacity-50 disabled:cursor-not-allowed'
              }`}
            >
              <Icon name={career?.icon} size={16} />
              <span>{career?.title}</span>
              <span className="text-xs opacity-75">({career?.compatibility}%)</span>
            </button>
          ))}
        </div>
      </div>
      {/* Comparison View Toggle */}
      <div className="flex space-x-1 mb-6 bg-surface rounded-lg p-1">
        {[
          { key: 'overview', label: 'Overview', icon: 'Eye' },
          { key: 'detailed', label: 'Detailed', icon: 'List' },
          { key: 'pros-cons', label: 'Pros & Cons', icon: 'Scale' }
        ]?.map((view) => (
          <button
            key={view?.key}
            onClick={() => setComparisonView(view?.key)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 flex-1 justify-center ${
              comparisonView === view?.key
                ? 'bg-white text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name={view?.icon} size={16} />
            <span>{view?.label}</span>
          </button>
        ))}
      </div>
      {/* Comparison Content */}
      <div className="space-y-6">
        {comparisonView === 'overview' && (
          <div className="grid gap-6">
            {/* Compatibility Comparison */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {getSelectedCareerDetails()?.map((career) => (
                <div key={career?.id} className="text-center p-4 bg-surface rounded-lg">
                  <div 
                    className="w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `${career?.color}15` }}
                  >
                    <Icon name={career?.icon} size={32} color={career?.color} />
                  </div>
                  <h4 className="font-semibold text-foreground mb-2">{career?.title}</h4>
                  <div className="text-2xl font-bold text-primary mb-1">{career?.compatibility}%</div>
                  <div className="text-xs text-muted-foreground">Compatibility</div>
                </div>
              ))}
            </div>

            {/* Key Metrics Comparison */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-medium text-foreground">Metric</th>
                    {getSelectedCareerDetails()?.map((career) => (
                      <th key={career?.id} className="text-center py-3 px-4 font-medium text-foreground">
                        {career?.title}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisonMetrics?.map((metric) => (
                    <tr key={metric?.key} className="border-b border-border/50">
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <Icon name={metric?.icon} size={16} className="text-muted-foreground" />
                          <span className="text-sm text-foreground">{metric?.label}</span>
                        </div>
                      </td>
                      {getSelectedCareerDetails()?.map((career) => (
                        <td key={career?.id} className="py-3 px-4 text-center text-sm text-muted-foreground">
                          {career?.details?.[metric?.key] || 'N/A'}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {comparisonView === 'detailed' && (
          <div className="grid gap-6">
            {getSelectedCareerDetails()?.map((career) => (
              <div key={career?.id} className="border border-border rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-4">
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${career?.color}15` }}
                  >
                    <Icon name={career?.icon} size={20} color={career?.color} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{career?.title}</h4>
                    <div className="text-sm text-muted-foreground">{career?.compatibility}% compatibility</div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="font-medium text-foreground mb-2">Required Skills</h5>
                    <div className="flex flex-wrap gap-1">
                      {career?.details?.skills?.map((skill, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-surface text-xs text-foreground rounded border border-border"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h5 className="font-medium text-foreground mb-2">Daily Tasks</h5>
                    <ul className="space-y-1">
                      {career?.details?.dailyTasks?.slice(0, 3)?.map((task, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm text-muted-foreground">
                          <Icon name="ArrowRight" size={14} className="text-primary flex-shrink-0 mt-0.5" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {comparisonView === 'pros-cons' && (
          <div className="grid gap-6">
            {getSelectedCareerDetails()?.map((career) => (
              <div key={career?.id} className="border border-border rounded-lg p-4">
                <div className="flex items-center space-x-3 mb-4">
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${career?.color}15` }}
                  >
                    <Icon name={career?.icon} size={20} color={career?.color} />
                  </div>
                  <h4 className="font-semibold text-foreground">{career?.title}</h4>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-medium text-foreground mb-3 flex items-center space-x-2">
                      <Icon name="ThumbsUp" size={16} className="text-success" />
                      <span>Pros</span>
                    </h5>
                    <ul className="space-y-2">
                      {career?.details?.pros?.map((pro, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm text-muted-foreground">
                          <Icon name="Plus" size={14} className="text-success flex-shrink-0 mt-0.5" />
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h5 className="font-medium text-foreground mb-3 flex items-center space-x-2">
                      <Icon name="ThumbsDown" size={16} className="text-error" />
                      <span>Cons</span>
                    </h5>
                    <ul className="space-y-2">
                      {career?.details?.cons?.map((con, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm text-muted-foreground">
                          <Icon name="Minus" size={14} className="text-error flex-shrink-0 mt-0.5" />
                          <span>{con}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Action Buttons */}
      <div className="mt-6 flex flex-wrap gap-3">
        <Button variant="default" iconName="BookOpen">
          Explore Selected Careers
        </Button>
        <Button variant="outline" iconName="Share">
          Share Comparison
        </Button>
        <Button variant="ghost" iconName="RefreshCw">
          Reset Selection
        </Button>
      </div>
    </div>
  );
};

export default CareerComparisonTool;