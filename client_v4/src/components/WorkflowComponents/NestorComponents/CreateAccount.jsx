import { Handle, Position } from "@xyflow/react";
import { CaretDownFilled } from "@ant-design/icons";
import serviceConnectorImg from "../../../assets/images/serviceConnectorImg.png";
import SemiCircleHandle from "../SemiCircleHandle";
import { useState } from "react";
import "../oGraphStyles.css";
import { Spin } from "antd";
import { useRecoilValue } from "recoil";
import { championFocusNodeIdAtom } from "../../../store/atoms/ChampionTrackingAtoms";
import NodeHeader from "../NodeHeader";
import CustomLeftSVGElement from "../CustomLeftSVGElement";
import CustomRightSVGElement from "../CustomRightSVGElement";

const CreateAccount = ({ data, isConnectable }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const focusNodeId = useRecoilValue(championFocusNodeIdAtom);

  return (
    <div
      className={`p-2`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Handle
        type="target"
        position={Position.Left}
        isConnectable={isConnectable}
        id="a"
        className="!w-0 !h-0 !bg-transparent !border-none"
      >
        {/* <CaretRightFilled className={`${isHovered ? '-ml-[1rem]' : '-ml-[0.8rem]'} duration-300 ease-in-out text-2xl absolute -bottom-[0.6rem] text-primary`} /> */}
        <CustomLeftSVGElement color="#0A1128" />
      </Handle>
      {/* <SemiCircleHandle
        type="target"
        position={Position.Top}
        id="a"
        isConnectable={isConnectable}
        color="#2563EB"
      /> */}
      {/* <div className={`w-[25rem] flex border border-dashed border-forefront-orange rounded-md ${isHovered && 'scale-105 border-8 !border-solid !border-solid !border-backdrop-orange !p-1 bg-white'} bg-backdrop-orange shadow-lg shadow-forefront-orange duration-300 ease-in-out`}>
      <div className={`flex flex-col justify-center items-start bg-backdrop-orange min-h-[4rem] w-full`}>
        <div className="flex justify-center items-center gap-0.5 p-1">
          <img src={serviceConnectorImg} alt="serviceConnectorImg" width={30} className="" />
          <div className="flex flex-col justify-center gap-1 text-forefront-orange">
            <div className="flex flex-col gap-0 h4_Medium !font-base">
              <p className="">Service Connector:</p>
              <p className="-mt-1">Append Old Lead Data</p>
            </div>
            <p className="body_Regular">v0.01 {focusNodeId === data?.id && <Spin className="orange-champion-custom-spin ml-2" />}</p>
          </div>
        </div>
        </div>
      </div> */}
      <NodeHeader
        type="Learning"
        label="CREATE ACCOUNT LOOK-A-LIKE"
        isHovered={isHovered}
        width="30rem"
        dataID={data?.id}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      >
        {!collapsed && (
          <div className="bg-white px-12 py-4 flex flex-col gap-1">
            <p className="body_Regular">
              Uses learning logic or pattern recognition to generate similar
              account profiles and personas.
            </p>
          </div>
        )}
      </NodeHeader>
      <Handle
        type="source"
        position={Position.Right}
        isConnectable={isConnectable}
        id="a"
        className="!w-0 !h-0 !bg-transparent !border-none"
      >
        <CustomRightSVGElement color="#0A1128" />
      </Handle>
      {/* <SemiCircleHandle
        type="source"
        position={Position.Bottom}
        id="a"
        isConnectable={isConnectable}
        color="#2563EB"
      /> */}
    </div>
  );
};

export default CreateAccount;
