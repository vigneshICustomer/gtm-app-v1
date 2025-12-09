import { Handle, Position } from "@xyflow/react";
import { CaretDownFilled , DatabaseOutlined, RobotOutlined} from "@ant-design/icons"
import { useState } from "react";
import SemiCircleHandle from "../SemiCircleHandle";
import "../oGraphStyles.css"
import { Spin, Select } from "antd";
import { useRecoilValue } from "recoil";
import { championFocusNodeIdAtom } from "../../../store/atoms/ChampionTrackingAtoms";
import collapseImg from "../../../assets/images/collapseImg.png"
import expandImg from "../../../assets/images/expandImg.png"
import NodeHeader from "../NodeHeader";

const GenerateInterest = ({ data, isConnectable }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [collapsed, setCollapsed] = useState(false)

  const focusNodeId = useRecoilValue(championFocusNodeIdAtom)

  const [selectedValues, setSelectedValues] = useState([
    "Age",
    "Gender",
    "Zip Code",
    "Has Kids",
    "Is Married",
    "Abandoned Cart Item"
  ])

  const productCategory = [
    { category: "Security Packages", products: ["Security Starter", "Video Essentials", "Front Door Protection"] },
    { category: "Smart Home Products", products: ["Google Nest Cameras", "Google Nest Doorbell", "Google Nest Learning Thermostat", "Smart Locks", "Smart Light Bulbs", "Environmental Sensors"] },
    { category: "Monitoring Services", products: ["24/7 Intrusion Detection", "Environmental Monitoring", "Self-Monitoring Options"] },
    { category: "Environmental Hazard Protection", products: ["Smoke Detectors", "Carbon Monoxide Detectors", "Heat Detectors", "Water & Temperature Sensors"] }
  ]
  
  const [productState, setProductState] = useState(productCategory?.reduce((acc, { category, products }) => {
    acc[category] = [products?.[0]]
    return acc
  }, {}))

  const handleChange = (value) => {
    setSelectedValues(value)
  };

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
      {/* <div className={`w-[50rem] flex flex-col border border-dashed border-ai-text ${collapsed && 'rounded-md'} ${isHovered && 'scale-105 border-8 !border-solid !border-ai-bg !p-1 bg-white'} shadow-lg shadow-ai-text duration-300 ease-in-out`}>
        <div className={`flex flex-col justify-center items-start bg-ai-bg min-h-[4rem] ${collapsed && 'rounded-md'}`}>
          <div className="flex justify-between items-center w-full">
            <div className="flex justify-center items-center gap-1.5 px-2 py-1">
              <RobotOutlined className="text-ai-text h4_Medium" />
              <div className="flex flex-col justify-center gap-0 text-ai-text">
                <p className="h4_Medium !font-base">AI: Generate Interest Profile</p>
                <p className="body_Regular">v0.01 {focusNodeId === data?.id && <Spin className="ai-champion-custom-spin ml-2" />}</p>
              </div>
            </div>
            <img src={collapsed ? expandImg : collapseImg} alt="collapseOrExpandImg" width={24} className="mr-4 cursor-pointer hover:scale-110 duration-300 ease-in-out" onClick={() => setCollapsed(!collapsed)} />
          </div>
        </div> */}
      <NodeHeader
        type="Learning"
        label="AI: GENERATE INTEREST PROFILE"
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        isHovered={isHovered}
        width="50rem"
        dataID={data?.id}
      >
        {!collapsed && (
          <div className="bg-white px-8 py-4 flex flex-col gap-6">
            <div className="flex flex-col justify-center gap-2">
              <p className="h5_Regular text-character">Input Demographic Data</p>
              <Select
                mode="multiple"
                value={selectedValues}
                onChange={(value) => 
                  handleChange(value)
                }
                className="w-full border rounded nopan nodrag"
                placeholder="Select Department"
                options={[
                  "Age",
                  "Gender",
                  "Zip Code",
                  "Has Kids",
                  "Is Married",
                  "Abandoned Cart Item"
                ].map((item) => ({ label: item, value: item }))}
              />
            </div>
            <div className="grid grid-cols-1 gap-4">
              <div className="grid grid-cols-2 gap-4">
                <p className="h5_Regular text-character">Product Category</p>
                <p className="h5_Regular text-character">Products</p>
              </div>

              {productCategory?.map((item, index) => (
                <div key={index} className="grid grid-cols-2 gap-4 items-center">
                  <Select
                    value={item?.category}
                    key={item?.category}
                    className="nopan nodrag"
                  >
                    {productCategory?.map(({ category }) => (
                      <Select.Option key={category} value={category} disabled={true}>
                        {category}
                      </Select.Option>
                    ))}
                  </Select>

                  <Select
                    mode="multiple"
                    options={item?.products?.map(product => ({ label: product, value: product }))}
                    value={productState?.[item?.category]}
                    key={`${item?.category}_${index}`}
                    className="nopan nodrag"
                    onChange={(value) => {
                      setProductState(prevProduct => {
                        const updatedProducts = { ...prevProduct };
                        updatedProducts[item.category] = value;
                        return updatedProducts;
                      });
                    }}
                  />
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

export default GenerateInterest;
