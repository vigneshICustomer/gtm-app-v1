import { Handle, Position } from "@xyflow/react";
import { CaretDownFilled } from "@ant-design/icons"
import { useState } from "react";
import SemiCircleHandle from "./SemiCircleHandle";
import NodeHeader from "./NodeHeader";

const Stop = ({ data, isConnectable }) => {
  const [isHovered, setIsHovered] = useState(false)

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
      {/* <div className={`h4_Medium !font-base flex border border-secondary border-dashed rounded-full w-[10rem] bg-gray-300 text-character shadow-lg ${isHovered && 'scale-105 border-4 !border-solid !border-solid !border-gray-300 !p-1 bg-white'} shadow-character duration-300 ease-in-out`}>
      <div className={`flex flex-col justify-center items-center bg-gray-300 min-h-[4rem] w-full rounded-full`}>
        Stop
      </div>
      </div> */}
      <NodeHeader
        type="Finalization"
        label="STOP"
        isHovered={isHovered}
        width="10rem"
        dataID={data?.id}
      />
      {/* <Handle
        type="source"
        position={Position.Bottom}
        id="a"
        isConnectable={isConnectable}
      /> */}
    </div>
  );
};

export default Stop;
