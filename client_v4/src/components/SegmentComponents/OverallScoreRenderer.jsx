import { Progress } from 'antd';
import React from 'react';

const OverallScoreRenderer = (props) => {
  return (
    <div>
      <Progress
        type="circle"
        percent={props.value}
        format={(percent) => Number(percent).toFixed(1)}
        width={60}
        strokeWidth={8}
        strokeColor={"#2966BC"}
        style={{ padding: '8px 0' }}
    />
    </div>
  );
}

export default OverallScoreRenderer;
