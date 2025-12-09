import { Handle, Position } from "@xyflow/react";
import { CaretDownFilled, CaretRightFilled } from "@ant-design/icons"
import loopImg from "../../assets/images/loopImg.png"
import { useState } from "react";
import SemiCircleHandle from "./SemiCircleHandle";
import CustomLeftSVGElement from "./CustomLeftSVGElement";
import CustomRightSVGElement from "./CustomRightSVGElement";
import { useRecoilValue } from "recoil";
import { championFocusNodeIdAtom } from "../../store/atoms/ChampionTrackingAtoms";
import { Spin } from "antd";
import NodeHeader from "./NodeHeader";

const Loop = ({ data, isConnectable, normal }) => {
    const [isHovered, setIsHovered] = useState(false);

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
            <CaretDownFilled className="-ml-[0.6rem] text-2xl absolute -bottom-3 text-primary" />
          </Handle> */}
          <SemiCircleHandle
            type="target"
            position={Position.Top}
            id="a"
            isConnectable={isConnectable}
            color="#E11D48"
          />
          <Handle
            type="target"
            position={Position.Left}
            isConnectable={isConnectable}
            id="b"
            className="!w-0 !h-0 !bg-transparent !border-none"
          >
            {/* <CaretRightFilled className={`${isHovered ? '-ml-[1rem]' : '-ml-[0.8rem]'} duration-300 ease-in-out text-2xl absolute -bottom-[0.6rem] text-primary`} /> */}
            <CustomLeftSVGElement color="#E11D48" />
          </Handle>
          {/* <SemiCircleHandle
            type="target"
            position={Position.Left}
            id="b"
            isConnectable={isConnectable}
            color="#2966BC"
          /> */}
          {/* <img src={loopImg} alt="loop" width={200} />
          <div className={`${normal ? 'h4_Medium !font-base' : 'body_Medium !font-bold'} text-center absolute z-50 w-1/2 text-primary`}>
            Loop Node {!normal && "(Loop Accounts)"}
          </div> */}
          {/* <div className={`flex justify-center items-center rounded-md w-[25rem] bg-light-primary border border-dashed ${isHovered && 'scale-105 border-4 !border-solid !border-light-primary !p-1 bg-white'} border-primary shadow-lg shadow-primary duration-300 ease-in-out`}>
          <div className={`flex flex-col justify-center items-center bg-light-primary min-h-[4rem] w-full`}>
            <div className="flex justify-center items-center gap-2 p-1">
              <img src={loopImg} alt="loopImg" width={28} className="" />
              <div className="flex flex-col justify-center gap-0 text-primary">
                <p className="h4_Medium !font-base">
                  Loop Node {!normal && "(Loop Accounts)"} {focusNodeId === data?.id && <Spin className="primary-champion-custom-spin ml-2" />}
                </p>
              </div>
            </div>
            </div>
          </div> */}
          <NodeHeader
            type="FlowControl"
            label={`LOOP NODE ${!normal ? ": Loop Accounts" : ""}`}
            isHovered={isHovered}
            width="25rem"
            dataID={data?.id}
          />
          {/* <Handle
            type="source"
            position={Position.Right}
            id="a"
            isConnectable={isConnectable}
            className="!bg-primary"
          /> */}
          <Handle
            type="source"
            position={Position.Right}
            isConnectable={isConnectable}
            id="a"
            className="!w-0 !h-0 !bg-transparent !border-none"
          >
            <CustomRightSVGElement color="#E11D48" />
          </Handle>
          {/* <SemiCircleHandle
            type="source"
            position={Position.Right}
            id="a"
            isConnectable={isConnectable}
            color="#2966BC"
          /> */}
        </div>
      );
}

export default Loop