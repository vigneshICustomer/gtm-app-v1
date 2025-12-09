import { Handle, Position } from "@xyflow/react";
import { useState } from "react";
import CustomRightSVGElement from "../CustomRightSVGElement";
import NodeHeader from "../NodeHeader";
import "../oGraphStyles.css";
import SemiCircleHandle from "../SemiCircleHandle";
import CustomLeftSVGElement from "../CustomLeftSVGElement";

const MatchEnrichment = ({ data, isConnectable }) => {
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
        <CustomLeftSVGElement color="#6D28D9" />
      </Handle>
      <NodeHeader
        type="oGraphOperations"
        label="MATCH & ENRICH"
        isHovered={isHovered}
        width="30rem"
        dataID={data?.id}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      >
        {!collapsed && (
          <div className="bg-white px-12 py-4 flex flex-col gap-1">
            <p className="body_Regular">
              Enhances email data by matching and enriching the uploaded list with additional professional information, optimizing match rates for LinkedIn Ad Creation and improving overall data quality.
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
        <CustomRightSVGElement color="#6D28D9" />
      </Handle>
    </div>
  );
};

export default MatchEnrichment;
