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

import Aggregrator from "../../components/WorkflowComponents/Aggregrator.jsx";
import Loop from "../../components/WorkflowComponents/Loop.jsx";
import ServiceConnectorPull from "../../components/WorkflowComponents/ServiceConnectorNodes/ServiceConnectorPull.jsx";
import ServiceConnectorPush from "../../components/WorkflowComponents/ServiceConnectorNodes/ServiceConnectorPush.jsx";
import SetVariable from "../../components/WorkflowComponents/SetVariable.jsx";
import TimeTrigger from "../../components/WorkflowComponents/TimeTrigger.jsx";
import ContactSearch from "../../components/WorkflowComponents/oGraphNodes/ContactSearch.jsx";

import WorkflowCustomEdge from "../../components/WorkflowComponents/WorkflowCustomEdge.jsx";

import companyImg from "../../assets/images/companyImg.png";
import hubspotImg from "../../assets/images/hubspot.png";
import slackImg from "../../assets/images/slackLogo.png";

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
import WorkflowMainHeader from "../../components/WorkflowComponents/WorkflowMainHeader.jsx";
import CustomCircleEdge from "../../components/WorkflowComponents/CustomCircleEdge.jsx";
import Alert from "../../components/WorkflowComponents/Alert.jsx";
import { championActiveHeadAtom, championFocusNodeIdAtom, currentProcessingRecordAtom, lastRecordProcessedAtom, toggleTestAtom, workflowDataAtom } from "../../store/atoms/ChampionTrackingAtoms.js";
import Logs from "../../components/WorkflowComponents/Logs.jsx";
import { CheckProcessingRecords, CheckWorkflow } from "../../services/championTrackingServices.js";
import WorkflowRightSider from "../../components/WorkflowComponents/WorkflowRightSider.jsx";

const initialNodes = [
  {
    id: "timeTrigger",
    type: "timeTrigger",
    position: { x: -1682.3024132686373, y: -926.305845329427 },
    borderColor: "#16A34A"
  },
  {
    id: "serviceConnectorPull",
    type: "serviceConnectorPull",
    position: { x: -1036.5605765340924, y: -464.1376015844097 },
    borderColor: "#2563EB"
  },
  {
    id: "serviceConnectorPush",
    type: "serviceConnectorPush",
    position: { x: 40.05743960799987, y: 938.0925679080224 },
    borderColor: "#2563EB",
    label: "Service Connector: Push to SFDC"
  },
  {
    id: "loop",
    type: "loop",
    position: { x: -7.470128243149134, y: -125.35511645962066 },
    borderColor: "#E11D48",
    label: "Loop Accounts"
  },
  {
    id: "setVariable",
    type: "setVariable",
    position: { x: 1132.7022328670773, y: 22.245112569582716 },
    borderColor: "#78350F",
    label: "Set Variable"
  },
  {
    id: "oGraphContactSearch",
    type: "oGraphContactSearch",
    position: { x: 452.05075567322933, y: 378.76419395227913 },
    borderColor: "#6D28D9",
    label: "oGraph: Contact Search"
  },
  {
    id: "aggregrator",
    type: "aggregrator",
    position: { x: 44.742225346297914, y: 649.8194673899952 },
    borderColor: "#E11D48",
    label: "Aggregrator: Aggregrate People List"
  },
  {
    id: "alert",
    type: "alert",
    position: { x: 36.458796870921105, y: 1159.4601975734336 },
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
    id: "serviceConnectorPull->loop",
    source: "serviceConnectorPull",
    target: "loop",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "loop->setVariable",
    source: "loop",
    target: "setVariable",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "setVariable->oGraphContactSearch",
    source: "setVariable",
    target: "oGraphContactSearch",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "oGraphContactSearch->aggregrator",
    source: "oGraphContactSearch",
    target: "aggregrator",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "aggregrator->serviceConnectorPush",
    source: "aggregrator",
    target: "serviceConnectorPush",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "serviceConnectorPush->alert",
    source: "serviceConnectorPush",
    target: "alert",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "aggregrator->loop",
    source: "aggregrator",
    target: "loop",
    targetHandle: "b",
    sourceHandle: "b",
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
  serviceConnectorPull: (data) => <ServiceConnectorPull data={data} />,
  serviceConnectorPush: (data) => <ServiceConnectorPush data={data} />,
  loop: (data) => <Loop data={data} />,
  setVariable: (data) => <SetVariable data={data} />,
  oGraphContactSearch: (data) => <ContactSearch data={data} />,
  aggregrator: (data) => <Aggregrator data={data} />,
  alert: (data) => <Alert data={data} />
};

const edgeTypes = {
  "start-end": WorkflowCustomEdge,
  "circle-edge": CustomCircleEdge
};

const Flow = (props) => {
  const { fitView, getNode } = useReactFlow();
  const [focusNodeId, setFocusNodeId] = useRecoilState(championFocusNodeIdAtom);

  useEffect(() => {
    if (focusNodeId) {
      if (focusNodeId === "whole") {
        fitView({ duration: 800 });
      } else {
        const node = getNode(focusNodeId);
        if (node) {
          fitView({ nodes: [node], duration: 800 });
        }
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

const IntentGumloop = () => {
  const setChatMode = useSetRecoilState(chatModeAtom);
  const setSideNavContent = useSetRecoilState(sideNavContentAtom);
  const [newNode, setNewNode] = useRecoilState(progNewNodeAtom);
  const [contact, setContact] = useRecoilState(progContactAtom);
  const [slack, setSlack] = useRecoilState(progSlackAtom);
  const [fitEntire, setFitEntire] = useRecoilState(progFitEntireAtom);
  const setFocusNodeId = useSetRecoilState(championFocusNodeIdAtom);
  const [isCollapsed, setIsCollapsed] = useRecoilState(progCollapsibleAtom);
  const [testLoading, setTestLoading] = useRecoilState(progTestLoadingAtom);
  const setPolledContent = useSetRecoilState(progPolledContentAtom);
  const setTestEmail = useSetRecoilState(progTestEmailAtom);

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
  
        setCurrentProcessingRecord(record?.data?.Website);
        console.log("Setting focus to ", record?.node_in_focus?.at(-1));
        setFocusNodeId(record?.node_in_focus?.at(-1));
      }
    });
  
    // If there are no processing records, set the last processed email
    if (!hasProcessingRecord) {
      setCurrentProcessingRecord(null);
      setLastRecordProcessed(records[0]?.data?.Website); // Set the first record as the last processed
      setFocusNodeId("whole");
    }
  };
  

  const checkForExistingWorkflow = async () => {
    const response = await CheckWorkflow()
    console.log(response?.data)
    const existingWorkflows = response?.data?.filter(workflow => workflow?.name === "High Intent")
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
    // setEmailList([])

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

  useEffect(() => {
    if (newNode) {
      const hubspotNode = {
        id: "node-15",
        // type: 'output',
        type: "companyNode",
        targetPosition: "top",
        position: { x: -72, y: -33 },
        data: {
          label: "Hubspot Contact Reader",
          icon: hubspotImg,
          bgColor: "blue",
          firstKey: "Outputs",
          firstVal: "hubspot.com",
        },
      };
      replaceNode("node-1", hubspotNode);
      setNewNode(false);
    }
    if (contact) {
      const contactNode = {
        id: "node-16",
        // type: 'output',
        type: "companyNode",
        targetPosition: "top",
        position: { x: -528.8, y: 842 },
        data: {
          label: "Enrich Contact Information",
          icon: companyImg,
          bgColor: "blue",
          firstKey: "Inputs",
          firstVal: "domain name",
        },
      };
      replaceNode("node-9", contactNode);
      setContact(false);
      setTimeout(() => {
        setFocusNodeId("node-16");
      }, 500);
    }
    if (slack) {
      const slackNode = {
        id: "node-17",
        // type: 'output',
        type: "summarizerNode",
        targetPosition: "top",
        position: { x: 55, y: 2098 },
        data: {
          label: "Slack Message Sender",
          icon: slackImg,
          bgColor: "pink",
          firstKey: "Inputs",
          firstVal: "domain name",
        },
      };
      setNodes((prevNodes) => [...prevNodes, slackNode]);
      setSlack(false);
      setTimeout(() => {
        setFocusNodeId("node-17");
      }, 500);
    }
    if (fitEntire) {
      setFitEntire(false);
      setTimeout(() => {
        setFocusNodeId("whole");
      }, 500);
    }
  }, [newNode, contact, slack, fitEntire]);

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
        data={"Identifying Relevant Contacts in High Intent Accounts"}
        colorPicked={colorPicked}
        setColorPicked={setColorPicked}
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
              {!isCollapsed && <WorkflowRightSider siderWidth={siderWidth} nodes={nodes} records={newRecords} setRecords={setNewNode} nodesList={nodesList} setNodesList={setNodesList} nodeLogs={nodeLogs} setNodeLogs={setNodeLogs} selectedRowID={selectedRowID} setSelectedRowID={setSelectedRowID} name="High Intent" />}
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
            name="High Intent"
          />
      }
    </>
  );
};

export default IntentGumloop;
