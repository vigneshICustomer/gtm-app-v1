import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import deployImg from "../../assets/images/deployImg.png";
import saveImg from "../../assets/images/saveImg.png";
import shareImg from "../../assets/images/shareImg.png";
import testImg from "../../assets/images/testImg.png";
import stopImg from "../../assets/images/stopImg.png";
import WorkflowCustomButton from "./WorkflowCustomBtn.jsx";
import { ColorPicker, message, Spin } from "antd";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { championActiveHeadAtom, championEmailListAtom, championFocusNodeIdAtom, championTrackingDataAtom, currentProcessingRecordAtom, EmailListIndexAtom, lastRecordProcessedAtom, toggleTestAtom, workflowDataAtom } from "../../store/atoms/ChampionTrackingAtoms.js";
import axios from "axios";
import AgentCustomBtn from "../AgentCustomBtn/AgentCustomBtn.jsx";
import { LoadingOutlined } from '@ant-design/icons';
import { InsertWorkflows, StopWorkflow } from "../../services/championTrackingServices.js";

const startWorkflow = (data, currentIndex, setFocusNodeId, setChampionTrackingData, setCurrentIndex) => {
  console.log(data, "startWorkflowwwwwww")
  setChampionTrackingData(data)
  setFocusNodeId("decisionChangeCriteria")
}

export const handleEmail = async (currentEmail, currentIndex, setFocusNodeId, setChampionTrackingData, setCurrentIndex) => {
  if (!currentEmail) {
    return;
  }
  console.log("handleEmail for ", currentEmail)
  setFocusNodeId("oGraphMasterTableSearch")
  try {
    const config = {
      method: 'POST',
      url: 'https://api.icustomer.ai/v1/contact/champion-tracking',
      data: {
        email: currentEmail
      },
      headers: {
        accept: 'application/json',
        'api-key': 'y7RbL2xZ9uVgH3aFpK5qW8iU0sX1oJ6',
        'Content-Type': 'application/json',
      },
    };
    const response = await axios.request(config);
    if (response?.data) {
      console.log(response?.data)
      startWorkflow(response?.data, currentIndex, setFocusNodeId, setChampionTrackingData, setCurrentIndex)
    } else {
      message.error("Error Finding Response for current Email")
    }
  } catch (e) {
    console.error(`Error using champion tracking API: ${e}`)
  }
}

const WorkflowMainHeader = ({ data, colorPicked, setColorPicked, setSelectedRowID, setNodesList, setNewRecords, setIsCollapsed, testClicked, setTestClicked }) => {
  const [workflowData, setWorkflowData] = useRecoilState(workflowDataAtom)
  const [lastRecordProcessed, setLastRecordProcessed] = useRecoilState(lastRecordProcessedAtom)
  const [currentProcessingRecord, setCurrentProcessingRecord] = useRecoilState(currentProcessingRecordAtom)
  const [toggleTest, setToggleTest] = useRecoilState(toggleTestAtom)

  const [activeHead, setActiveHead] = useRecoilState(championActiveHeadAtom);
  // const [testClicked, setTestClicked] = useState(false);

  const EmailList = useRecoilValue(championEmailListAtom)
  const setChampionTrackingData = useSetRecoilState(championTrackingDataAtom)
  const setFocusNodeId = useSetRecoilState(championFocusNodeIdAtom)
  const [currentIndex, setCurrentIndex] = useRecoilState(EmailListIndexAtom)

  const { pathname } = useLocation()

  const btns = [
    {
      text: "Save",
      icon: saveImg,
    },
    {
      text: workflowData?.id ? "Stop" : "Test",
      icon: workflowData?.id ? stopImg : testImg,
    },
    {
      text: "Deploy",
      icon: deployImg,
    },
  ];

  const handleClick = async (index) => {
    console.log(index)
    if (index === 1 && !["/precision", "/pinpoint", "/smart-lead-segmentation"].includes(pathname)) {
      setCurrentIndex(0)
      if (pathname === "/conversion-platform") {
        setTestClicked(true)
        setFocusNodeId("klaviyoPull")
        // alert(JSON.stringify(workflowData))
        return;
      }
      if (workflowData?.id) { // Stop
        if (setIsCollapsed) {
          setIsCollapsed(true)
        }
        const responseStop = await StopWorkflow({ workflowID: workflowData?.id })
        console.log(responseStop?.data)
        setWorkflowData({
          ...workflowData,
          id: ""
        })
        setCurrentProcessingRecord(null)
        setLastRecordProcessed(null)
        window.location.reload()
      } else {                // Test
        if (setSelectedRowID && setNodesList && setNewRecords && setIsCollapsed) {
          setSelectedRowID(null)
          setNodesList(null)
          setNewRecords(null)
          setIsCollapsed(false)
        }
        const response = await InsertWorkflows({
          ...workflowData,
          name: pathname === "/conversion-platform"
                ? "Cart Abandonment Conversion"
                : pathname === "/time-triggered"
                ? "Time Triggered"
                : pathname === "/intent"
                ? "High Intent"
                : "Champion Tracking"
        })
        console.log("workflowID => ", response?.data?.id)
        setWorkflowData({
          ...workflowData,
          id: response?.data?.id
        })
      }
      setToggleTest(!toggleTest)
      // let currentEmail = EmailList[0]?.value
      // if (currentEmail) {
      //   handleEmail(currentEmail, currentIndex, setFocusNodeId, setChampionTrackingData, setCurrentIndex)
      // }
    }
  };

  useEffect(() => {
    if (pathname === "/conversion-platform") {
      setWorkflowData({
        id: "",
        schedule_config: {
          type: "interval",
          hour: 12,
          minute: 0,
          interval_value: 30,
          interval_unit: "minutes"
        },
      })
    } else if (pathname === "/time-triggered") {
      setWorkflowData({
        id: "",
        schedule_config: {
          type: "interval",
          hour: 12,
          minute: 0,
          interval_value: 30,
          interval_unit: "minutes"
        },
        pull_query: "SELECT Id, Name, Website FROM Account",
        aggregrator: 20,
        enrich_template: "2265a959-1607-4bba-8e27-e768aa0411f4"
      })
    } else if (pathname === "/intent") {
      setWorkflowData({
        id: "",
        schedule_config: {
          type: "interval",
          hour: 12,
          minute: 0,
          interval_value: 30,
          interval_unit: "minutes"
        },
        pull_query: "SELECT Id, Name, BillingCountry, Website FROM Account",
        set_variable: {
          blocks: [
            {
              id: "1",
              priority: 1,
              name: "Decision Makers",
              department: ["Management / Leadership / Owner"],
              level: ["C-level / CXO"]
            }
          ],
          max_leads_count: 10
        },
        aggregrator: 20
      })
    } else {
      setWorkflowData({
        id: "",
        schedule_config: {
          type: "interval",
          hour: 12,
          minute: 0,
          interval_value: 30,
          interval_unit: "minutes"
        },
        create_new_account: 1,
        pull_query: "SELECT Id, AccountID, Title, Level__c, Email, Phone, Salutation, FirstName, LastName FROM Contact WHERE (IC_Tracked__c = false)",
        tag_old_lead: {
          "IC_AgenticWorkflow__c": "Champion Tracking",
          "IC_Tracked__c": true
        }
      })
    }
  }, [])

  return (
    <>
      <div className="p-2 ml-3">
        <div className={`flex justify-start items-center pl-1 pr-4 border-b border-gray-300 ${activeHead !== 0 && 'fixed top-[5rem] w-full'}`}>
          {["Builder", "Log"].map((tab, index) => (
            <div
              key={index}
              className={`${
                activeHead === index
                  ? "text-[#2966BC] border-b-2 border-[#2966BC]"
                  : "text-gray-600"
              } px-4 py-2 text-sm cursor-pointer`}
              onClick={() => setActiveHead(index)}
            >
              {tab}
            </div>
          ))}
        </div>
        {activeHead === 0 && (
          <div className="flex w-full justify-between items-center p-2 mt-1 border border-2 bg-white rounded-lg">
            <p className="text-base">
              {data}
            </p>
            {
              currentProcessingRecord ? (
                <div>
                  Now Processing: <AgentCustomBtn otherClasses={"!hover:scale-100 !cursor-default !inline !bg-white !text-primary"}>
                    {currentProcessingRecord}
                  </AgentCustomBtn> <Spin indicator={<LoadingOutlined spin />} className="ml-2" />
                </div>
              ) :
              lastRecordProcessed ? (
                <div>
                Last Processed: <AgentCustomBtn otherClasses={"!hover:scale-100 !cursor-default !inline !bg-white !text-primary"}>
                  {lastRecordProcessed}
                </AgentCustomBtn>
              </div>
              ) : workflowData?.id ? (
                <div>
                Your Workflow is in run state <Spin indicator={<LoadingOutlined spin />} className="ml-2" />
              </div>
              ) : <></>}
            <div className="flex gap-1 items-center">
              <div className="flex items-center gap-2">
                {/* <p>{colorPicked || ""}</p> */}
                <ColorPicker defaultValue={colorPicked} trigger="hover" onChange={(color) => setColorPicked(color?.toHexString())} />
              </div>
              <img
                src={shareImg}
                alt="shareImg"
                width={30}
                className="hover:scale-110 duration-300 ease-in-out cursor-pointer"
              />
              <div className="flex gap-2">
                {btns.map((btnData, idx) => (
                  <WorkflowCustomButton
                    key={idx}
                    id={idx}
                    text={btnData.text}
                    icon={btnData.icon}
                    onClick={() => handleClick(idx)}
                    testClicked={testClicked}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default WorkflowMainHeader;
