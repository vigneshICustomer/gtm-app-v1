import React from 'react';
import { Handle, Position } from '@xyflow/react';

const SemiCircleHandle = ({ type, position, id, isConnectable, color }) => {
  let rotation, translateX, translateY;

  switch (position) {
    case Position.Bottom:
      rotation = 180;
      translateX = 0;
      translateY = -18;
      break;
    case Position.Top:
      rotation = 0;
      translateX = 8;
      translateY = -4;
      break;
    default:
      rotation = 0;
      translateX = 0;
      translateY = 0;
  }

  return (
    <div className="relative">
      <Handle
        type={type}
        position={position}
        id={id}
        isConnectable={isConnectable}
        className="!bg-transparent"
        style={{
          width: '40px',
          height: '20px',
          border: 'none',
          borderRadius: 0,
        }}
      />
      <svg
        width="40"
        height="20"
        viewBox="0 0 40 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute pointer-events-none"
        style={{
          transform: `rotate(${rotation}deg) translate(${translateX}px, ${translateY}px)`,
          top: '50%',
          left: '50%',
          marginLeft: '-24px',
          marginTop: '-16px',
        }}
      >
        <path
          d="M0 16C0 7.16344 7.16344 0 16 0C24.8366 0 32 7.16344 32 16V32H0V16Z"
          fill={color}
        />
      </svg>
    </div>
  );
};

export default SemiCircleHandle;