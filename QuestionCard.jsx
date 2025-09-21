import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuestionCard = ({ question, onAnswer, onNext, onPrevious, canGoNext, canGoPrevious, questionNumber, totalQuestions }) => {
  const [selectedAnswer, setSelectedAnswer] = useState(question?.answer || null);
  const [draggedItems, setDraggedItems] = useState(question?.answer || []);

  const handleAnswerSelect = (answer) => {
    setSelectedAnswer(answer);
    onAnswer(answer);
  };

  const handleSliderChange = (value) => {
    setSelectedAnswer(value);
    onAnswer(value);
  };

  const handleDragEnd = (result) => {
    if (!result?.destination) return;

    const items = Array.from(draggedItems);
    const [reorderedItem] = items?.splice(result?.source?.index, 1);
    items?.splice(result?.destination?.index, 0, reorderedItem);

    setDraggedItems(items);
    onAnswer(items);
  };

  const renderQuestionContent = () => {
    switch (question?.type) {
      case 'multiple-choice':
        return (
          <div className="space-y-3">
            {question?.options?.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(option?.value)}
                className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 hover:border-primary/50 ${
                  selectedAnswer === option?.value
                    ? 'border-primary bg-primary/5 text-primary' :'border-gray-200 bg-white hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    selectedAnswer === option?.value
                      ? 'border-primary bg-primary' :'border-gray-300'
                  }`}>
                    {selectedAnswer === option?.value && (
                      <div className="w-2 h-2 bg-white rounded-full" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{option?.label}</p>
                    {option?.description && (
                      <p className="text-sm text-gray-600 mt-1">{option?.description}</p>
                    )}
                  </div>
                  {option?.icon && (
                    <Icon name={option?.icon} size={20} className="text-gray-400" />
                  )}
                </div>
              </button>
            ))}
          </div>
        );

      case 'slider':
        return (
          <div className="space-y-6">
            <div className="flex justify-between text-sm text-gray-600">
              <span>{question?.scale?.min?.label}</span>
              <span>{question?.scale?.max?.label}</span>
            </div>
            <div className="relative">
              <input
                type="range"
                min={question?.scale?.min?.value}
                max={question?.scale?.max?.value}
                value={selectedAnswer || question?.scale?.min?.value}
                onChange={(e) => handleSliderChange(parseInt(e?.target?.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                {Array.from({ length: question?.scale?.max?.value - question?.scale?.min?.value + 1 }, (_, i) => (
                  <span key={i}>{question?.scale?.min?.value + i}</span>
                ))}
              </div>
            </div>
            <div className="text-center">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary/10 text-primary">
                Current: {selectedAnswer || question?.scale?.min?.value}
              </span>
            </div>
          </div>
        );

      case 'ranking':
        return (
          <div className="space-y-3">
            <p className="text-sm text-gray-600 mb-4">Drag to reorder by importance (most important at top)</p>
            {(draggedItems?.length > 0 ? draggedItems : question?.items)?.map((item, index) => (
              <div
                key={item?.id}
                className="flex items-center space-x-3 p-4 bg-white border-2 border-gray-200 rounded-lg cursor-move hover:border-primary/50 transition-colors"
                draggable
              >
                <Icon name="GripVertical" size={16} className="text-gray-400" />
                <div className="flex items-center justify-center w-6 h-6 bg-primary text-white text-sm font-medium rounded-full">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-medium">{item?.label}</p>
                  {item?.description && (
                    <p className="text-sm text-gray-600">{item?.description}</p>
                  )}
                </div>
                {item?.icon && (
                  <Icon name={item?.icon} size={20} className="text-gray-400" />
                )}
              </div>
            ))}
          </div>
        );

      case 'scenario':
        return (
          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <div className="flex items-start space-x-3">
                <Icon name="Lightbulb" size={20} className="text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-medium text-blue-900 mb-2">Scenario</h4>
                  <p className="text-blue-800">{question?.scenario}</p>
                </div>
              </div>
            </div>
            {question?.options?.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(option?.value)}
                className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 hover:border-primary/50 ${
                  selectedAnswer === option?.value
                    ? 'border-primary bg-primary/5' :'border-gray-200 bg-white hover:bg-gray-50'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 ${
                    selectedAnswer === option?.value
                      ? 'border-primary bg-primary' :'border-gray-300'
                  }`}>
                    {selectedAnswer === option?.value && (
                      <div className="w-2 h-2 bg-white rounded-full" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium mb-1">{option?.label}</p>
                    <p className="text-sm text-gray-600">{option?.description}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      {/* Question Header */}
      <div className="bg-gradient-to-r from-primary/5 to-secondary/5 px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-primary">
            Question {questionNumber} of {totalQuestions}
          </span>
          <div className="flex items-center space-x-2">
            {question?.category && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-secondary/10 text-secondary">
                <Icon name={question?.categoryIcon} size={12} className="mr-1" />
                {question?.category}
              </span>
            )}
          </div>
        </div>
        <h3 className="text-xl font-semibold text-gray-900">{question?.title}</h3>
        {question?.subtitle && (
          <p className="text-gray-600 mt-1">{question?.subtitle}</p>
        )}
      </div>
      {/* Question Content */}
      <div className="p-6">
        {renderQuestionContent()}
      </div>
      {/* Navigation Footer */}
      <div className="bg-gray-50 px-6 py-4 flex items-center justify-between border-t border-gray-200">
        <Button
          variant="outline"
          onClick={onPrevious}
          disabled={!canGoPrevious}
          iconName="ChevronLeft"
          iconPosition="left"
        >
          Previous
        </Button>

        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">
            {questionNumber} / {totalQuestions}
          </span>
          <div className="w-24 bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
            />
          </div>
        </div>

        <Button
          variant="default"
          onClick={onNext}
          disabled={!canGoNext || selectedAnswer === null}
          iconName="ChevronRight"
          iconPosition="right"
        >
          {questionNumber === totalQuestions ? 'Complete' : 'Next'}
        </Button>
      </div>
    </div>
  );
};

export default QuestionCard;