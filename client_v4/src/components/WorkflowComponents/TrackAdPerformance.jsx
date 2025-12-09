import { Handle, Position } from "@xyflow/react";
import decisionImg from "../../assets/images/decisionImg.png"
import { CaretDownFilled, EyeOutlined, LineChartOutlined, RadarChartOutlined } from "@ant-design/icons"
import { useState, useEffect } from "react";
import SemiCircleHandle from "./SemiCircleHandle";
import collapseImg from "../../assets/images/collapseImg.png";
import expandImg from "../../assets/images/expandImg.png"
import { Radio, Spin } from "antd";
import { useRecoilState } from "recoil";
import { championFocusNodeIdAtom, workflowDataAtom } from "../../store/atoms/ChampionTrackingAtoms";
import "./oGraphStyles.css"
import NodeHeader from "./NodeHeader";
const TrackAdPerformance = ({ data, isConnectable }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [collapsed, setCollapsed] = useState(false)

    const [focusNodeId, setFocusNodeId] = useRecoilState(championFocusNodeIdAtom)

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
            <CaretDownFilled className="-ml-[0.5rem] text-xl absolute -bottom-2 text-primary" />
          </Handle> */}
          <SemiCircleHandle
            type="target"
            position={Position.Top}
            id="a"
            isConnectable={isConnectable}
            color="#7C3A00"
          />
          {/* <img src={decisionImg} alt="decision" width={150} />
          <div className="body_Medium !font-bold text-center absolute z-50 w-1/2 text-primary">
            Create New Account?
          </div> */}
          {/* <div className={`w-[25rem] flex flex-col border border-dashed ${collapsed && 'rounded-md'} ${isHovered && 'scale-105 border-8 !border-solid !border-light-primary !p-1 bg-white'} shadow-lg shadow-primary duration-300 ease-in-out`}>
            <div className={`flex flex-col justify-center items-center bg-light-primary min-h-[4rem] ${collapsed && 'rounded-md'}`}>
              <div className="flex justify-between items-center w-full">
                <div className="flex justify-center items-center gap-2 p-1">
                  <LineChartOutlined className="text-primary h4_Medium" />
                  <div className="flex flex-col justify-center gap-0 text-primary">
                    <p className="h4_Medium !font-base">Track Ad Performance</p>
                    <p className="body_Regular">v0.01 {focusNodeId === data?.id && <Spin className="primary-champion-custom-spin ml-2" />}</p>
                  </div>
                </div> */}
                {/* <img src={collapsed ? expandImg : collapseImg} alt="collapseOrExpandImg" width={24} className="mr-4 cursor-pointer hover:scale-110 duration-300 ease-in-out" onClick={() => setCollapsed(!collapsed)} /> */}
              {/* </div>
            </div> */}
            <NodeHeader
              type="Evaluation"
              label="TRACK AD PERFORMANCE"
              isHovered={isHovered}
              width="30rem"
              dataID={data?.id}
            />
            {/* {!collapsed && (
              <div className="bg-white px-8 py-4 flex flex-col gap-2">
                <p className="h5_Regular text-character">
                  Create New Account, if New Lead Account Does Not Exist?
                </p>
                <Radio.Group onChange={onChange} value={value}>
                  <Radio value={"Yes"}>Yes</Radio>
                  <Radio value={"No"}>No</Radio>
                </Radio.Group>
              </div>
            )} */}
          {/* </div> */}
          {/* <Handle
            type="source"
            position={Position.Bottom}
            id="a"
            isConnectable={isConnectable}
            className="!bg-primary"
          /> */}
          <SemiCircleHandle
            type="source"
            position={Position.Bottom}
            id="a"
            isConnectable={isConnectable}
            color="#7C3A00"
          />
        </div>
      );
}

export default TrackAdPerformance