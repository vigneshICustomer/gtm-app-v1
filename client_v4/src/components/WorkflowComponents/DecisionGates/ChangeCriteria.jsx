import { Handle, Position } from "@xyflow/react";
import decisionImg from "../../../assets/images/decisionImg.png"
import { CaretDownFilled } from "@ant-design/icons";
import { useState } from "react";
import SemiCircleHandle from "../SemiCircleHandle";
import { Spin } from "antd";
import "../oGraphStyles.css"
import { useRecoilValue } from "recoil";
import { championFocusNodeIdAtom } from "../../../store/atoms/ChampionTrackingAtoms";
import NodeHeader from "../NodeHeader";
const ChangeCriteria = ({ data, isConnectable }) => {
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
            <CaretDownFilled className="-ml-[0.5rem] text-xl absolute -bottom-2 text-primary" />
          </Handle> */}
          <SemiCircleHandle
            type="target"
            position={Position.Top}
            id="a"
            isConnectable={isConnectable}
            color="#C2410C"
          />
          {/* <img src={decisionImg} alt="decision" width={150} />
          <div className="body_Medium !font-bold text-center absolute z-50 w-1/2 text-primary">
            Change Criteria?
          </div> */}
          {/* <div className={`flex rounded-md w-[25rem] bg-light-primary border border-dashed ${isHovered && 'scale-105 border-8 !border-solid !border-light-primary !p-1 bg-white'} border-primary shadow-lg shadow-primary duration-300 ease-in-out`}>
          <div className={`flex flex-col justify-center items-center bg-light-primary min-h-[4rem] w-full`}>
            <div className="flex justify-center items-center gap-2 p-1">
              <img src={decisionImg} alt="decisionImg" width={28} className="rotate-90" />
              <div className="flex flex-col justify-center gap-0 text-primary">
                <p className="h4_Medium !font-base">
                  Decision Gate:
                </p>
                <p className="h5_Medium !font-base">
                  Change Criteria? {focusNodeId === data?.id && <Spin className="primary-champion-custom-spin ml-2" />}
                </p>
              </div>
            </div>
            </div>
          </div> */}
          <NodeHeader
            type="Branch"
            label="DECISION GATE: CHANGE CRITERIA?"
            isHovered={isHovered}
            width="25rem"
            dataID={data?.id}
          />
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
            color="#C2410C"
          />
        </div>
      );
}

export default ChangeCriteria