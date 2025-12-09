import { Handle, Position } from "@xyflow/react";
import { CaretDownFilled } from "@ant-design/icons"
import alertImg from "../../assets/images/alertImg.png"
import SemiCircleHandle from "./SemiCircleHandle";
import { useState } from "react";
import { Spin } from "antd";
import { useRecoilValue } from "recoil";
import { championFocusNodeIdAtom } from "../../store/atoms/ChampionTrackingAtoms";
import "./oGraphStyles.css"
import NodeHeader from "./NodeHeader";

const Alert = ({ data, isConnectable }) => {
  const [isHovered, setIsHovered] = useState(false)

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
        className="!bg-white"
      >
        <CaretDownFilled className="-ml-[0.6rem] text-2xl absolute -bottom-3 text-secondary" />
      </Handle> */}
      <SemiCircleHandle
        type="target"
        position={Position.Top}
        id="a"
        isConnectable={isConnectable}
        color="#1E293B"
      />
      {/* <div className={`flex rounded-md w-[25rem] bg-gray-300 border border-dashed border-secondary shadow-lg ${isHovered && 'scale-105 border-8 !border-solid !border-solid !border-gray-300 !p-1 bg-white'} shadow-character duration-300 ease-in-out`}>
      <div className={`flex flex-col justify-center items-start bg-gray-300 min-h-[4rem] w-full`}>
        <div className="flex justify-center items-center gap-2 px-2 py-1">
          <img src={alertImg} alt="alertImg" width={20} className="" />
          <div className="flex flex-col justify-center gap-0 text-character">
            <p className="h4_Medium !font-base">Alert</p>
            <p className="body_Regular">v0.01 {focusNodeId === data?.id && <Spin className="alert-champion-custom-spin ml-2" />}</p>
          </div>
        </div>
        </div>
      </div> */}
      <NodeHeader
        type="Finalization"
        label="ALERT"
        isHovered={isHovered}
        width="10rem"
        dataID={data?.id}
      />
      {/* <SemiCircleHandle
        type="source"
        position={Position.Bottom}
        id="a"
        isConnectable={isConnectable}
        color="#16163FD9"
      /> */}
    </div>
  );
};

export default Alert;
