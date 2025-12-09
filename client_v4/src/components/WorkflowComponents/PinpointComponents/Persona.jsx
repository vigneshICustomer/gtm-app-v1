import { Handle, Position } from "@xyflow/react";

import { useState } from "react";
import { Select } from "antd";
import CustomRightSVGElement from "../CustomRightSVGElement";
import NodeHeader from "../NodeHeader";
import CustomLeftSVGElement from "../CustomLeftSVGElement";
import SemiCircleHandle from "../SemiCircleHandle";

const Persona = ({ data, isConnectable }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div
      className={`p-2`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Handle
        type="target"
        position={Position.Left}
        isConnectable={isConnectable}
        id="a"
        className="!w-0 !h-0 !bg-transparent !border-none"
      >
        <CustomLeftSVGElement color="#78350F" />
      </Handle>
      <NodeHeader
        type="DataManipulation"
        label="SELECT PERSONA"  
        isHovered={isHovered}
        width="30rem"
        dataID={data?.id}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      >
        {!collapsed && (
          <div className="bg-white px-12 py-4 flex flex-col gap-1">
          <p className="body_Regular">
          Matches accounts or leads to predefined personas for better targeting, tagging, or routing in subsequent steps.
          </p>
        </div>
        )}
      </NodeHeader>
      <Handle
        type="source"
        position={Position.Right}
        isConnectable={isConnectable}
        id="a"
        className="!w-0 !h-0 !bg-transparent !border-none"
      >
        <CustomRightSVGElement color="#78350F" />
      </Handle>
    </div>
  );
}

export default Persona;
