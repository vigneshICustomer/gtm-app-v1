import { Handle, Position } from "@xyflow/react";

import { useState } from "react";
import { Select } from "antd";
import CustomRightSVGElement from "../CustomRightSVGElement";
import NodeHeader from "../NodeHeader";
import CustomLeftSVGElement from "../CustomLeftSVGElement";
import SemiCircleHandle from "../SemiCircleHandle";
import { CheckCircleFilled } from "@ant-design/icons";

const Destination = ({ data, isConnectable }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [selected, setSelected] = useState("ads"); // default selection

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
        label="SELECT DESTINATION"
        isHovered={isHovered}
        width="30rem"
        dataID={data?.id}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      >
        {!collapsed && (
          <div className="bg-white px-12 py-4 flex flex-col gap-4">
            <p className="body_Regular">
              Select where you want to route this segment for activation
            </p>
            <div className="flex flex-col gap-2">
              {[
                {
                  value: "ads",
                  title: "Ads",
                  desc: "Route segment to Precision app for targeted advertising",
                },
                {
                  value: "sequence",
                  title: "Sequence",
                  desc: "Route segment to SmartLeads for sequencing and outreach",
                },
                {
                  value: "discovery",
                  title: "Auto Discovery",
                  desc: "Route segment to Hubspot for auto discovery",
                },
              ].map((option) => (
                <div
                  key={option.value}
                  className={`flex items-center gap-2 p-3 rounded-md cursor-pointer transition hover:bg-gray-50`}
                  style={{
                    borderColor:
                      selected === option.value ? "#0F766E" : "#ecfdf5",
                    background: selected === option.value ? "#ecfdf5" : "#fff",
                    borderWidth: 1,
                    borderStyle: "solid",
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelected(option.value);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelected(option.value);
                    }
                  }}
                >
                  {selected === option.value ? (
                    <CheckCircleFilled
                      style={{ color: "#0F766E", fontSize: 22 }}
                    />
                  ) : (
                    <span
                      className="inline-block w-5 h-5 rounded-full border-2 border-green-100"
                      style={{ background: "#ecfdf5" }}
                    />
                  )}
                  <div>
                    <p className="font-bold text-base" style={{ color: "#0F766E" }}>
                      {option.title}
                    </p>
                    <p className="text-sm text-gray-500">{option.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </NodeHeader>
      {/* <Handle
        type="source"
        position={Position.Right}
        isConnectable={isConnectable}
        id="a"
        className="!w-0 !h-0 !bg-transparent !border-none"
      >
        <CustomRightSVGElement color="#0F766E" />
      </Handle> */}
    </div>
  );
};

export default Destination;
