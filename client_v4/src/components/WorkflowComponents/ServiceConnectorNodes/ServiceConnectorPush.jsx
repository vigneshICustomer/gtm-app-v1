import { Handle, Position } from "@xyflow/react";
import { CaretDownFilled } from "@ant-design/icons"
import serviceConnectorImg from "../../../assets/images/serviceConnectorImg.png" 
import SemiCircleHandle from "../SemiCircleHandle";
import { useState, useEffect } from "react";
import collapseImg from "../../../assets/images/collapseImg.png";
import expandImg from "../../../assets/images/expandImg.png"
import AgentCustomBtn from "../../AgentCustomBtn/AgentCustomBtn";
import { CreateTempTable, DropCreatedTable, InsertIntoTempTable, SfPush } from "../../../services/championTrackingServices";
import { message, Spin } from "antd";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { championFocusNodeIdAtom, championTrackingDataAtom, EmailListIndexAtom } from "../../../store/atoms/ChampionTrackingAtoms";
import { jwtDecode } from "jwt-decode";
import "../oGraphStyles.css"
import { loginToken } from "../../../store/atoms/AuthUserAtoms";
import NodeHeader from "../NodeHeader";
const ServiceConnectorPush = ({ data, isConnectable, normal }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

  const focusNodeId = useRecoilValue(championFocusNodeIdAtom)
  const [championTrackingData, setChampionTrackingData] = useRecoilState(championTrackingDataAtom)
  const setFocusNodeId = useSetRecoilState(championFocusNodeIdAtom)
  const [currentIndex, setCurrentIndex] = useRecoilState(EmailListIndexAtom)
  const jwtToken = useRecoilValue(loginToken)

  const enableIDs = [
    "serviceConnectorPushAccount",
    "serviceConnectorPushLead1",
    "serviceConnectorPushLead2",
    "serviceConnectorPushLead3"
  ]

  useEffect(() => {
    if 
      (
        focusNodeId &&
        enableIDs.includes(focusNodeId) && 
        focusNodeId === data?.id
      )
    {
      handleCreateTempTable()
    }
  }, [focusNodeId])

  const handleCreateTempTable = async () => {
    if (!championTrackingData) {
      // message.error("No Data to Push to Salesforce!")
      return;
    }

    const user =  jwtDecode(jwtToken)
    if (!user || !user?.email) {
      message.error("Unable to track User's Credentials. Please try again!")
      return;
    }

    const response = await CreateTempTable({
      email: user?.email?.replace(/[@.]/g, "_"),
      object: focusNodeId?.includes("serviceConnectorPushLead") ? "contact" : "account" // account OR contact
    })
    if (response?.data) {
      const tableName = response?.data
      let payload
      if (focusNodeId?.includes("serviceConnectorPushLead")) {
        payload = {
          tableName,
          object: "contact",
          salutation: null,
          first_name: championTrackingData["person.firstName"],
          last_name: championTrackingData["person.lastName"],
          job_title: championTrackingData?.job_title,
          job_level: championTrackingData?.job_level,
          email: championTrackingData?.email,
          phone: null,
          account_id: championTrackingData?.newLeadAccountID
        }
      } else {
        payload = {
          tableName,
          object: "account",
          account_url: championTrackingData["company.websiteUrl"],
          account_phone: championTrackingData["company.phone"],
          account_name: championTrackingData["company.name"],
          account_industry: championTrackingData["company.industry"],
          account_addressstreet: championTrackingData["company.headquarter.street1"],
          account_addressstate: null,
          account_addresszip: championTrackingData["company.headquarter.postalCode"],
          account_country: championTrackingData["company.headquarter.country"],
          account_addresscity: championTrackingData["company.headquarter.city"]
        }
      }
      console.log(payload)
      const responseInsert = await InsertIntoTempTable(payload)

      // ----- For Contact -------
      // salutation: "Mr.",
      // first_name: "Jenish",
      // last_name: "J",
      // job_title: "FS Engineer",
      // job_level: "Creative",
      // email: "jenish@awesome.ai",
      // phone: null,
      // account_id: "001an00000C0R9QAAV"
      // ----- For Contact -------

      // ----- For Account -------
      // account_url: 'https://www.awesome.ai/',
      // account_phone: '+1 617 651 2249',
      // account_name: 'Awesome',
      // account_industry: 'Technology, Information and Internet',
      // account_addressstreet: null,
      // account_addressstate: null,
      // account_addresszip: null,
      // account_country: 'US',
      // account_addresscity: 'San Francisco '
      // ----- For Account -------

      if (responseInsert?.data) {
        const actualTableName = tableName?.replace("webhook_response.", "")
        console.log(actualTableName)
        console.log(responseInsert?.data)
        const responsePush = await SfPush({
          email: user?.email,
          object: focusNodeId?.includes("serviceConnectorPushLead") ? "contact" : "account", // account OR contact
          tableName: actualTableName
        })
        if (responsePush?.data) {
          console.log(responsePush?.data)
          const { responseData } = responsePush?.data;
          console.log(responseData)
          if (responseData && responseData[0]) {
            if (responseData[0][0]?.success) {
              console.log("Pushed Data Successfully")
              message.success("Pushed Data Successfully!")
              if (focusNodeId === "serviceConnectorPushAccount") {
                const accountID = responseData[0][0]?.id
                const updatedData = {
                  ...championTrackingData,
                  newLeadAccountID: accountID
                }
                setChampionTrackingData(updatedData)
                setFocusNodeId("serviceConnectorAppend2")
              } else {
                setCurrentIndex(currentIndex+1)
                setFocusNodeId("serviceConnectorPull")
              }
            } else {
              const errMessage = responseData[0][0]?.errors[0]?.statusCode
              console.error(`Error while pushing to Salesforce: ${errMessage}`)
              if (errMessage === "DUPLICATES_DETECTED") {
                message.error("This Account Already Exists in your Salesforce instance")
              } else {
                message.error(errMessage || "Some Error Occured While Pushing Data")
              }
            }
          } else {
            console.error("Unexpected Error")
          }
        }
      }
      const dropResponse = await DropCreatedTable({
        tableName
      })
      if (dropResponse?.data) {
        console.log(`${tableName} Dropped`)
      }
    }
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
      >
        <CaretDownFilled className="-ml-[0.6rem] text-2xl absolute -bottom-3 text-forefront-orange" />
      </Handle> */}
      <SemiCircleHandle
        type="target"
        position={Position.Top}
        id="a"
        isConnectable={isConnectable}
        color="#2563EB"
      />
      {/* <div className={`w-[25rem] flex flex-col border border-dashed border-forefront-orange ${collapsed && 'rounded-md'} ${isHovered && 'scale-105 border-8 !border-solid !border-backdrop-orange !p-1 bg-white'} shadow-lg shadow-forefront-orange duration-300 ease-in-out`}>
        <div className={`flex flex-col justify-center items-start bg-backdrop-orange min-h-[4rem] ${collapsed && 'rounded-md'}`}>
          <div className="flex justify-between items-center w-full">
            <div className="flex justify-center items-center gap-0.5 p-1">
              <img src={serviceConnectorImg} alt="serviceConnectorImg" width={30} className="" />
              <div className="flex flex-col justify-center gap-1 text-forefront-orange">
                <div className="flex flex-col gap-0 h4_Medium !font-base">
                  <p className="">Service Connector:</p>
                  <p className="-mt-1">{
                    data?.id?.includes("serviceConnectorPushLead")
                    ? "Push New Lead Data"
                    : data?.id?.includes("serviceConnectorPushAccount")
                    ? "Push New Account Data"
                    : normal
                    ? "Push Lead Data"
                    : "Push to SFDC"
                  }</p>
                </div>
                <p className="body_Regular">v0.01 {focusNodeId === data?.id && <Spin className="orange-champion-custom-spin ml-2" />}</p>
              </div>
            </div> */}
            {/* <img src={collapsed ? expandImg : collapseImg} alt="collapseOrExpandImg" width={24} className="mr-4 cursor-pointer hover:scale-110 duration-300 ease-in-out" onClick={() => setCollapsed(!collapsed)} /> */}
          {/* </div>
        </div> */}
        {/* {!collapsed && (
          <div className="bg-white px-8 py-4 flex flex-col gap-2">
            <AgentCustomBtn otherClasses={"!w-fit"} onClick={handleCreateTempTable}>
              Create Temp Table
            </AgentCustomBtn>
          </div>
        )} */}
      {/* </div> */}
      <NodeHeader
        type="DataConnector"
        label={`SERVICE CONNECTOR: ${data?.id?.includes("serviceConnectorPushLead")
                    ? "Push New Lead Data"
                    : data?.id?.includes("serviceConnectorPushAccount")
                    ? "Push New Account Data"
                    : normal
                    ? "Push Lead Data"
                    : "Push to SFDC"}`}
        isHovered={isHovered}
        width="25rem"
        dataID={data?.id}
      />
      {/* <Handle
        type="source"
        position={Position.Bottom}
        id="a"
        isConnectable={isConnectable}
        className="!bg-forefront-orange"
      /> */}
      <SemiCircleHandle
        type="source"
        position={Position.Bottom}
        id="a"
        isConnectable={isConnectable}
        color="#2563EB"
      />
    </div>
  );
}

export default ServiceConnectorPush;
