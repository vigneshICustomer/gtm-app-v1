import { Handle, Position } from "@xyflow/react";
import { CaretLeftFilled, MergeFilled } from "@ant-design/icons"
import { useState } from "react";
import SemiCircleHandle from "./SemiCircleHandle";
import CustomLeftSVGElement from "./CustomLeftSVGElement";
import CustomRightSVGElement from "./CustomRightSVGElement";
import { championFocusNodeIdAtom, workflowDataAtom } from "../../store/atoms/ChampionTrackingAtoms";
import { useRecoilValue, useSetRecoilState } from "recoil";
import collapseImg from "../../assets/images/collapseImg.png";
import expandImg from "../../assets/images/expandImg.png"
import { InputNumber, Select, Spin } from "antd";
import timeTriggerImg from "../../assets/images/timeTriggerImg.png" 
import NodeHeader from "./NodeHeader";

const Wait = ({ data, isConnectable, normal }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [collapsed, setCollapsed] = useState(false)

  const [intervalValue, setIntervalValue] = useState(2);
  const [timeUnit, setTimeUnit] = useState("days");

  const focusNodeId = useRecoilValue(championFocusNodeIdAtom)

  return (
    <div 
      className={`p-2`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}  
    >
      {/* <Handle
        type="target"
        position={Position.Right}
        isConnectable={isConnectable}
        id="a"
      >
        <CaretLeftFilled className="-ml-[0.5rem] text-2xl absolute -bottom-2.5 text-main-green" />
      </Handle> */}
      <SemiCircleHandle
        type="target"
        position={Position.Top}
        id="a"
        isConnectable={isConnectable}
        color="#64748B"
      />
      {/* <div className={`w-[30rem] flex flex-col border border-dashed border-main-green ${collapsed && 'rounded-md'} ${isHovered && 'scale-105 border-8 !border-solid !border-green-100 !p-1 bg-white'} shadow-lg shadow-main-green duration-300 ease-in-out`}>
        <div className={`flex flex-col justify-center items-start bg-green-100 min-h-[4rem] ${collapsed && 'rounded-md'}`}>
          <div className="flex justify-between items-center w-full">
            <div className="flex justify-center items-center gap-1.5 px-2 py-1">
              <img src={timeTriggerImg} alt="timeTriggerImg" width={28} className="" />
              <div className="flex flex-col justify-center gap-0 text-main-green">
                <p className="h4_Medium !font-base">Wait</p>
                <p className="body_Regular">v0.01 {focusNodeId === data?.id && <Spin className="green-champion-custom-spin ml-2" />}</p>
              </div>
            </div>
            <img src={collapsed ? expandImg : collapseImg} alt="collapseOrExpandImg" width={24} className="mr-4 cursor-pointer hover:scale-110 duration-300 ease-in-out" onClick={() => setCollapsed(!collapsed)} />
          </div>
        </div> */}
      <NodeHeader
        type="Listener"
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        label="WAIT"
        isHovered={isHovered}
        width="30rem"
        dataID={data?.id}
      >
        {!collapsed && (
          <div className="bg-white px-8 py-4 flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <p className="h5_Regular text-character">Interval</p>
              <InputNumber
                min={1}
                max={100}
                value={intervalValue}
                onChange={(value) => setIntervalValue(value)}
                className="nopan nodrag w-full"
              />
            </div>
            <div className="flex flex-col gap-1">
              <p className="h5_Regular text-character">Time Unit</p>
              <Select
                className="nopan nodrag"
                value={timeUnit}
                onChange={(value) => setTimeUnit(value)}
                options={["minutes", "hours", "days", "weeks", "months"].map(
                  (item) => ({ label: item, value: item })
                )}
              />
            </div>
          </div>
        )}
      </NodeHeader>
      {/* <Handle
        type="source"
        position={Position.Bottom}
        id="a"
        isConnectable={isConnectable}
        className="!bg-main-green"
      /> */}
      <SemiCircleHandle
        type="source"
        position={Position.Bottom}
        id="a"
        isConnectable={isConnectable}
        color="#64748B"
      />
      {/* <SemiCircleHandle
        type="source"
        position={Position.Left}
        id="b"
        isConnectable={isConnectable}
        color="#16A34A"
      /> */}
    </div>
  );
};

export default Wait;
