import { Handle, Position } from "@xyflow/react";

import { useState } from "react";
import { Select } from "antd";
import CustomRightSVGElement from "../CustomRightSVGElement";
import NodeHeader from "../NodeHeader";
import CustomLeftSVGElement from "../CustomLeftSVGElement";
import SemiCircleHandle from "../SemiCircleHandle";

const Feed = ({ data, isConnectable }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div
      className={`p-2`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <SemiCircleHandle
        type="target"
        position={Position.Top}
        id="a"
        isConnectable={isConnectable}
        color="#7C3A00"
      />
      <NodeHeader
        type="Evaluation"
        label="FEED / ANALYTICS"  
        isHovered={isHovered}
        width="30rem"
        dataID={data?.id}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      >
        {!collapsed && (
          <div className="bg-white px-12 py-4 flex flex-col gap-1">
          <p className="body_Regular">
            Aggregates and analyzes real-time data from multiple advertising sources into a centralized analytics dashboard, providing comprehensive insights and performance metrics to optimize campaign effectiveness and ROI tracking.
          </p>
        </div>
        )}
      </NodeHeader>
    </div>
  );
}

export default Feed;
