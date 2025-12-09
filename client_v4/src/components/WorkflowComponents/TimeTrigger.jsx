import { Handle, Position } from "@xyflow/react";
import timeTriggerImg from "../../assets/images/timeTriggerImg.png" 
import SemiCircleHandle from "./SemiCircleHandle";
import { useState } from "react";
import { Select } from "antd";
import collapseImg from "../../assets/images/collapseImg.png";
import expandImg from "../../assets/images/expandImg.png"
import CustomRightSVGElement from "./CustomRightSVGElement";
import RenderComponent from "../RenderComponent";
import NodeHeader from "./NodeHeader";

const { Option } = Select

const TimeTrigger = ({ data, isConnectable }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [collapsed, setCollapsed] = useState(false)

  const [selectedOption, setSelectedOption] = useState(0)

  return (
    <div
      className={`p-2`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* <Handle
        type="target"
        position={Position.Top}
        isConnectable={isConnectable}
        id="a"
      /> */}
      {/* <div className={`w-[25rem] flex flex-col border border-dashed border-main-green ${collapsed && 'rounded-md'} ${isHovered && 'scale-105 border-8 !border-solid !border-green-100 !p-1 bg-white'} shadow-lg shadow-main-green duration-300 ease-in-out`}>
        <div className={`flex flex-col justify-center items-start bg-green-100 min-h-[4rem] ${collapsed && 'rounded-md'}`}>
          <div className="flex justify-between items-center w-full">
            <div className="flex justify-center items-center gap-1.5 px-2 py-1">
              <img src={timeTriggerImg} alt="timeTriggerImg" width={28} className="" />
              <div className="flex flex-col justify-center gap-0 text-main-green">
                <p className="h4_Medium !font-base">Time Trigger</p>
                <p className="body_Regular">v0.01</p>
              </div>
            </div>
            <img src={collapsed ? expandImg : collapseImg} alt="collapseOrExpandImg" width={24} className="mr-4 cursor-pointer hover:scale-110 duration-300 ease-in-out" onClick={() => setCollapsed(!collapsed)} />
          </div>
        </div> */}
      <NodeHeader
        type="Trigger"
        label="TIME TRIGGER"
        isHovered={isHovered}
        width="25rem"
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        dataID={data?.id}
      >
      {!collapsed && (
          <div className="bg-white px-8 py-4 flex flex-col gap-2">
            <p className="h5_Regular text-character">
              Trigger Type
            </p>
            <div className="flex gap-3 items-center">
              <Select
                className="w-full nopan nodrag"
                value={selectedOption}
                optionLabelProp="label"
                onChange={(val) => setSelectedOption(val)}
              >
                {[
                  {
                    value: 0,
                    label: "Interval",
                    subText:
                      "Trigger Workflows on an interval such as every minute or day",
                  },
                  {
                    value: 1,
                    label: "Every Day",
                    subText:
                      "Trigger Workflows every day (or only certain days of the week) at a specific time",
                    // disabled: true
                  },
                  {
                    value: 2,
                    label: "Every Month",
                    subText:
                      "Trigger Workflows once a month on a specific date at a specified time",
                    // disabled: true
                  },
                  {
                    value: 3,
                    label: "Every Week",
                    subText:
                      "Trigger Workflows every week on a specific day at a specific time",
                    // disabled: true
                  },
                ].map(({ value, label, subText, disabled }, index) => (
                  <Option value={value} label={label} key={index} disabled={disabled}>
                    <div className="flex flex-col gap-0.5 w-full">
                      <p className="body_Regular text-character !font-bold">
                        {label}
                      </p>
                      <p className="font-medium text-secondary whitespace-normal overflow-visible">
                        {subText}
                      </p>
                    </div>
                  </Option>
                ))}
              </Select>
            </div>
            <hr className="my-4 border-black" />
            <RenderComponent selectedOption={selectedOption} />
          </div>
        )}
      </NodeHeader>
      {/* <Handle
        type="source"
        position={Position.Bottom}
        id="a"
        isConnectable={isConnectable}
        className="!bg-main-green p-4 "
      /> */}
      {/* <SemiCircleHandle
        type="source"
        position={Position.Bottom}
        id="a"
        isConnectable={isConnectable}
        color="#16A34A"
      /> */}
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

export default TimeTrigger;
