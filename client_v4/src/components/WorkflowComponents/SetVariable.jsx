import { Handle, Position } from "@xyflow/react";
import { CaretDownFilled } from "@ant-design/icons"
import tagImg from "../../assets/images/tagImg.png"
import SemiCircleHandle from "./SemiCircleHandle";
import { useState } from "react";
import { championFocusNodeIdAtom } from "../../store/atoms/ChampionTrackingAtoms.js";
import { useRecoilValue } from "recoil";
import collapseImg from "../../assets/images/collapseImg.png";
import expandImg from "../../assets/images/expandImg.png"
import SetVariableRenderer from "../SetVariableRenderer";
import CustomLeftSVGElement from "./CustomLeftSVGElement";
import { Spin } from "antd";
import NodeHeader from "./NodeHeader";

const SetVariable = ({ data, isConnectable }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [collapsed, setCollapsed] = useState(false)

  const focusNodeId = useRecoilValue(championFocusNodeIdAtom)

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
      >
        <CaretDownFilled className="-ml-[0.6rem] text-2xl absolute -bottom-3 text-main-green" />
      </Handle> */}
      <SemiCircleHandle
        type="target"
        position={Position.Top}
        id="a"
        isConnectable={isConnectable}
        color="#78350F"
      />
      {/* <div className={`w-[30rem] flex flex-col border border-dashed border-main-green ${collapsed && 'rounded-md'} ${isHovered && 'scale-105 border-8 !border-solid !border-green-100 !p-1 bg-white'} shadow-lg shadow-main-green duration-300 ease-in-out`}>
        <div className={`flex flex-col justify-center items-start bg-green-100 min-h-[4rem] ${collapsed && 'rounded-md'}`}>
          <div className="flex justify-between items-center w-full">
            <div className="flex justify-center items-center gap-1.5 px-2 py-1">
              <img src={tagImg} alt="timeTriggerImg" width={18} className="" />
              <div className="flex flex-col justify-center gap-0 text-main-green">
                <p className="h4_Medium !font-base">Set Variable</p>
                <p className="body_Regular">v0.01 {focusNodeId === data?.id && <Spin className="green-champion-custom-spin ml-2" />}</p>
              </div>
            </div>
            <img src={collapsed ? expandImg : collapseImg} alt="collapseOrExpandImg" width={24} className="mr-4 cursor-pointer hover:scale-110 duration-300 ease-in-out" onClick={() => setCollapsed(!collapsed)} />
          </div>
        </div> */}
      <NodeHeader
        type="DataManipulation"
        label="SET VARIABLE"
        isHovered={isHovered}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        width="30rem"
        dataID={data?.id}
      >
        {!collapsed && (
          <div className="bg-white px-8 py-4 flex flex-col gap-1">
            <SetVariableRenderer />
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
      {/* <SemiCircleHandle
        type="source"
        position={Position.Bottom}
        id="a"
        isConnectable={isConnectable}
        color="#16A34A"
      /> */}
      <Handle
        type="source"
        position={Position.Left}
        id="a"
        isConnectable={isConnectable}
        className="!bg-main-green"
      >
        <CustomLeftSVGElement color="#78350F" />
      </Handle>
    </div>
  );
};

export default SetVariable;
