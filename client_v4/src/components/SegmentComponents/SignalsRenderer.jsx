import React, { useState } from 'react';

const SignalsRenderer = (props) => {
  const [expanded, setExpanded] = useState(false);

  // Notify parent grid of height change when expanded state changes
  React.useEffect(() => {
    if (props.node) {
      props.node.setRowHeight(expanded ? 220 : 85);
      props.api.onRowHeightChanged();
    }
  }, [expanded, props.node, props.api]);

  // Parse tech stack from JSON
  let technologies = [];
  try {
    console.log("Signals ", props ,Array.isArray(props.value))
    // Check if value is already parsed
    if (Array.isArray(props.value)) {
        console.log("Signals ", props.value)
      technologies = props.value;
    } else if (typeof props.value === 'string') {
      const signals = JSON.parse(props.value);
      technologies = signals.matched_signals || [];
    } else if (props.data?.technographic) {
      // Try getting from raw data if value is not available
      const tech = typeof props.data.technographic === 'string' 
        ? JSON.parse(props.data.technographic)
        : props.data.technographic;
      technologies = tech.technographic || [];
    }
  } catch (e) {
    console.error('Error parsing tech stack:', e);
    return null;
  }

  if (!technologies.length) {
    return null;
  }

  // Container style
  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    padding: '8px 0',
    height: expanded ? '220px' : '85px',
    overflow: 'hidden',
    transition: 'height 0.3s ease-in-out'
  };

  // Count row style
  const countRowStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '13px',
    color: '#262626',
    marginBottom: '4px'
  };

  // Tags container style
  const tagsContainerStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '4px',
    maxWidth: '100%',
    overflowY: 'auto',
    maxHeight: expanded ? '220px' : '30px'
  };

  // Tag style
  const tagStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '2px 8px',
    backgroundColor: props.colDef.field === 'profile_signals' ? '#DBEAFE' : '#DCFCE7',
    borderRadius: '12px',
    fontSize: '12px',
    color: '#595959',
    border: '1px solid #e8e8e8',
    whiteSpace: 'nowrap',
    height: '24px'
  };

  // Toggle button style
  const toggleStyle = {
    color: '#1890ff',
    cursor: 'pointer',
    fontSize: '13px',
    border: 'none',
    background: 'none',
    padding: 0,
    margin: 0,
    display: 'inline-flex',
    alignItems: 'center',
    textDecoration: 'none'
  };

  // Determine how many technologies to show
  const initialCount = 3;
  const visibleTechnologies = expanded ? technologies : technologies.slice(0, initialCount);
  const hasMore = technologies.length > initialCount;

  return (
    <div style={containerStyle}>
      <div style={countRowStyle}>
        <span>{technologies.length} Signals</span>
        {hasMore && (
          <button
            style={toggleStyle}
            onClick={(e) => {
              e.stopPropagation();
              setExpanded(!expanded);
            }}
          >
            {expanded ? 'Show Less ∧' : 'Show More ∨'}
          </button>
        )}
      </div>
      <div style={tagsContainerStyle}>
        {visibleTechnologies.map((tech, index) => (
          <span key={index} style={tagStyle}>{tech}</span>
        ))}
      </div>
    </div>
  );
};

export default SignalsRenderer;
