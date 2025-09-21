import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const SuccessStoryModal = ({ story, isOpen, onClose }) => {
  if (!isOpen || !story) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full overflow-hidden">
              <Image
                src={story?.avatar}
                alt={story?.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">{story?.name}</h2>
              <p className="text-gray-600">{story?.currentRole} at {story?.company}</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" iconName="X" onClick={onClose} />
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          {/* Journey Overview */}
          <div className="mb-8">
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Icon name="MapPin" size={16} />
                <span>{story?.location}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Icon name="Calendar" size={16} />
                <span>Journey: {story?.journeyDuration}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Icon name="TrendingUp" size={16} />
                <span>Salary increase: {story?.salaryIncrease}</span>
              </div>
            </div>
            <blockquote className="text-lg text-gray-700 italic border-l-4 border-primary pl-4">
              "{story?.quote}"
            </blockquote>
          </div>

          {/* Career Timeline */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Career Timeline</h3>
            <div className="space-y-6">
              {story?.timeline?.map((milestone, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon name="CheckCircle" size={20} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{milestone?.role}</h4>
                      <span className="text-sm text-gray-500">{milestone?.date}</span>
                    </div>
                    <p className="text-gray-600 mb-2">{milestone?.company}</p>
                    <p className="text-sm text-gray-700 mb-3">{milestone?.description}</p>
                    
                    {/* Key Achievements */}
                    {milestone?.achievements && (
                      <div className="mb-3">
                        <h5 className="text-sm font-medium text-gray-900 mb-2">Key Achievements:</h5>
                        <ul className="space-y-1">
                          {milestone?.achievements?.map((achievement, achIndex) => (
                            <li key={achIndex} className="text-sm text-gray-600 flex items-start">
                              <Icon name="ArrowRight" size={14} className="mr-2 mt-0.5 text-primary flex-shrink-0" />
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    {/* Skills Gained */}
                    {milestone?.skillsGained && (
                      <div className="flex flex-wrap gap-2">
                        {milestone?.skillsGained?.map((skill, skillIndex) => (
                          <span key={skillIndex} className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-emerald-100 text-emerald-800">
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Challenges and Solutions */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Challenges & Solutions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {story?.challenges?.map((challenge, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-start space-x-3 mb-3">
                    <Icon name="AlertTriangle" size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{challenge?.challenge}</h4>
                      <p className="text-sm text-gray-600">{challenge?.description}</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Icon name="Lightbulb" size={20} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-medium text-gray-900 mb-1">Solution:</h5>
                      <p className="text-sm text-gray-700">{challenge?.solution}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Advice Section */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Advice for Others</h3>
            <div className="bg-blue-50 rounded-lg p-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={story?.avatar}
                    alt={story?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-gray-700 mb-4">{story?.advice}</p>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900">Top 3 Tips:</h4>
                    <ul className="space-y-1">
                      {story?.topTips?.map((tip, index) => (
                        <li key={index} className="text-sm text-gray-700 flex items-start">
                          <span className="font-semibold text-primary mr-2">{index + 1}.</span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Resources Used */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Resources That Helped</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {story?.resources?.map((resource, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <Icon name={resource?.icon} size={20} className="text-primary" />
                  <div>
                    <h4 className="font-medium text-gray-900">{resource?.name}</h4>
                    <p className="text-sm text-gray-600">{resource?.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Connect with {story?.name}</h3>
            <div className="flex items-center space-x-4">
              {story?.socialLinks?.map((link, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  iconName={link?.platform === 'linkedin' ? 'Linkedin' : 'Mail'}
                  iconPosition="left"
                >
                  {link?.platform === 'linkedin' ? 'LinkedIn' : 'Email'}
                </Button>
              ))}
            </div>
            <p className="text-sm text-gray-600 mt-3">
              {story?.name} is open to mentoring others on similar career transitions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessStoryModal;