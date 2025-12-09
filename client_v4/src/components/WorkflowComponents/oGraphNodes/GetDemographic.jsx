import { Handle, Position } from "@xyflow/react";
import { CaretDownFilled , DatabaseOutlined} from "@ant-design/icons"
import { useState, useEffect } from "react";
import SemiCircleHandle from "../SemiCircleHandle";
import "../oGraphStyles.css"
import { Select, Spin } from "antd";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { championFocusNodeIdAtom, workflowDataAtom } from "../../../store/atoms/ChampionTrackingAtoms";
import collapseImg from "../../../assets/images/collapseImg.png"
import expandImg from "../../../assets/images/expandImg.png"
import { getTenantId } from "../../../helpers/utilFunctions";
import { getEnrichTemplateData } from "../../../services/Settings";
import { loginToken } from "../../../store/atoms/AuthUserAtoms";
import NodeHeader from "../NodeHeader";
const GetDemographic = ({ data, isConnectable }) => {
  const [dataSource, setDataSource] = useState([])
  const [isHovered, setIsHovered] = useState(false);
  const [collapsed, setCollapsed] = useState(false)
  const jwtToken = useRecoilValue(loginToken)

  const focusNodeId = useRecoilValue(championFocusNodeIdAtom)
  const setWorkflowData = useSetRecoilState(workflowDataAtom)

  useEffect(() => {
    const fetchEnrichTemplateData = async () => {
      const tenant_id = getTenantId(jwtToken)
      try{
          const response = await getEnrichTemplateData({tenant_id})
          const enrich_templates = response?.data?.data
          // console.log({enrich_templates})
          if(response.data.status = "success"){
            const filteredTemplates = enrich_templates
            console.log({filteredTemplates})
            setDataSource(filteredTemplates)
          } else {
              message.error(response.data.message)
          }          
      } catch (e) {
          console.error(e)
      }
    }
    fetchEnrichTemplateData()
  }, [])

  const handleEnrich = (value) => {
    setWorkflowData(prevWorkflowData => ({
      ...prevWorkflowData,
      enrich_template: value
    }))
  }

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
        color="#6D28D9"
      />
      {/* <div className={`w-[25rem] flex flex-col border border-dashed border-main-purple ${collapsed && 'rounded-md'} ${isHovered && 'scale-105 border-8 !border-solid !border-light-purple !p-1 bg-white'} shadow-lg shadow-main-purple duration-300 ease-in-out`}>
        <div className={`flex flex-col justify-center items-start bg-light-purple min-h-[4rem] ${collapsed && 'rounded-md'}`}>
          <div className="flex justify-between items-center w-full">
            <div className="flex justify-center items-center gap-1.5 px-2 py-1">
              <DatabaseOutlined className="text-main-purple h4_Medium" />
              <div className="flex flex-col justify-center gap-0 text-main-purple">
                <p className="h4_Medium !font-base">oGraph: Get Demographic Data</p>
                <p className="body_Regular">v0.01 {focusNodeId === data?.id && <Spin className="purple-champion-custom-spin ml-2" />}</p>
              </div>
            </div>
            <img src={collapsed ? expandImg : collapseImg} alt="collapseOrExpandImg" width={24} className="mr-4 cursor-pointer hover:scale-110 duration-300 ease-in-out" onClick={() => setCollapsed(!collapsed)} />
          </div>
        </div> */}
      <NodeHeader
        type="oGraphOperations"
        label="oGraph: GET DEMOGRAPHIC DATA"
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        isHovered={isHovered}
        width="30rem"
        dataID={data?.id}
      >
        {!collapsed && (
          <div className="bg-white px-8 py-4 flex flex-col gap-2">
            <p className="h5_Regular text-character">
              Select a Template
            </p>
            <Select
              placeholder={`Select from Enrich Templates`}
              options={dataSource?.map(({ name, id }) => ({ label: name, value: id }))}
              className="nopan nodrag w-full"
              onChange={(value) => handleEnrich(value)}
            />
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
        color="#6D28D9"
      />
    </div>
  );
}

export default GetDemographic;
