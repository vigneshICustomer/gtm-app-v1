import React from 'react';
import { Divider, Tag } from 'antd';

const formatFeatureName = (feature) => {
  // Remove tech_ or account_ prefix
  let formattedName = feature.replace(/^(tech_|account_)/, '');
  
  // Replace underscores with spaces
  formattedName = formattedName.replace(/_/g, ' ');
  
  // Capitalize first letter of each word
  return formattedName
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

const LookAlikeFeatures = ({ lookAlikeResult }) => {
  // Extract all features from top_contributing_features string
  const allFeatures = lookAlikeResult.top_contributing_features
    .split(', ')
    .map(feature => ({
      name: feature,
      formatted: formatFeatureName(feature),
      type: feature.startsWith('tech_') ? 'tech' : 'account'
    }));

  // Get technology features with importance scores
  const techFeatures = lookAlikeResult.technology_contribution.top_tech_features.map(tech => ({
    name: formatFeatureName(tech.feature),
    importance: Math.round(tech.importance * 100)
  }));

  return (
    <div className="flex flex-col gap-4">
      {/* Top Features Section */}
      <div>
        <p className="text-secondary font-medium mb-2">Top Features (Overall)</p>
        <Divider className="my-2" />
        <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto">
          {allFeatures.map((feature, idx) => (
            <Tag 
              key={idx}
              color={feature.type === 'tech' ? 'blue' : 'green'}
              className="text-[12px] py-1"
            >
              {feature.formatted}
            </Tag>
          ))}
        </div>
      </div>

      {/* Technology Features Section */}
      <div>
        <p className="text-secondary font-medium mb-2">Technology Features</p>
        <Divider className="my-2" />
        <div className="flex flex-col gap-2 max-h-40 overflow-y-auto">
          {techFeatures.map((tech, idx) => (
            <div key={idx} className="flex justify-between items-center">
              <Tag color="blue" className="text-[12px] py-1">
                {tech.name}
              </Tag>
              <span className="text-[12px] text-secondary">
                {tech.importance}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LookAlikeFeatures;
