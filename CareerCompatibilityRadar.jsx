import React, { useState } from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';
import Icon from '../../../components/AppIcon';

const CareerCompatibilityRadar = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const compatibilityData = [
    {
      category: 'Technology',
      score: 85,
      fullMark: 100,
      description: 'Strong analytical thinking and problem-solving skills align perfectly with tech roles',
      color: '#1E3A8A'
    },
    {
      category: 'Healthcare',
      score: 72,
      fullMark: 100,
      description: 'Empathy and attention to detail make you suitable for patient care roles',
      color: '#059669'
    },
    {
      category: 'Finance',
      score: 78,
      fullMark: 100,
      description: 'Mathematical aptitude and risk assessment capabilities are well-developed',
      color: '#D97706'
    },
    {
      category: 'Education',
      score: 68,
      fullMark: 100,
      description: 'Communication skills and patience indicate teaching potential',
      color: '#DC2626'
    },
    {
      category: 'Creative',
      score: 61,
      fullMark: 100,
      description: 'Innovative thinking shows promise in creative fields with development',
      color: '#7C3AED'
    },
    {
      category: 'Business',
      score: 74,
      fullMark: 100,
      description: 'Leadership qualities and strategic thinking suit business environments',
      color: '#0F766E'
    }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-white p-4 rounded-lg shadow-elevated border border-border">
          <h4 className="font-semibold text-foreground mb-2">{label}</h4>
          <p className="text-sm text-muted-foreground mb-2">{data?.description}</p>
          <div className="flex items-center space-x-2">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: data?.color }}
            />
            <span className="text-sm font-medium">{data?.score}% Compatibility</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-xl p-6 border border-border">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">Career Compatibility Analysis</h3>
          <p className="text-sm text-muted-foreground">Your alignment across different career categories</p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Info" size={16} />
          <span>Hover for insights</span>
        </div>
      </div>
      <div className="relative">
        <ResponsiveContainer width="100%" height={400}>
          <RadarChart data={compatibilityData} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
            <PolarGrid stroke="#E5E7EB" />
            <PolarAngleAxis 
              dataKey="category" 
              tick={{ fontSize: 12, fill: '#6B7280' }}
              className="text-xs"
            />
            <PolarRadiusAxis 
              angle={90} 
              domain={[0, 100]} 
              tick={{ fontSize: 10, fill: '#9CA3AF' }}
              tickCount={5}
            />
            <Radar
              name="Compatibility"
              dataKey="score"
              stroke="#1E3A8A"
              fill="#1E3A8A"
              fillOpacity={0.1}
              strokeWidth={2}
              dot={{ fill: '#1E3A8A', strokeWidth: 2, r: 4 }}
            />
            <Tooltip content={<CustomTooltip />} />
          </RadarChart>
        </ResponsiveContainer>

        {/* Legend */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
          {compatibilityData?.map((item, index) => (
            <div 
              key={index}
              className="flex items-center space-x-3 p-3 rounded-lg hover:bg-surface-hover transition-colors cursor-pointer"
              onClick={() => setSelectedCategory(selectedCategory === index ? null : index)}
            >
              <div 
                className="w-3 h-3 rounded-full flex-shrink-0" 
                style={{ backgroundColor: item?.color }}
              />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-foreground">{item?.category}</div>
                <div className="text-xs text-muted-foreground">{item?.score}% match</div>
              </div>
              <Icon 
                name={selectedCategory === index ? "ChevronUp" : "ChevronDown"} 
                size={16} 
                className="text-muted-foreground"
              />
            </div>
          ))}
        </div>

        {/* Expanded Details */}
        {selectedCategory !== null && (
          <div className="mt-4 p-4 bg-surface rounded-lg border border-border">
            <div className="flex items-start space-x-3">
              <div 
                className="w-4 h-4 rounded-full flex-shrink-0 mt-0.5" 
                style={{ backgroundColor: compatibilityData?.[selectedCategory]?.color }}
              />
              <div>
                <h4 className="font-medium text-foreground mb-2">
                  {compatibilityData?.[selectedCategory]?.category} - {compatibilityData?.[selectedCategory]?.score}% Compatibility
                </h4>
                <p className="text-sm text-muted-foreground">
                  {compatibilityData?.[selectedCategory]?.description}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CareerCompatibilityRadar;