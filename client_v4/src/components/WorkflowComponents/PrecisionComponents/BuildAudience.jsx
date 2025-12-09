import { Handle, Position } from "@xyflow/react";
import { useState } from "react";
import CustomRightSVGElement from "../CustomRightSVGElement";
import NodeHeader from "../NodeHeader";
import "../oGraphStyles.css";
import CustomLeftSVGElement from "../CustomLeftSVGElement";
const BuildAudience = ({ data, isConnectable }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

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
        label="BUILD AUDIENCE"
        isHovered={isHovered}
        width="30rem"
        dataID={data?.id}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      >
        {!collapsed && (
          <div className="bg-white px-12 py-4 flex flex-col gap-1">
            <p className="body_Regular">
              User constructs targeted audience segments using the selected enriched contact data, preparing optimized groups for precise campaign targeting and engagement.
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
};

export default BuildAudience;
