import { Handle, Position } from "@xyflow/react";
import { CaretDownFilled, DatabaseOutlined } from "@ant-design/icons"
import { useState } from "react";
import SemiCircleHandle from "../SemiCircleHandle";
import { Spin } from "antd";
import "../oGraphStyles.css"
import { useRecoilValue } from "recoil";
import { championFocusNodeIdAtom } from "../../../store/atoms/ChampionTrackingAtoms";
import CustomLeftSVGElement from "../CustomLeftSVGElement";
import NodeHeader from "../NodeHeader";

const MasterTableSearch = ({ data, isConnectable }) => {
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
      {/* <SemiCircleHandle
        type="target"
        position={Position.Top}
        id="a"
        isConnectable={isConnectable}
        color="#722ED1"
      /> */}
      <Handle
        type="target"
        position={Position.Left}
        isConnectable={isConnectable}
        id="a"
        className="!w-0 !h-0 !bg-transparent !border-none"
      >
        {/* <CaretRightFilled className={`${isHovered ? '-ml-[1rem]' : '-ml-[0.8rem]'} duration-300 ease-in-out text-2xl absolute -bottom-[0.6rem] text-primary`} /> */}
        <CustomLeftSVGElement color="#6D28D9" />
      </Handle>
      {/* <div className={`w-[25rem] flex border border-dashed border-main-purple rounded-md bg-light-purple shadow-lg ${isHovered && 'scale-105 border-8 !border-solid !border-light-purple !p-1 bg-white'} shadow-main-purple duration-300 ease-in-out`}>
      <div className={`flex flex-col justify-center items-start bg-light-purple min-h-[4rem] w-full`}>
        <div className="flex justify-center items-center gap-1.5 px-2 py-1">
          <DatabaseOutlined className="text-main-purple h4_Medium" />
          <div className="flex flex-col justify-center gap-0 text-main-purple">
            <p className="h4_Medium !font-base">oGraph: Master Table Search</p>
            <p className="body_Regular">v0.01 {focusNodeId === data?.id && <Spin className="purple-champion-custom-spin ml-2" />}</p>
          </div>
        </div>
        </div>
      </div> */}
      <NodeHeader
        type="oGraphOperations"
        label="oGraph: MASTER TABLE SEARCH"
        isHovered={isHovered}
        width="25rem"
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
        color="#6D28D9"
      />
    </div>
  );
}

export default MasterTableSearch;
