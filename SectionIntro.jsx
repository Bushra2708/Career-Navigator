import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SectionIntro = ({ section, onStart, onSkip }) => {
  const getSectionColor = (sectionName) => {
    switch (sectionName) {
      case 'Skills & Strengths': return 'from-blue-500 to-blue-600';
      case 'Interests & Values': return 'from-teal-500 to-teal-600';
      case 'Work Style Preferences': return 'from-purple-500 to-purple-600';
      case 'Career Aspirations': return 'from-amber-500 to-amber-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getSectionIcon = (sectionName) => {
    switch (sectionName) {
      case 'Skills & Strengths': return 'Target';
      case 'Interests & Values': return 'Heart';
      case 'Work Style Preferences': return 'Users';
      case 'Career Aspirations': return 'Compass';
      default: return 'Circle';
    }
  };

  return (
    <div className="max-w-2xl mx-auto text-center">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
        {/* Section Header */}
        <div className={`bg-gradient-to-r ${getSectionColor(section?.name)} p-8 text-white`}>
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name={getSectionIcon(section?.name)} size={40} color="white" strokeWidth={2} />
          </div>
          <h2 className="text-3xl font-bold mb-2">{section?.name}</h2>
          <p className="text-white/90 text-lg">{section?.subtitle}</p>
        </div>

        {/* Section Content */}
        <div className="p-8">
          <div className="mb-8">
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              {section?.description}
            </p>

            {/* What to Expect */}
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
                <Icon name="Info" size={20} className="mr-2 text-blue-600" />
                What to Expect
              </h3>
              <ul className="space-y-3">
                {section?.expectations?.map((expectation, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <Icon name="Check" size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{expectation}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Section Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">{section?.questionCount}</div>
                <div className="text-sm text-blue-700">Questions</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{section?.estimatedTime}</div>
                <div className="text-sm text-green-700">Minutes</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">{section?.insightCount}</div>
                <div className="text-sm text-purple-700">Insights</div>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Icon name="Lightbulb" size={20} className="text-amber-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-amber-800 mb-1">Pro Tip</h4>
                  <p className="text-amber-700 text-sm">{section?.tip}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              variant="default"
              size="lg"
              fullWidth
              onClick={onStart}
              iconName="Play"
              iconPosition="left"
              className="sm:flex-1"
            >
              Start {section?.name}
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={onSkip}
              iconName="SkipForward"
              iconPosition="left"
              className="sm:w-auto"
            >
              Skip Section
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionIntro;