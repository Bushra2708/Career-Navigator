import React from 'react';

import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ filters, onFilterChange, onClearFilters, isOpen, onToggle }) => {
  const industryOptions = [
    { value: 'technology', label: 'Technology' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'finance', label: 'Finance' },
    { value: 'education', label: 'Education' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'design', label: 'Design' },
    { value: 'consulting', label: 'Consulting' },
    { value: 'manufacturing', label: 'Manufacturing' }
  ];

  const salaryOptions = [
    { value: '0-50k', label: '$0 - $50K' },
    { value: '50k-75k', label: '$50K - $75K' },
    { value: '75k-100k', label: '$75K - $100K' },
    { value: '100k-150k', label: '$100K - $150K' },
    { value: '150k+', label: '$150K+' }
  ];

  const timelineOptions = [
    { value: '0-6', label: '0-6 months' },
    { value: '6-12', label: '6-12 months' },
    { value: '12-24', label: '1-2 years' },
    { value: '24+', label: '2+ years' }
  ];

  const difficultyOptions = [
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' }
  ];

  return (
    <div className={`bg-white border-r border-gray-200 transition-all duration-300 ${
      isOpen ? 'w-80' : 'w-16'
    } flex-shrink-0`}>
      {/* Toggle Button */}
      <div className="p-4 border-b border-gray-100">
        <Button
          variant="ghost"
          size="sm"
          iconName={isOpen ? "X" : "Filter"}
          onClick={onToggle}
          className={`${isOpen ? '' : 'mx-auto'}`}
        >
          {isOpen && 'Close Filters'}
        </Button>
      </div>
      {isOpen && (
        <div className="p-6 space-y-6 overflow-y-auto h-full">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              Clear All
            </Button>
          </div>

          {/* Industry Filter */}
          <div>
            <Select
              label="Industry"
              options={industryOptions}
              value={filters?.industry}
              onChange={(value) => onFilterChange('industry', value)}
              placeholder="Select industry"
              multiple
              searchable
            />
          </div>

          {/* Salary Range Filter */}
          <div>
            <Select
              label="Salary Range"
              options={salaryOptions}
              value={filters?.salaryRange}
              onChange={(value) => onFilterChange('salaryRange', value)}
              placeholder="Select salary range"
              multiple
            />
          </div>

          {/* Timeline Filter */}
          <div>
            <Select
              label="Timeline"
              options={timelineOptions}
              value={filters?.timeline}
              onChange={(value) => onFilterChange('timeline', value)}
              placeholder="Select timeline"
              multiple
            />
          </div>

          {/* Difficulty Level */}
          <div>
            <Select
              label="Difficulty Level"
              options={difficultyOptions}
              value={filters?.difficulty}
              onChange={(value) => onFilterChange('difficulty', value)}
              placeholder="Select difficulty"
              multiple
            />
          </div>

          {/* Career Stage */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Career Stage</label>
            <div className="space-y-2">
              <Checkbox
                label="Entry Level"
                checked={filters?.careerStage?.includes('entry')}
                onChange={(e) => {
                  const stages = filters?.careerStage || [];
                  if (e?.target?.checked) {
                    onFilterChange('careerStage', [...stages, 'entry']);
                  } else {
                    onFilterChange('careerStage', stages?.filter(s => s !== 'entry'));
                  }
                }}
              />
              <Checkbox
                label="Mid-Level"
                checked={filters?.careerStage?.includes('mid')}
                onChange={(e) => {
                  const stages = filters?.careerStage || [];
                  if (e?.target?.checked) {
                    onFilterChange('careerStage', [...stages, 'mid']);
                  } else {
                    onFilterChange('careerStage', stages?.filter(s => s !== 'mid'));
                  }
                }}
              />
              <Checkbox
                label="Senior Level"
                checked={filters?.careerStage?.includes('senior')}
                onChange={(e) => {
                  const stages = filters?.careerStage || [];
                  if (e?.target?.checked) {
                    onFilterChange('careerStage', [...stages, 'senior']);
                  } else {
                    onFilterChange('careerStage', stages?.filter(s => s !== 'senior'));
                  }
                }}
              />
              <Checkbox
                label="Executive"
                checked={filters?.careerStage?.includes('executive')}
                onChange={(e) => {
                  const stages = filters?.careerStage || [];
                  if (e?.target?.checked) {
                    onFilterChange('careerStage', [...stages, 'executive']);
                  } else {
                    onFilterChange('careerStage', stages?.filter(s => s !== 'executive'));
                  }
                }}
              />
            </div>
          </div>

          {/* Remote Work Options */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Work Style</label>
            <div className="space-y-2">
              <Checkbox
                label="Remote Friendly"
                checked={filters?.remoteFriendly}
                onChange={(e) => onFilterChange('remoteFriendly', e?.target?.checked)}
              />
              <Checkbox
                label="High Growth Potential"
                checked={filters?.highGrowth}
                onChange={(e) => onFilterChange('highGrowth', e?.target?.checked)}
              />
              <Checkbox
                label="In-Demand Skills"
                checked={filters?.inDemand}
                onChange={(e) => onFilterChange('inDemand', e?.target?.checked)}
              />
            </div>
          </div>

          {/* Success Rate Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Minimum Success Rate: {filters?.successRate || 0}%
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={filters?.successRate || 0}
              onChange={(e) => onFilterChange('successRate', parseInt(e?.target?.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterPanel;