import { Handle, Position } from "@xyflow/react";
import { CaretLeftFilled, DatabaseOutlined, MergeFilled } from "@ant-design/icons"
import { useState } from "react";
import SemiCircleHandle from "../SemiCircleHandle";
import CustomLeftSVGElement from "../CustomLeftSVGElement";
import CustomRightSVGElement from "../CustomRightSVGElement";
import { championFocusNodeIdAtom, workflowDataAtom } from "../../../store/atoms/ChampionTrackingAtoms";
import { useRecoilValue, useSetRecoilState } from "recoil";
import collapseImg from "../../../assets/images/collapseImg.png";
import expandImg from "../../../assets/images/expandImg.png"
import { InputNumber, Spin } from "antd";
import serviceConnectorImg from "../../../assets/images/serviceConnectorImg.png"
import NodeHeader from "../NodeHeader";

const StoreSuccess = ({ data, isConnectable, normal }) => {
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
        position={Position.Right}
        isConnectable={isConnectable}
        id="a"
      >
        <CaretLeftFilled className="-ml-[0.5rem] text-2xl absolute -bottom-2.5 text-main-green" />
      </Handle> */}
      {/* <Handle
        type="target"
        position={Position.Left}
        isConnectable={isConnectable}
        id="a"
        className="!w-0 !h-0 !bg-transparent !border-none"
      >
        <CustomLeftSVGElement color="#9F7E16" />
      </Handle> */}
      <SemiCircleHandle
        type="target"
        position={Position.Top}
        id="a"
        isConnectable={isConnectable}
        color="#0A1128"
      />
      {/* <div className={`w-[25rem] flex flex-col border border-dashed border-forefront-orange ${collapsed && 'rounded-md'} ${isHovered && 'scale-105 border-8 !border-solid !border-backdrop-orange !p-1 bg-white'} shadow-lg shadow-forefront-orange duration-300 ease-in-out`}>
        <div className={`flex flex-col justify-center items-start bg-backdrop-orange min-h-[4rem] ${collapsed && 'rounded-md'}`}>
          <div className="flex justify-between items-center w-full">
            <div className="flex justify-center items-center gap-2 px-2 py-1">
              <DatabaseOutlined className="text-forefront-orange h4_Medium" />
              <div className="flex flex-col justify-center gap-0 text-forefront-orange">
                <p className="h4_Medium !font-base">Store Successful Patterns</p>
                <p className="body_Regular">v0.01 {focusNodeId === data?.id && <Spin className="orange-champion-custom-spin ml-2" />}</p>
              </div>
            </div> */}
            {/* <img src={collapsed ? expandImg : collapseImg} alt="collapseOrExpandImg" width={24} className="mr-4 cursor-pointer hover:scale-110 duration-300 ease-in-out" onClick={() => setCollapsed(!collapsed)} /> */}
          {/* </div>
        </div> */}
      <NodeHeader
        type="Learning"
        label="STORE SUCCESSFUL PATTERNS"
        isHovered={isHovered}
        width="30rem"
        dataID={data?.id}
      />
      {/* {!collapsed && (
          <div className="bg-white px-8 py-4 flex flex-col gap-1">
            <div className="flex items-center gap-3">
              <p>Max Records per List:</p>
              <InputNumber
                min={1}
                max={2000}
                value={maxLeads}
                onChange={onChange}
                className="nopan nodrag"
              />
            </div>
          </div>
        )} */}
      {/* </div> */}
      {/* <Handle
        type="source"
        position={Position.Bottom}
        id="a"
        isConnectable={isConnectable}
        className="!bg-main-green"
      /> */}
      {/* <Handle
        type="source"
        position={Position.Right}
        id="a"
        isConnectable={isConnectable}
        className="!bg-forefront-orange"
      >
        <CustomRightSVGElement color="#9F7E16" />
      </Handle> */}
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

export default StoreSuccess;
