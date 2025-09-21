import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PathwayVisualization = ({ pathway, onClose }) => {
  const [selectedStep, setSelectedStep] = useState(null);
  const [viewMode, setViewMode] = useState('timeline'); // timeline, flowchart

  if (!pathway) return null;

  const getStepColor = (index) => {
    const colors = [
      'bg-blue-500',
      'bg-emerald-500',
      'bg-amber-500',
      'bg-purple-500',
      'bg-pink-500',
      'bg-teal-500'
    ];
    return colors?.[index % colors?.length];
  };

  const getConnectionLine = (index, total) => {
    if (index === total - 1) return null;
    return (
      <div className="flex items-center justify-center py-4">
        <div className="w-px h-12 bg-gray-300 relative">
          <Icon name="ArrowDown" size={16} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-gray-400" />
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{pathway?.title}</h2>
            <p className="text-gray-600 mt-1">Interactive pathway visualization</p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="flex items-center bg-gray-100 rounded-lg p-1">
              <Button
                variant={viewMode === 'timeline' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('timeline')}
                className="text-xs"
              >
                Timeline
              </Button>
              <Button
                variant={viewMode === 'flowchart' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('flowchart')}
                className="text-xs"
              >
                Flowchart
              </Button>
            </div>
            <Button variant="ghost" size="sm" iconName="X" onClick={onClose} />
          </div>
        </div>

        {/* Content */}
        <div className="flex h-[calc(90vh-120px)]">
          {/* Main Visualization */}
          <div className="flex-1 p-6 overflow-y-auto">
            {viewMode === 'timeline' ? (
              <div className="max-w-4xl mx-auto">
                {/* Timeline Header */}
                <div className="text-center mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Career Progression Timeline</h3>
                  <p className="text-gray-600">Total journey: {pathway?.averageTime} • Success rate: {pathway?.successRate}%</p>
                </div>

                {/* Timeline Steps */}
                <div className="relative">
                  {pathway?.steps?.map((step, index) => (
                    <div key={index}>
                      <div 
                        className={`flex items-start space-x-6 cursor-pointer transition-all duration-200 ${
                          selectedStep === index ? 'bg-blue-50 rounded-lg p-4 -m-4' : 'hover:bg-gray-50 rounded-lg p-4 -m-4'
                        }`}
                        onClick={() => setSelectedStep(selectedStep === index ? null : index)}
                      >
                        {/* Step Number */}
                        <div className={`flex-shrink-0 w-12 h-12 ${getStepColor(index)} rounded-full flex items-center justify-center text-white font-bold`}>
                          {index + 1}
                        </div>

                        {/* Step Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="text-lg font-semibold text-gray-900">{step?.role}</h4>
                            <div className="flex items-center space-x-4 text-sm text-gray-600">
                              <span className="flex items-center">
                                <Icon name="Clock" size={16} className="mr-1" />
                                {step?.timeMonths} months
                              </span>
                              <span className="flex items-center">
                                <Icon name="DollarSign" size={16} className="mr-1" />
                                {step?.salaryRange}
                              </span>
                            </div>
                          </div>
                          
                          <p className="text-gray-600 mb-3">{step?.description}</p>
                          
                          {/* Skills Preview */}
                          <div className="flex flex-wrap gap-2 mb-3">
                            {step?.skills?.slice(0, 4)?.map((skill, skillIndex) => (
                              <span key={skillIndex} className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800">
                                {skill}
                              </span>
                            ))}
                            {step?.skills?.length > 4 && (
                              <span className="text-xs text-gray-500">+{step?.skills?.length - 4} more</span>
                            )}
                          </div>

                          {/* Expanded Details */}
                          {selectedStep === index && (
                            <div className="mt-4 pt-4 border-t border-gray-200">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Responsibilities */}
                                <div>
                                  <h5 className="font-semibold text-gray-900 mb-2">Key Responsibilities</h5>
                                  <ul className="space-y-1">
                                    {step?.responsibilities?.map((resp, respIndex) => (
                                      <li key={respIndex} className="text-sm text-gray-600 flex items-start">
                                        <Icon name="ArrowRight" size={14} className="mr-2 mt-0.5 text-primary flex-shrink-0" />
                                        {resp}
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                {/* Learning Path */}
                                <div>
                                  <h5 className="font-semibold text-gray-900 mb-2">Learning Requirements</h5>
                                  <ul className="space-y-1">
                                    {step?.learningPath?.map((learning, learnIndex) => (
                                      <li key={learnIndex} className="text-sm text-gray-600 flex items-start">
                                        <Icon name="BookOpen" size={14} className="mr-2 mt-0.5 text-emerald-600 flex-shrink-0" />
                                        {learning}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>

                              {/* Action Buttons */}
                              <div className="flex items-center space-x-3 mt-4">
                                <Button variant="outline" size="sm" iconName="BookmarkPlus">
                                  Save Step
                                </Button>
                                <Button variant="outline" size="sm" iconName="ExternalLink">
                                  View Resources
                                </Button>
                                <Button variant="outline" size="sm" iconName="Users">
                                  Find Mentors
                                </Button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      {getConnectionLine(index, pathway?.steps?.length)}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              /* Flowchart View */
              (<div className="max-w-6xl mx-auto">
                <div className="text-center mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Career Pathway Flowchart</h3>
                  <p className="text-gray-600">Interactive pathway with decision points and alternatives</p>
                </div>
                {/* Flowchart Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {pathway?.steps?.map((step, index) => (
                    <div key={index} className="relative">
                      {/* Connection Lines */}
                      {index < pathway?.steps?.length - 1 && (
                        <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-gray-300 z-0">
                          <Icon name="ArrowRight" size={16} className="absolute top-1/2 right-0 transform -translate-y-1/2 text-gray-400" />
                        </div>
                      )}

                      {/* Step Card */}
                      <div 
                        className={`relative z-10 bg-white border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                          selectedStep === index 
                            ? 'border-primary shadow-lg scale-105' 
                            : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
                        }`}
                        onClick={() => setSelectedStep(selectedStep === index ? null : index)}
                      >
                        <div className={`w-8 h-8 ${getStepColor(index)} rounded-full flex items-center justify-center text-white font-bold text-sm mb-3`}>
                          {index + 1}
                        </div>
                        
                        <h4 className="font-semibold text-gray-900 mb-2">{step?.role}</h4>
                        <p className="text-sm text-gray-600 mb-3">{step?.description}</p>
                        
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>{step?.timeMonths}mo</span>
                          <span>{step?.salaryRange}</span>
                        </div>

                        {/* Expanded Content */}
                        {selectedStep === index && (
                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <div className="space-y-3">
                              <div>
                                <h5 className="text-sm font-semibold text-gray-900 mb-1">Skills Needed</h5>
                                <div className="flex flex-wrap gap-1">
                                  {step?.skills?.slice(0, 3)?.map((skill, skillIndex) => (
                                    <span key={skillIndex} className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800">
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              
                              <Button variant="outline" size="sm" fullWidth iconName="ArrowRight">
                                Start This Step
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>)
            )}
          </div>

          {/* Side Panel */}
          <div className="w-80 bg-gray-50 border-l border-gray-200 p-6 overflow-y-auto">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Pathway Details</h3>
            
            {/* Quick Stats */}
            <div className="space-y-4 mb-6">
              <div className="bg-white rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Total Timeline</span>
                  <span className="font-semibold text-primary">{pathway?.averageTime}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Success Rate</span>
                  <span className="font-semibold text-emerald-600">{pathway?.successRate}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-emerald-500 h-2 rounded-full" style={{ width: `${pathway?.successRate}%` }}></div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button variant="default" fullWidth iconName="Play">
                Start This Pathway
              </Button>
              <Button variant="outline" fullWidth iconName="BookmarkPlus">
                Bookmark Pathway
              </Button>
              <Button variant="outline" fullWidth iconName="Share">
                Share Pathway
              </Button>
              <Button variant="outline" fullWidth iconName="Download">
                Export as PDF
              </Button>
            </div>

            {/* Related Pathways */}
            <div className="mt-8">
              <h4 className="font-semibold text-gray-900 mb-3">Similar Pathways</h4>
              <div className="space-y-2">
                {['Data Scientist Path', 'ML Engineer Track', 'AI Researcher Route']?.map((related, index) => (
                  <div key={index} className="bg-white rounded-lg p-3 cursor-pointer hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-900">{related}</span>
                      <Icon name="ArrowRight" size={16} className="text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PathwayVisualization;