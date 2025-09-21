import React from 'react';
import Icon from '../../../components/AppIcon';

const AssessmentHeader = ({ currentSection, totalSections, progress }) => {
  const sections = [
    { name: 'Skills & Strengths', icon: 'Target', color: 'text-blue-600' },
    { name: 'Interests & Values', icon: 'Heart', color: 'text-teal-600' },
    { name: 'Work Style', icon: 'Users', color: 'text-purple-600' },
    { name: 'Career Aspirations', icon: 'Compass', color: 'text-amber-600' }
  ];

  return (
    <div className="bg-white border-b border-gray-200 sticky top-16 z-30">
      <div className="max-w-4xl mx-auto px-6 py-6">
        {/* Header Title */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Career Assessment</h1>
          <p className="text-lg text-gray-600">Discover your professional potential through intelligent analysis</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Overall Progress</span>
            <span className="text-sm font-medium text-primary">{Math.round(progress)}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Section Navigation */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {sections?.map((section, index) => (
            <div
              key={section?.name}
              className={`flex items-center space-x-3 p-3 rounded-lg border-2 transition-all duration-200 ${
                index === currentSection
                  ? 'border-primary bg-primary/5'
                  : index < currentSection
                  ? 'border-green-200 bg-green-50' :'border-gray-200 bg-gray-50'
              }`}
            >
              <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                index === currentSection
                  ? 'bg-primary text-white'
                  : index < currentSection
                  ? 'bg-green-500 text-white' :'bg-gray-300 text-gray-600'
              }`}>
                {index < currentSection ? (
                  <Icon name="Check" size={16} strokeWidth={2.5} />
                ) : (
                  <Icon name={section?.icon} size={16} strokeWidth={2} />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium truncate ${
                  index === currentSection ? 'text-primary' : 
                  index < currentSection ? 'text-green-700' : 'text-gray-600'
                }`}>
                  {section?.name}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {index < currentSection ? 'Completed' : 
                   index === currentSection ? 'In Progress' : 'Pending'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AssessmentHeader;