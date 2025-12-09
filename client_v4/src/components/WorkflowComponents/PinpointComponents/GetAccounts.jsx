import { Handle, Position } from "@xyflow/react";

import { useState } from "react";
import { Select } from "antd";
import CustomRightSVGElement from "../CustomRightSVGElement";
import NodeHeader from "../NodeHeader";
import CustomLeftSVGElement from "../CustomLeftSVGElement";
import SemiCircleHandle from "../SemiCircleHandle";

const GetAccounts = ({ data, isConnectable }) => {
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
        <CustomLeftSVGElement color="#0A1128" />
      </Handle>
      <NodeHeader
        type="Learning"
        label="GET LOOKALIKE ACCOUNTS"  
        isHovered={isHovered}
        width="30rem"
        dataID={data?.id}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      >
        {!collapsed && (
          <div className="bg-white px-12 py-4 flex flex-col gap-1">
          <p className="body_Regular">
          Employs graph-based AI to analyze company networks, matching accounts to your seed list using firmographic data and behavioral patterns for precise targeting.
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
        <CustomRightSVGElement color="#0A1128" />
      </Handle>
    </div>
  );
}

export default GetAccounts;
