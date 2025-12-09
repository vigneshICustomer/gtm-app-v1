import { Handle, Position, useNodesState } from "@xyflow/react";
import { CaretLeftFilled, MergeFilled, PlusOutlined } from "@ant-design/icons";
import { useState, useEffect } from "react";
import SemiCircleHandle from "../SemiCircleHandle";
import CustomLeftSVGElement from "../CustomLeftSVGElement";
import CustomRightSVGElement from "../CustomRightSVGElement";
import {
  baseActiveAtom,
  championFocusNodeIdAtom,
  workflowDataAtom,
} from "../../../store/atoms/ChampionTrackingAtoms";
import { useRecoilValue, useSetRecoilState } from "recoil";
import collapseImg from "../../../assets/images/collapseImg.png";
import expandImg from "../../../assets/images/expandImg.png";
import { Radio, Select, Spin } from "antd";
import serviceConnectorImg from "../../../assets/images/serviceConnectorImg.png";

import SegmentBasePage from "../../SegmentB2C/SegmentBasePage";
import SegmentAdd from "../../SegmentB2C/SegmentAdd";
import NodeHeader from "../NodeHeader";

const Segment = ({ data, isConnectable, normal }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const focusNodeId = useRecoilValue(championFocusNodeIdAtom);
  const setWorkflowData = useSetRecoilState(workflowDataAtom);

  const [maxLeads, setMaxLeads] = useState(1000);

  const baseActive = useRecoilValue(baseActiveAtom);

  // const onChange = (value) => {
  //   // console.log("changed", value);
  //   setMaxLeads(value);
  //   setWorkflowData(prevWorkflowData => ({
  //     ...prevWorkflowData,
  //     aggregrator: value
  //   }))
  // };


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
        position={Position.Left}
        isConnectable={isConnectable}
        id="a"
        className="!w-0 !h-0 !bg-transparent !border-none"
      >
        <CustomLeftSVGElement color="#B91C1C" />
      </Handle>
      {/* <div
        className={`w-[40rem] flex flex-col border border-dashed border-forefront-orange ${
          collapsed && "rounded-md"
        } ${
          isHovered &&
          "scale-105 border-8 !border-solid !border-backdrop-orange !p-1 bg-white"
        } shadow-lg shadow-forefront-orange duration-300 ease-in-out`}
      >
        <div
          className={`flex flex-col justify-center items-start bg-backdrop-orange min-h-[4rem] ${
            collapsed && "rounded-md"
          }`}
        >
          <div className="flex justify-between items-center w-full">
            <div className="flex justify-center items-center gap-1.5 px-2 py-1">
              <img
                src={serviceConnectorImg}
                alt="serviceConnectorImg"
                width={30}
                className=""
              />
              <div className="flex flex-col justify-center gap-0 text-forefront-orange">
                <p className="h4_Medium !font-base">Segment your Audience</p>
                <p className="body_Regular">
                  v0.01{" "}
                  {focusNodeId === data?.id && (
                    <Spin className="orange-champion-custom-spin ml-2" />
                  )}
                </p>
              </div>
            </div>
            <img
              src={collapsed ? expandImg : collapseImg}
              alt="collapseOrExpandImg"
              width={24}
              className="mr-4 cursor-pointer hover:scale-110 duration-300 ease-in-out"
              onClick={() => setCollapsed(!collapsed)}
            />
          </div>
        </div> */}
        <NodeHeader
          type="Selection"
          label="SEGMENT YOUR AUDIENCE"
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          isHovered={isHovered}
          width="40rem"
          dataID={data?.id}
        >
        {!collapsed && (
          <div className="bg-white px-8 py-4 flex flex-col gap-1">
            {baseActive === 0 ? (
              <SegmentBasePage />
            ) : (
              <SegmentAdd />
            )}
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
      {/* <Handle
        type="source"
        position={Position.Right}
        id="a"
        isConnectable={isConnectable}
        className="!bg-forefront-orange"
      >
        <CustomRightSVGElement color="#9F7E16" />
      </Handle> */}
      <SemiCircleHandle
        type="source"
        position={Position.Bottom}
        id="a"
        isConnectable={isConnectable}
        color="#B91C1C"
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

export default Segment;
