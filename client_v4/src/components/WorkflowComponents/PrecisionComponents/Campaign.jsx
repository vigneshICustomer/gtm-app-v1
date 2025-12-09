import { Handle, Position } from "@xyflow/react";

import { useState } from "react";
import { Select } from "antd";
import CustomRightSVGElement from "../CustomRightSVGElement";
import NodeHeader from "../NodeHeader";
import CustomLeftSVGElement from "../CustomLeftSVGElement";
import SemiCircleHandle from "../SemiCircleHandle";

const Campaign = ({ data, isConnectable }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div
      className={`p-2`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <NodeHeader
        type="Finalization"
        label="LINKEDIN CAMPAIGN CREATION"  
        isHovered={isHovered}
        width="30rem"
        dataID={data?.id}
      >
      </NodeHeader>
      <Handle
        type="target"
        position={Position.Left}
        isConnectable={isConnectable}
        id="a"
        className="!w-0 !h-0 !bg-transparent !border-none"
      >
        <CustomLeftSVGElement color="#1E293B" />
      </Handle>
      <SemiCircleHandle
        type="source"
        position={Position.Bottom}
        id="a"
        isConnectable={isConnectable}
        color="#1E293B"
      />
    </div>
  );
}

export default Campaign;
