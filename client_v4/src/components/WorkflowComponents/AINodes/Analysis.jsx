import { Handle, Position } from "@xyflow/react";
import { CaretDownFilled , DatabaseOutlined, RobotOutlined} from "@ant-design/icons"
import { useState } from "react";
import SemiCircleHandle from "../SemiCircleHandle";
import "../oGraphStyles.css"
import { Spin } from "antd";
import { useRecoilValue } from "recoil";
import { championFocusNodeIdAtom } from "../../../store/atoms/ChampionTrackingAtoms";
import NodeHeader from "../NodeHeader";
const Analysis = ({ data, isConnectable }) => {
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
        className="!border-transparent !bg-transparent"
      >
        <CaretDownFilled className="-ml-[0.6rem] text-2xl absolute -bottom-2 text-main-purple" />
      </Handle> */}
      <SemiCircleHandle
        type="target"
        position={Position.Top}
        id="a"
        isConnectable={isConnectable}
        color="#0A1128"
      />
      {/* <div className={`w-[25rem] flex border border-dashed border-ai-text rounded-md bg-ai-bg shadow-lg ${isHovered && 'scale-105 border-8 !border-solid !border-ai-bg !p-1 bg-white'} shadow-ai-text duration-300 ease-in-out`}>
      <div className={`flex flex-col justify-center items-start bg-ai-bg min-h-[4rem] w-full`}>
        <div className="flex justify-center items-center gap-2.5 px-2 py-1">
          <RobotOutlined className="text-ai-text h4_Medium" />
          <div className="flex flex-col justify-center gap-0 text-ai-text">
            <p className="h4_Medium !font-base">AI: Analysis & Learning</p>
            <p className="body_Regular">v0.01 {focusNodeId === data?.id && <Spin className="ai-champion-custom-spin ml-2" />}</p>
          </div>
        </div>
        </div>
      </div> */}
      <NodeHeader
        type="Learning"
        label="AI: ANALYSIS & LEARNING"
        isHovered={isHovered}
        width="30rem"
        dataID={data?.id}
      />
      {/* <Handle
        type="source"
        position={Position.Bottom}
        id="a"
        isConnectable={isConnectable}
        className="!bg-main-purple"
      /> */}
      <SemiCircleHandle
        type="source"
        position={Position.Bottom}
        id="a"
        isConnectable={isConnectable}
        color="#0A1128"
      />
    </div>
  );
}

export default Analysis;
