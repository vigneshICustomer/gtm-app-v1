import { Handle, Position } from "@xyflow/react";
import { useState } from "react";
import CustomRightSVGElement from "../CustomRightSVGElement";
import NodeHeader from "../NodeHeader";
import "../oGraphStyles.css";
import CustomLeftSVGElement from "../CustomLeftSVGElement";
const ExportLinkedin = ({ data, isConnectable }) => {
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
        <CustomLeftSVGElement color="#0F766E" />
      </Handle>
      <NodeHeader
        type="Dispatch"
        label="EXPORT TO LINKEDIN"
        isHovered={isHovered}
        width="30rem"
        dataID={data?.id}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      >
        {!collapsed && (
          <div className="bg-white px-12 py-4 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-teal-50 text-teal-700 font-semibold">1</div>
              <div className="flex flex-col">
                <p className="body_Regular font-medium">Download CSV Template</p>
                <p className="text-sm text-gray-600">Exports your audience data in LinkedIn's required format for Ad Creation</p>
              </div>
            </div>


            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-teal-50 text-teal-700 font-semibold">2</div>
              <div className="flex flex-col">
                <p className="body_Regular font-medium">Upload to LinkedIn</p>
                <p className="text-sm text-gray-600">You'll be redirected to LinkedIn to upload your downloaded audience list</p>
              </div>
            </div>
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
        <CustomRightSVGElement color="#0F766E" />
      </Handle>
    </div>
  );
};

export default ExportLinkedin;
