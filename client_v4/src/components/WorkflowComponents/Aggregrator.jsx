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
import { InputNumber, Spin } from "antd";
import NodeHeader from "./NodeHeader";
const Aggregrator = ({ data, isConnectable, normal }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [collapsed, setCollapsed] = useState(false)

  const focusNodeId = useRecoilValue(championFocusNodeIdAtom)
  const setWorkflowData = useSetRecoilState(workflowDataAtom)

  const [maxLeads, setMaxLeads] = useState(20);
  const onChange = (value) => {
    // console.log("changed", value);
    setMaxLeads(value);
    setWorkflowData(prevWorkflowData => ({
      ...prevWorkflowData,
      aggregrator: value
    }))
  };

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
      <Handle
        type="target"
        position={Position.Right}
        isConnectable={isConnectable}
        id="a"
        className="!w-0 !h-0 !bg-transparent !border-none"
      >
        <CustomRightSVGElement color="#E11D48" />
      </Handle>
      {/* <div className={`w-[30rem] flex flex-col border border-dashed border-main-green ${collapsed && 'rounded-md'} ${isHovered && 'scale-105 border-8 !border-solid !border-green-100 !p-1 bg-white'} shadow-lg shadow-main-green duration-300 ease-in-out`}>
        <div className={`flex flex-col justify-center items-start bg-green-100 min-h-[4rem] ${collapsed && 'rounded-md'}`}>
          <div className="flex justify-between items-center w-full">
            <div className="flex justify-center items-center gap-1.5 px-2 py-1">
              <MergeFilled className="text-main-green h3_Medium" />
              <div className="flex flex-col justify-center gap-1.5 text-main-green">
                <div className="flex flex-col gap-0 h4_Medium !font-base">
                  <p className="">Aggregrator:</p>
                  <p className="-mt-1">Aggregrate {!normal && "People List"}</p>
                </div>
                <p className="body_Regular">v0.01 {focusNodeId === data?.id && <Spin className="green-champion-custom-spin ml-2" />}</p>
              </div>
            </div>
            <img src={collapsed ? expandImg : collapseImg} alt="collapseOrExpandImg" width={24} className="mr-4 cursor-pointer hover:scale-110 duration-300 ease-in-out" onClick={() => setCollapsed(!collapsed)} />
          </div>
        </div> */}
      <NodeHeader
        type="FlowControl"
        label={`AGGREGATOR: AGGREGATE ${!normal ? "PEOPLE LIST" : ""}`}
        isHovered={isHovered}
        width="30rem"
        dataID={data?.id}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      >
        {!collapsed && (
          <div className="bg-white px-8 py-4 flex flex-col gap-1">
            <div className="flex items-center gap-3">
              <p>Max Leads per List:</p>
              <InputNumber
                min={1}
                max={100}
                value={maxLeads}
                onChange={onChange}
                className="nopan nodrag"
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
        color="#E11D48"
      />
      <Handle
        type="source"
        position={Position.Left}
        id="b"
        isConnectable={isConnectable}
        className="!bg-main-green"
      >
        <CustomLeftSVGElement color="#E11D48" />
      </Handle>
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

export default Aggregrator;
