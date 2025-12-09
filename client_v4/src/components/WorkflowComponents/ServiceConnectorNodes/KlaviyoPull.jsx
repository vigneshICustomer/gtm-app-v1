import { Handle, Position } from "@xyflow/react";
import { CaretLeftFilled, MergeFilled } from "@ant-design/icons"
import { useState } from "react";
import SemiCircleHandle from "../SemiCircleHandle";
import CustomLeftSVGElement from "../CustomLeftSVGElement";
import CustomRightSVGElement from "../CustomRightSVGElement";
import { championFocusNodeIdAtom, workflowDataAtom } from "../../../store/atoms/ChampionTrackingAtoms";
import { useRecoilValue, useSetRecoilState } from "recoil";
import collapseImg from "../../../assets/images/collapseImg.png";
import expandImg from "../../../assets/images/expandImg.png"
import { Radio, Select, Spin } from "antd";
import serviceConnectorImg from "../../../assets/images/serviceConnectorImg.png" 
import audienceImg from "../../../assets/images/audienceImg.png";
import NodeHeader from "../NodeHeader";
const KlaviyoPull = ({ data, isConnectable, normal }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [collapsed, setCollapsed] = useState(false)
  const [value, setValue] = useState("Only One Entry")

  const focusNodeId = useRecoilValue(championFocusNodeIdAtom)
  const setWorkflowData = useSetRecoilState(workflowDataAtom)

  const [maxLeads, setMaxLeads] = useState(1000);
  // const onChange = (value) => {
  //   // console.log("changed", value);
  //   setMaxLeads(value);
  //   setWorkflowData(prevWorkflowData => ({
  //     ...prevWorkflowData,
  //     aggregrator: value
  //   }))
  // };

  const handleChange = (value) => {
    console.log(`selected ${value}`);
  };
  const options = [
    '50-70% LTV',
    '75%+ LTV',
    'Abandoned Cart',
    'All Users',
    'Cart Campaign',
    'Churning Customers',
    'CRM Intent'
  ].map(item => ({ label: item, value: item }));

  const onChange = (e) => {
    console.log('radio checked', e.target.value);
    setValue(e.target.value);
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
        position={Position.Left}
        isConnectable={isConnectable}
        id="a"
        className="!w-0 !h-0 !bg-transparent !border-none"
      >
        <CustomLeftSVGElement color="#0EA5E9" />
      </Handle>
      {/* <div className={`w-[30rem] flex flex-col border border-dashed border-forefront-orange ${collapsed && 'rounded-md'} ${isHovered && 'scale-105 border-8 !border-solid !border-backdrop-orange !p-1 bg-white'} shadow-lg shadow-forefront-orange duration-300 ease-in-out`}>
        <div className={`flex flex-col justify-center items-start bg-backdrop-orange min-h-[4rem] ${collapsed && 'rounded-md'}`}>
          <div className="flex justify-between items-center w-full">
            <div className="flex justify-center items-center gap-1.5 px-2 py-1">
              <img src={serviceConnectorImg} alt="serviceConnectorImg" width={30} className="" />
              <div className="flex flex-col justify-center gap-0 text-forefront-orange">
                <p className="h4_Medium !font-base">Audience Selection</p>
                <p className="body_Regular">v0.01 {focusNodeId === data?.id && <Spin className="orange-champion-custom-spin ml-2" />}</p>
              </div>
            </div>
            <img src={collapsed ? expandImg : collapseImg} alt="collapseOrExpandImg" width={24} className="mr-4 cursor-pointer hover:scale-110 duration-300 ease-in-out" onClick={() => setCollapsed(!collapsed)} />
          </div>
        </div> */}
      <NodeHeader
        type="Initialization"
        label="AUDIENCE SELECTION"
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        isHovered={isHovered}
        width="30rem"
        dataID={data?.id}
      >
        {!collapsed && (
          <div className="bg-white px-8 py-4 flex flex-col gap-1">
            <div className="flex flex-col justify-center gap-6">
              {[
                {
                  heading: "Entry Audience",
                  subHeading: "Users will enter the journey as soon as they enter this audience"
                },
                {
                  heading: "Re-entry",
                  subHeading: "Can users enter the journey more than once?"
                }
              ].map(({ heading, subHeading }) => (
                <div className="flex flex-col justify-center gap-0.5">
                  <p className="body_Regular text-character !font-bold">
                    {heading}
                  </p>
                  <p className="text-secondary text-sm">{subHeading}</p>
                  {heading === "Entry Audience" ? (
                    <Select
                      className="nopan nodrag mt-2"
                      style={{
                        width: "100%",
                      }}
                      placeholder="select one country"
                      defaultValue={["50-70% LTV"]}
                      onChange={handleChange}
                      options={options}
                      optionRender={(option) => (
                        <div className="flex gap-2 items-center">
                          <div
                            role="img"
                            aria-label={option.data.label}
                            className="flex justify-center items-center"
                          >
                            <img
                              src={audienceImg}
                              alt={`audience-${option?.data?.label}`}
                              className="bg-primary rounded-md p-[0.25rem] w-[2rem]"
                            />
                          </div>
                          <p className="body_Regular">{option.data.label}</p>
                        </div>
                      )}
                    />
                  ) : (
                    <Radio.Group onChange={onChange} value={value} className="flex flex-col justify-center gap-1 text-character mt-2">
                    {["Only One Entry", "Unlimited Entries"].map((label) => (
                      <Radio value={label} className="text-sm">{label}</Radio>
                    ))}
                    </Radio.Group>
                  )}
                </div>
              ))}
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
      <Handle
        type="source"
        position={Position.Right}
        id="a"
        isConnectable={isConnectable}
        className="!bg-forefront-orange"
      >
        <CustomRightSVGElement color="#0EA5E9" />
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

export default KlaviyoPull;
