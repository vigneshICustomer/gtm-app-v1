import React from 'react';
import AgentCard from '../AgentCard/AgentCard';

const AgentCardWrapper = ({ values }) => {
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10'>
      {values.map((val, index) => (
        <AgentCard key={index} values={val} />
      ))}
    </div>
  );
};

export default AgentCardWrapper;