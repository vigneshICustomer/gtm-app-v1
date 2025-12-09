import { Handle, Position } from "@xyflow/react";

import { useState } from "react";
import { Select } from "antd";
import CustomRightSVGElement from "../CustomRightSVGElement";
import NodeHeader from "../NodeHeader";

const ListUpload = ({ data, isConnectable }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div
      className={`p-2`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <NodeHeader
        type="Trigger"
        label="UPLOAD CONTACT LIST"
        isHovered={isHovered}
        width="30rem"
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        dataID={data?.id}
      >
      {!collapsed && (
          <div className="bg-white px-12 py-4 flex flex-col gap-1">
          <p className="body_Regular">
            Upload a contact list containing email addresses to the workflow.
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
        <CustomRightSVGElement color="#16A34A" />
      </Handle>
    </div>
  );
}

export default ListUpload;
