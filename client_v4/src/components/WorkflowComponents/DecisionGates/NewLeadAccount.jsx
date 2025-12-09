import { Handle, Position } from "@xyflow/react";
import decisionImg from "../../../assets/images/decisionImg.png"
import { CaretDownFilled } from "@ant-design/icons"
import { useState, useEffect } from "react";
import SemiCircleHandle from "../SemiCircleHandle";
import { CheckAccountExists } from "../../../services/championTrackingServices";
import { useRecoilState, useRecoilValue } from "recoil";
import { championFocusNodeIdAtom, championTrackingDataAtom } from "../../../store/atoms/ChampionTrackingAtoms";
import { message, Spin } from "antd";
import { jwtDecode } from "jwt-decode";
import "../oGraphStyles.css"
import { loginToken } from "../../../store/atoms/AuthUserAtoms";
import NodeHeader from "../NodeHeader";
const NewLeadAccount = ({ data, isConnectable }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [focusNodeId, setFocusNodeId] = useRecoilState(championFocusNodeIdAtom)
    const [championTrackingData, setChampionTrackingData] = useRecoilState(championTrackingDataAtom)
    const jwtToken = useRecoilValue(loginToken)

    const checkAccountExists = async (email) => {
      const response = await CheckAccountExists({
        email,
        account: championTrackingData?.current_company
      })
      if (response?.data) {
        console.log(response?.data?.responseData);
        const { totalSize, records } = response?.data?.responseData
        if (totalSize && totalSize > 0 && records && records?.length > 0) { // Account Exists

          // Get Account ID
          // Generally url is of form 
          // "/services/data/v60.0/sobjects/Account/001an00000BwMg9AAF"

          const url = records[0]?.attributes?.url;
          if (url) {
            const splitURL = url?.split("/");
            const accountID = splitURL[splitURL?.length - 1];
            console.log("Account ID: ", accountID)
            const updatedData = {
              ...championTrackingData,
              newLeadAccountID: accountID
            }
            setChampionTrackingData(updatedData)
            setFocusNodeId("serviceConnectorAppend3")
          }
        } else { // Account Does Not Exist
          console.log("Account Does Not Exist")
          setFocusNodeId("decisionCreateNewAccount")
        }
      }
    }

    useEffect(() => {
      if (focusNodeId !== "decisionNewLeadAccount") {
        return;
      }
      
      if (!championTrackingData?.current_company) {
        // message.error("Unable to track Account Name")
        return;
      }

      const user = jwtDecode(jwtToken)
      if (!user) {
        message.error("Unable to track User's Credentials. Please try again!")
        return;
      }

      checkAccountExists(user?.email)
    }, [focusNodeId])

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
            New Lead Account Exists?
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
                  New Lead Account Exists? {focusNodeId === data?.id && <Spin className="primary-champion-custom-spin ml-2" />}
                </p>
              </div>
            </div>
            </div>
          </div> */}
          <NodeHeader
            type="Branch"
            label="DECISION GATE: NEW LEAD ACCOUNT EXISTS?"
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

export default NewLeadAccount