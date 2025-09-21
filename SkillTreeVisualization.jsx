import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const SkillTreeVisualization = ({ skillTree, onSkillSelect }) => {
  const [selectedPath, setSelectedPath] = useState(null);

  const getSkillStatusColor = (status) => {
    switch (status) {
      case 'mastered': return 'bg-success border-success text-success-foreground';
      case 'in-progress': return 'bg-warning border-warning text-warning-foreground';
      case 'available': return 'bg-primary border-primary text-primary-foreground';
      case 'locked': return 'bg-muted border-border text-muted-foreground';
      default: return 'bg-surface border-border text-foreground';
    }
  };

  const getSkillIcon = (skill) => {
    const icons = {
      'HTML': 'Code',
      'CSS': 'Palette',
      'JavaScript': 'Zap',
      'React': 'Component',
      'Node.js': 'Server',
      'Database': 'Database',
      'API': 'Link',
      'Testing': 'CheckCircle',
      'Deployment': 'Upload',
      'Security': 'Shield'
    };
    return icons?.[skill?.name] || 'Circle';
  };

  const handleSkillClick = (skill) => {
    setSelectedPath(skill?.id);
    onSkillSelect(skill);
  };

  const renderSkillNode = (skill, level = 0) => {
    const isSelected = selectedPath === skill?.id;
    const canInteract = skill?.status !== 'locked';

    return (
      <div key={skill?.id} className="flex flex-col items-center">
        <div
          className={`relative w-16 h-16 rounded-full border-2 flex items-center justify-center cursor-pointer transform transition-all duration-300 hover:scale-110 ${
            getSkillStatusColor(skill?.status)
          } ${isSelected ? 'ring-4 ring-primary/30' : ''} ${
            !canInteract ? 'cursor-not-allowed opacity-60' : ''
          }`}
          onClick={() => canInteract && handleSkillClick(skill)}
        >
          <Icon 
            name={getSkillIcon(skill)} 
            size={24} 
            className={skill?.status === 'locked' ? 'text-muted-foreground' : ''}
          />
          
          {skill?.status === 'mastered' && (
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-success rounded-full flex items-center justify-center">
              <Icon name="Check" size={12} className="text-white" />
            </div>
          )}
          
          {skill?.status === 'in-progress' && (
            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2">
              <div className="w-8 bg-muted rounded-full h-1">
                <div 
                  className="h-1 bg-warning rounded-full transition-all duration-500"
                  style={{ width: `${skill?.progress || 0}%` }}
                />
              </div>
            </div>
          )}
        </div>
        <div className="mt-2 text-center">
          <p className="text-xs font-medium text-foreground">{skill?.name}</p>
          <p className="text-xs text-muted-foreground">{skill?.category}</p>
        </div>
        {skill?.prerequisites && skill?.prerequisites?.length > 0 && (
          <div className="mt-2 flex flex-wrap justify-center gap-1">
            {skill?.prerequisites?.map((prereq, index) => (
              <span 
                key={index}
                className="px-2 py-1 bg-surface text-xs text-muted-foreground rounded-md"
              >
                {prereq}
              </span>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderSkillLevel = (skills, level) => {
    return (
      <div className="flex justify-center items-center space-x-8 mb-8">
        {skills?.map(skill => renderSkillNode(skill, level))}
      </div>
    );
  };

  const renderConnections = () => {
    return (
      <div className="absolute inset-0 pointer-events-none">
        <svg className="w-full h-full">
          {skillTree?.connections?.map((connection, index) => (
            <line
              key={index}
              x1={connection?.from?.x}
              y1={connection?.from?.y}
              x2={connection?.to?.x}
              y2={connection?.to?.y}
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="4,4"
              className="text-border"
            />
          ))}
        </svg>
      </div>
    );
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-foreground">{skillTree?.title}</h3>
          <p className="text-sm text-muted-foreground mt-1">{skillTree?.description}</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-success rounded-full" />
            <span className="text-xs text-muted-foreground">Mastered</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-warning rounded-full" />
            <span className="text-xs text-muted-foreground">In Progress</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-primary rounded-full" />
            <span className="text-xs text-muted-foreground">Available</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-muted rounded-full" />
            <span className="text-xs text-muted-foreground">Locked</span>
          </div>
        </div>
      </div>
      <div className="relative overflow-x-auto">
        <div className="min-w-full">
          {skillTree?.levels?.map((level, index) => (
            <div key={index}>
              {index > 0 && (
                <div className="flex justify-center mb-4">
                  <Icon name="ChevronDown" size={20} className="text-muted-foreground" />
                </div>
              )}
              {renderSkillLevel(level?.skills, index)}
            </div>
          ))}
        </div>
        {renderConnections()}
      </div>
      <div className="mt-6 p-4 bg-surface rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-sm font-semibold text-foreground">Overall Progress</h4>
            <p className="text-xs text-muted-foreground mt-1">
              {skillTree?.completedSkills} of {skillTree?.totalSkills} skills mastered
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">
              {Math.round((skillTree?.completedSkills / skillTree?.totalSkills) * 100)}%
            </div>
            <div className="w-24 bg-muted rounded-full h-2 mt-1">
              <div 
                className="h-2 bg-primary rounded-full transition-all duration-500"
                style={{ width: `${(skillTree?.completedSkills / skillTree?.totalSkills) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillTreeVisualization;