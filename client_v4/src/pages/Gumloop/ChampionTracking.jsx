import {
    Background,
    Controls,
    ReactFlow,
    ReactFlowProvider,
    addEdge,
    applyEdgeChanges,
    applyNodeChanges,
    useReactFlow,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useCallback, useEffect, useState } from "react";
import "./Champion.css"


import Alert from "../../components/WorkflowComponents/Alert.jsx";
import ChangeCriteria from "../../components/WorkflowComponents/DecisionGates/ChangeCriteria.jsx";
import CreateNewAccount from "../../components/WorkflowComponents/DecisionGates/CreateNewAccount.jsx";
import NewLeadAccount from "../../components/WorkflowComponents/DecisionGates/NewLeadAccount.jsx";
import ServiceConnectorAppend from "../../components/WorkflowComponents/ServiceConnectorNodes/ServiceConnectorAppend.jsx";
import ServiceConnectorPull from "../../components/WorkflowComponents/ServiceConnectorNodes/ServiceConnectorPull.jsx";
import ServiceConnectorPush from "../../components/WorkflowComponents/ServiceConnectorNodes/ServiceConnectorPush.jsx";
import Stop from "../../components/WorkflowComponents/Stop.jsx";
import SetVariableOldLead from "../../components/WorkflowComponents/TagNodes/SetVariableOldLead.jsx";
import TimeTrigger from "../../components/WorkflowComponents/TimeTrigger.jsx";
import GetAccount from "../../components/WorkflowComponents/oGraphNodes/GetAccount.jsx";
import GetNewLead from "../../components/WorkflowComponents/oGraphNodes/GetNewLead.jsx";
import MasterTableSearch from "../../components/WorkflowComponents/oGraphNodes/MasterTableSearch.jsx";

import WorkflowMainHeader, { handleEmail } from "../../components/WorkflowComponents/WorkflowMainHeader.jsx";

import companyImg from "../../assets/images/companyImg.png";
import hubspotImg from "../../assets/images/hubspot.png";
import slackImg from "../../assets/images/slackLogo.png";

import WorkflowCustomEdge from "../../components/WorkflowComponents/WorkflowCustomEdge.jsx";

import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import {
    chatModeAtom,
    sideNavContentAtom,
} from "../../store/atoms/MainAtoms.js";
import {
    progCollapsibleAtom,
    progContactAtom,
    progFinalAtom,
    progFitEntireAtom,
    progFocusNodeIdAtom,
    progInputAtom,
    progNewNodeAtom,
    progPolledContentAtom,
    progSlackAtom,
    progTestEmailAtom,
    progTestLoadingAtom,
} from "../../store/index.js";

import { DoubleLeftOutlined, DoubleRightOutlined } from "@ant-design/icons";
import ProgRightSider from "../../components/ProgGumloopComponents/ProgRightSider.jsx";
import CustomCircleEdge from "../../components/WorkflowComponents/CustomCircleEdge.jsx";

import { championFocusNodeIdAtom, championEmailListAtom, championTrackingDataAtom, EmailListIndexAtom, workflowDataAtom, lastRecordProcessedAtom, toggleTestAtom, championActiveHeadAtom, currentProcessingRecordAtom } from "../../store/atoms/ChampionTrackingAtoms.js";
import { CheckProcessingRecords, CheckWorkflow } from "../../services/championTrackingServices.js";
import Logs from "../../components/WorkflowComponents/Logs.jsx";
import WorkflowRightSider from "../../components/WorkflowComponents/WorkflowRightSider.jsx";

const initialNodes = [
  {
    id: "timeTrigger",
    type: "timeTrigger",
    position: { x: -1901.6462125256126, y: -893.8357584956069 },
    borderColor: "#16A34A"
  },
  {
    id: "serviceConnectorPull",
    type: "serviceConnectorPull",
    position: { x: -1157.1475496220014, y: -840.4296799654657 },
    borderColor: "#2563EB"
  },
  {
    id: "serviceConnectorPushLead1",
    type: "serviceConnectorPush",
    position: { x: -524.2673880661225, y: 1595.1288127387459 },
    borderColor: "#2563EB",
    label: "Service Connector: Push New Lead Data"
  },
  {
    id: "serviceConnectorPushLead2",
    type: "serviceConnectorPush",
    position: { x: 362.8996862157975, y: 2112.2428627509958 },
    borderColor: "#2563EB",
    label: "Service Connector: Push New Lead Data"
  },
  {
    id: "serviceConnectorPushLead3",
    type: "serviceConnectorPush",
    position: { x: 1115.6584676923653, y: 1282.2519088548675 },
    borderColor: "#2563EB",
    label: "Service Connector: Push New Lead Data"
  },
  {
    id: "serviceConnectorPushAccount",
    type: "serviceConnectorPush",
    position: { x: 357.18852586605954, y: 1510.5171372916059 },
    borderColor: "#2563EB",
    label: "Service Connector: Push New Account Data"
  },
  {
    id: "serviceConnectorAppend1",
    type: "serviceConnectorAppend",
    position: { x: -484.28398274346927, y: 1225.9499936550944 },
    borderColor: "#2563EB",
    label: "Service Connector: Append Old Lead Data"
  },
  {
    id: "serviceConnectorAppend2",
    type: "serviceConnectorAppend",
    position: { x: 401.73557659401456, y: 1787.018336634413 },
    borderColor: "#2563EB",
    label: "Service Connector: Append Old Lead Data"
  },
  {
    id: "serviceConnectorAppend3",
    type: "serviceConnectorAppend",
    position: { x: 1154.7156279752753, y: 900.5486030271564 },
    borderColor: "#2563EB",
    label: "Service Connector: Append Old Lead Data"
  },
  {
    id: "oGraphMasterTableSearch",
    type: "oGraphMasterTableSearch",
    position: { x: 317.8468044026441, y: -517.8663801462485 },
    borderColor: "#6D28D9",
    label: "oGraph: Master Table Search"
  },
  {
    id: "oGraphGetNewLead",
    type: "oGraphGetNewLead",
    position: { x: 499.2548239903781, y: 317.4079502905025 },
    borderColor: "#6D28D9",
    label: "oGraph: Get New Lead Data"
  },
  {
    id: "oGraphGetAccountData",
    type: "oGraphGetAccountData",
    position: { x: 341.2000787510806, y: 1238.2260922418245 },
    borderColor: "#6D28D9",
    label: "oGraph: Get Account Data"
  },
  {
    id: "decisionChangeCriteria",
    type: "decisionChangeCriteria",
    position: { x: 111.53565216806305, y: -249.627411995189 },
    borderColor: "#C2410C",
    label: "Decision Gate: Change Criteria?"
  },
  {
    id: "decisionNewLeadAccount",
    type: "decisionNewLeadAccount",
    position: { x: 590.5466257430073, y: 560.3134161152229 },
    borderColor: "#C2410C",
    label: "Decision Gate: New Lead Account Exists?"
  },
  {
    id: "decisionCreateNewAccount",
    type: "decisionCreateNewAccount",
    position: { x: 57.28065722798851, y: 906.0518301037869 },
    borderColor: "#C2410C",
    label: "Decision Gate: Create New Account?"
  },
  {
    id: "stop",
    type: "stop",
    position: { x: -345.2293995678146, y: 63.734658381750364 },
    borderColor: "#1E293B"
  },
  {
    id: "tagSetVariable",
    type: "tagSetVariable",
    position: { x: 1130.5796851095477, y: -172.9571551125132 },
    borderColor: "#78350F",
    label: "Tag: Set Variable on Old Lead Data"
  },
  {
    id: "alert1",
    type: "alert",
    position: { x: -443.0097796687417, y: 1854.0417030471074 },
    borderColor: "#1E293B",
    label: "Alert"
  },
  {
    id: "alert2",
    type: "alert",
    position: { x: 443.00977966874154, y: 2387.5107777879607 },
    borderColor: "#1E293B",
    label: "Alert"
  },
  {
    id: "alert3",
    type: "alert",
    position: { x: 1194.2002756287823, y: 1555.3967661163856 },
    borderColor: "#1E293B",
    label: "Alert"
  },
];

const initialEdges = [
  {
    id: "timeTrigger->serviceConnectorPull",
    source: "timeTrigger",
    target: "serviceConnectorPull",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "serviceConnectorPull->oGraphMasterTableSearch",
    source: "serviceConnectorPull",
    target: "oGraphMasterTableSearch",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "oGraphMasterTableSearch->decisionChangeCriteria",
    source: "oGraphMasterTableSearch",
    target: "decisionChangeCriteria",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "decisionChangeCriteria->stop",
    source: "decisionChangeCriteria",
    target: "stop",
    sourceHandle: "a",
    animated: true,
    data: {
      label: "Criteria Not Met",
      // translatePercentage: "translate(120%, -520%)",
    },
    type: "circle-edge",
  },
  {
    id: "decisionChangeCriteria->tagSetVariable",
    source: "decisionChangeCriteria",
    target: "tagSetVariable",
    sourceHandle: "a",
    animated: true,
    data: {
      label: "Criteria Met",
      // translatePercentage: "translate(-250%, -520%)",
    },
    type: "circle-edge",
  },
  {
    id: "tagSetVariable->oGraphGetNewLead",
    source: "tagSetVariable",
    target: "oGraphGetNewLead",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "oGraphGetNewLead->decisionNewLeadAccount",
    source: "oGraphGetNewLead",
    target: "decisionNewLeadAccount",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "decisionNewLeadAccount->decisionCreateNewAccount",
    source: "decisionNewLeadAccount",
    target: "decisionCreateNewAccount",
    sourceHandle: "a",
    animated: true,
    data: {
      label: "No",
      // translatePercentage: "translate(1000%, -590%)",
    },
    type: "circle-edge",
  },
  {
    id: "decisionCreateNewAccount->serviceConnectorAppend1",
    source: "decisionCreateNewAccount",
    target: "serviceConnectorAppend1",
    sourceHandle: "a",
    animated: true,
    data: {
      label: "No",
      // translatePercentage: "translate(1000%, -530%)",
    },
    type: "circle-edge",
  },
  {
    id: "serviceConnectorAppend1->serviceConnectorPushLead1",
    source: "serviceConnectorAppend1",
    target: "serviceConnectorPushLead1",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "serviceConnectorPushLead1->alert1",
    source: "serviceConnectorPushLead1",
    target: "alert1",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "decisionCreateNewAccount->oGraphGetAccountData",
    source: "decisionCreateNewAccount",
    target: "oGraphGetAccountData",
    sourceHandle: "a",
    animated: true,
    data: {
      label: "Yes",
      // translatePercentage: "translate(-600%, -550%)",
    },
    type: "circle-edge",
  },
  {
    id: "oGraphGetAccountData->serviceConnectorPushAccount",
    source: "oGraphGetAccountData",
    target: "serviceConnectorPushAccount",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "serviceConnectorPushAccount->serviceConnectorAppend2",
    source: "serviceConnectorPushAccount",
    target: "serviceConnectorAppend2",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "serviceConnectorAppend2->serviceConnectorPushLead2",
    source: "serviceConnectorAppend2",
    target: "serviceConnectorPushLead2",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "serviceConnectorPushLead2->alert2",
    source: "serviceConnectorPushLead2",
    target: "alert2",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "decisionNewLeadAccount->serviceConnectorAppend3",
    source: "decisionNewLeadAccount",
    target: "serviceConnectorAppend3",
    sourceHandle: "a",
    animated: true,
    data: {
      label: "Yes",
      // translatePercentage: "translate(-1300%, -570%)",
    },
    type: "circle-edge",
  },
  {
    id: "serviceConnectorAppend3->serviceConnectorPushLead3",
    source: "serviceConnectorAppend3",
    target: "serviceConnectorPushLead3",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "serviceConnectorPushLead3->alert3",
    source: "serviceConnectorPushLead3",
    target: "alert3",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
];

const nodeTypes = {
  timeTrigger: (data) => <TimeTrigger data={data} />,
  oGraphMasterTableSearch: (data) => <MasterTableSearch data={data} />,
  decisionChangeCriteria: (data) => <ChangeCriteria data={data} />,
  stop: (data) => <Stop data={data} />,
  tagSetVariable: (data) => <SetVariableOldLead data={data} />,
  oGraphGetNewLead: (data) => <GetNewLead data={data} />,
  decisionNewLeadAccount: (data) => <NewLeadAccount data={data} />,
  decisionCreateNewAccount: (data) => <CreateNewAccount data={data} />,
  serviceConnectorAppend: (data) => <ServiceConnectorAppend data={data} />,
  serviceConnectorPush: (data) => <ServiceConnectorPush data={data} />,
  alert: (data) => <Alert data={data} />,
  oGraphGetAccountData: (data) => <GetAccount data={data} />,
  serviceConnectorPull: (data) => <ServiceConnectorPull data={data} />,
};

const edgeTypes = {
  "start-end": WorkflowCustomEdge,
  "circle-edge": CustomCircleEdge
};

export const Flow = (props) => {
  const { fitView, getNode } = useReactFlow();
  const [focusNodeId, setFocusNodeId] = useRecoilState(championFocusNodeIdAtom);
  const [championTrackingData, setChampionTrackingData] = useRecoilState(championTrackingDataAtom)
  const EmailList = useRecoilValue(championEmailListAtom)
  const [currentIndex, setCurrentIndex] = useRecoilState(EmailListIndexAtom)

  const handleAPICalls = () => {
    switch(focusNodeId) {
      case "decisionChangeCriteria":
        console.log("Here")
        if (
          (championTrackingData?.person && championTrackingData?.person === null) ||
          (championTrackingData?.champion_status === false)
        ) { // Criteria Not Met
          setTimeout(() => {
            setFocusNodeId("stop")
          }, 2000)
        } else { // Criteria Met
          setTimeout(() => {
            setFocusNodeId("tagSetVariable")
          }, 2000)
        }
        break;
      case "stop":
        setCurrentIndex(currentIndex+1)
        setTimeout(() => {
          setFocusNodeId("serviceConnectorPull")
        }, 1000)
        break;
      case "serviceConnectorPull":
        setTimeout(() => {
          // For next Email
          if (currentIndex !== EmailList?.length) {
            handleEmail(EmailList[currentIndex]?.value, currentIndex, setFocusNodeId, setChampionTrackingData, setCurrentIndex)
          } else {
            setFocusNodeId("whole")
          }
        }, 1000)
        break;
      case "tagSetVariable":
        setTimeout(() => {
          setFocusNodeId("oGraphGetNewLead")
        }, 1000)
        break;
      case "oGraphGetNewLead":
        setTimeout(() => {
          setFocusNodeId("decisionNewLeadAccount")
        }, 2000)
        break;
      case "serviceConnectorAppend3": // New Lead Account Exists -> Yes
        setTimeout(() => {
          setFocusNodeId("serviceConnectorPushLead3")
        }, 2000)
        break;
      case "serviceConnectorAppend1":
        setTimeout(() => {
          setFocusNodeId("serviceConnectorPushLead1")
        }, 2000)
        break;
      case "oGraphGetAccountData":
        setTimeout(() => {
          setFocusNodeId("serviceConnectorPushAccount")
        }, 2000)
        break;
      case "serviceConnectorAppend2":
        setTimeout(() => {
          setFocusNodeId("serviceConnectorPushLead2")
        }, 2000)
        break;
      default:
        break;
    }
  }

  useEffect(() => {
    if (focusNodeId) {
      if (focusNodeId === "whole") {
        fitView({ duration: 800 });
      } else {
        const node = getNode(focusNodeId);
        if (node) {
          fitView({ nodes: [node], duration: 800 });
        }
        // handleAPICalls()
      }
      // setFocusNodeId(null);
    }
  }, [focusNodeId, fitView, getNode]);

  return (
    <ReactFlow {...props}
      style={{ backgroundColor: props?.colorPicked }}
    >
      <Controls position="bottom-right" />
      <Background variant="dots" gap={20} size={1} />
    </ReactFlow>
  );
};

const ChampionTracking = () => {
  const setChatMode = useSetRecoilState(chatModeAtom);
  const setSideNavContent = useSetRecoilState(sideNavContentAtom);
  const [newNode, setNewNode] = useRecoilState(progNewNodeAtom);
  const [contact, setContact] = useRecoilState(progContactAtom);
  const [slack, setSlack] = useRecoilState(progSlackAtom);
  const [fitEntire, setFitEntire] = useRecoilState(progFitEntireAtom);
  const setFocusNodeId = useSetRecoilState(championFocusNodeIdAtom);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [testLoading, setTestLoading] = useRecoilState(progTestLoadingAtom);
  const setPolledContent = useSetRecoilState(progPolledContentAtom);
  const setTestEmail = useSetRecoilState(progTestEmailAtom);

  const setEmailList = useSetRecoilState(championEmailListAtom)

  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);

  const setProgFinal = useSetRecoilState(progFinalAtom);
  const setProgInput = useSetRecoilState(progInputAtom);

  const onNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    [setNodes]
  );
  const onEdgesChange = useCallback(
    (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    [setEdges]
  );
  const onConnect = useCallback(
    (connection) => setEdges((eds) => addEdge(connection, eds)),
    [setEdges]
  );

  useEffect(() => {
    console.log(nodes);
  }, [nodes]);

  const [workflowData, setWorkflowData] = useRecoilState(workflowDataAtom)
  const setLastRecordProcessed = useSetRecoilState(lastRecordProcessedAtom)
  const setCurrentProcessingRecord = useSetRecoilState(currentProcessingRecordAtom)
  const toggleTest = useRecoilValue(toggleTestAtom)
  let intervalId = null;
  const [newRecords, setNewRecords] = useState([]);
  const [nodesList, setNodesList] = useState(null);
  const [nodeLogs, setNodeLogs] = useState(null)
  const [selectedRowID, setSelectedRowID] = useState(null)

  const checkRecordStatus = async (workflowId) => {
    if (!workflowId) return;
  
    const response = await CheckProcessingRecords({ workflowId });
    console.log(response?.data);
    const records = response?.data;
  
    if (!records || records.length <= 0) return;

    setNewRecords(records);
  
    let hasProcessingRecord = false;
  
    records.forEach(record => {
      const { status } = record;
  
      if (status === "processing") {
        hasProcessingRecord = true;
  
        setCurrentProcessingRecord(record?.data?.Email);
        console.log("Setting focus to ", record?.node_in_focus?.at(-1));
        setFocusNodeId(record?.node_in_focus?.at(-1));
      }
    });
  
    // If there are no processing records, set the last processed email
    if (!hasProcessingRecord) {
      setCurrentProcessingRecord(null);
      setLastRecordProcessed(records[0]?.data?.Email); // Set the first record as the last processed
      setFocusNodeId("whole");
    }
  };
  

  const checkForExistingWorkflow = async () => {
    const response = await CheckWorkflow()
    console.log(response?.data)
    const existingWorkflows = response?.data?.filter(workflow => workflow?.name === "Champion Tracking")
    if (!existingWorkflows || !(existingWorkflows?.length > 0)) {
      console.log("No Workflows Exist")
      clearInterval(intervalId);
      intervalId = null;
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
      setCurrentProcessingRecord(null);
      setLastRecordProcessed(null);
      return;
    }
    setWorkflowData({
      ...workflowData,
      id: existingWorkflows[0]?.id
    })
    checkRecordStatus(existingWorkflows[0]?.id)
  }

  useEffect(() => {
    setEmailList([])

    // Clear any existing interval before setting a new one
    if (intervalId) clearInterval(intervalId);

    // Start polling every 3 seconds
    intervalId = setInterval(() => {
      checkForExistingWorkflow();
    }, 3000);

    // Cleanup interval on component unmount
    return () => clearInterval(intervalId);
  }, [toggleTest])

  useEffect(() => {
    // localStorage.setItem("path", "gumloop");
    // setChatMode(1);
    // setSideNavContent(1);
    setPolledContent(null);
    setTestEmail(null);
    setTestLoading(false);

    setProgFinal([]);
    setProgInput({
      company_info: [
        {
          id: "",
          company: "Cisco",
          country: "USA",
          website: "https://www.cisco.com",
        },
      ],
      job_function: ["Accounting / Finance"],
      job_level: ["C-level / CXO"],
      max_leads_count: 10,
    });
  }, []);

  const replaceNode = (oldNodeId, newNode) => {
    setNodes((nds) =>
      nds.map((node) => (node.id === oldNodeId ? newNode : node))
    );
  };


  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  const [colorPicked, setColorPicked] = useState("#CFE1FC");
  const activeHead = useRecoilValue(championActiveHeadAtom)

  const [isResizing, setIsResizing] = useState(false);
  const [siderWidth, setSiderWidth] = useState(415);

  const handleMouseDown = () => {
    setIsResizing(true);
    document.body.classList.add('resizing');
  };

  const handleMouseMove = (e) => {
    console.log(e)
    if (isResizing) {
      const newWidth = window.innerWidth - e.clientX;
      if (newWidth >= 300 && newWidth <= 800) {
        setSiderWidth(newWidth);
      }
    }
  };

  const handleMouseUp = () => {
    setIsResizing(false);
    document.body.classList.remove('resizing');
  };

  useEffect(() => {
    if (isResizing) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    } else {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isResizing]);

  return (
    <>
      <WorkflowMainHeader 
        data={"Champion Tracking"}
        colorPicked={colorPicked}
        setColorPicked={setColorPicked}
        setSelectedRowID={setSelectedRowID}
        setNodesList={setNodesList}
        setNewRecords={setNewRecords}
        setIsCollapsed={setIsCollapsed}
      />
      {activeHead === 0 ? (
        <div
          style={{ width: "100%", height: "80vh" }}
          className="p-2 relative !ml-[10px]"
        >
          {/* <SideOpt /> */}
          <ReactFlowProvider>
            <Flow
              colorPicked={colorPicked}
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              nodeTypes={nodeTypes}
              edgeTypes={edgeTypes}
              proOptions={{ hideAttribution: true }}
              fitView
              panOnScroll
              selectionOnDrag
              minZoom={0.2}
              maxZoom={2}
            />
          </ReactFlowProvider>
          {newRecords && newRecords?.length > 0 && (
            <>
              {!isCollapsed && <div className="left-resize-handle" onMouseDown={handleMouseDown} style={{ right: `${siderWidth}px` }} />}
              <button
                onClick={toggleCollapse}
                className={`absolute top-12 z-50 duration-300 ease-in-out`}
                style={{right: isCollapsed ? '2rem' : `${siderWidth + 10}px`}}
              >
                {isCollapsed ? <DoubleLeftOutlined /> : <DoubleRightOutlined />}
              </button>
              {!isCollapsed && <WorkflowRightSider siderWidth={siderWidth} nodes={nodes} records={newRecords} setRecords={setNewNode} nodesList={nodesList} setNodesList={setNodesList} nodeLogs={nodeLogs} setNodeLogs={setNodeLogs} selectedRowID={selectedRowID} setSelectedRowID={setSelectedRowID} name="Champion Tracking" />}
            </>
          )}
        </div>
      ) : <Logs
            colorPicked={colorPicked}
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
            name="Champion Tracking"
          />
      }
    </>
  );
};

export default ChampionTracking;
