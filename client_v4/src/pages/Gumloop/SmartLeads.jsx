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
  
//   import Aggregrator from "../../components/WorkflowComponents/Aggregrator.jsx";
//   import Loop from "../../components/WorkflowComponents/Loop.jsx";
//   import ServiceConnectorPull from "../../components/WorkflowComponents/ServiceConnectorNodes/ServiceConnectorPull.jsx";
//   import ServiceConnectorPush from "../../components/WorkflowComponents/ServiceConnectorNodes/ServiceConnectorPush.jsx";
  import TimeTrigger from "../../components/WorkflowComponents/TimeTrigger.jsx";
  import ClosedWonPull from "../../components/WorkflowComponents/NestorComponents/ClosedWonPull.jsx";
  import WonDealList from "../../components/WorkflowComponents/NestorComponents/WonDealList.jsx";
  import GetAccounts from "../../components/WorkflowComponents/NestorComponents/GetAccounts.jsx";
  import EnrichAccounts from "../../components/WorkflowComponents/NestorComponents/EnrichAccounts.jsx";
  import GetContacts from "../../components/WorkflowComponents/NestorComponents/GetContacts.jsx";
  import EnrichContacts from "../../components/WorkflowComponents/NestorComponents/EnrichContacts.jsx";
  import CreateAccount from "../../components/WorkflowComponents/NestorComponents/CreateAccount.jsx";
  import SelectAccountSignals from "../../components/WorkflowComponents/NestorComponents/SelectAccountSignals.jsx";
  import GetTopLeads from "../../components/WorkflowComponents/NestorComponents/GetTopLeads.jsx";
  import SegmentLeads from "../../components/WorkflowComponents/NestorComponents/SegmentLeads.jsx";
  import Push from "../../components/WorkflowComponents/NestorComponents/Push.jsx";
//   import ContactValidator from "../../components/WorkflowComponents/oGraphNodes/ContactValidator.jsx";
//   import MatchFound from "../../components/WorkflowComponents/DecisionGates/MatchFound.jsx";
  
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
  import WorkflowMainHeader from "../../components/WorkflowComponents/WorkflowMainHeader.jsx";
//   import SetVariableOldLead from "../../components/WorkflowComponents/TagNodes/SetVariableOldLead.jsx";
//   import Enrich from "../../components/WorkflowComponents/oGraphNodes/Enrich.jsx";
  import CustomCircleEdge from "../../components/WorkflowComponents/CustomCircleEdge.jsx";
//   import Stop from "../../components/WorkflowComponents/Stop.jsx";
//   import Alert from "../../components/WorkflowComponents/Alert.jsx";
  import { championActiveHeadAtom, championFocusNodeIdAtom, currentProcessingRecordAtom, lastRecordProcessedAtom, toggleTestAtom, workflowDataAtom } from "../../store/atoms/ChampionTrackingAtoms.js";
  import { CheckProcessingRecords, CheckWorkflow } from "../../services/championTrackingServices.js";
  import WorkflowRightSider from "../../components/WorkflowComponents/WorkflowRightSider.jsx";
  import Logs from "../../components/WorkflowComponents/Logs.jsx";
  
  const initialNodes = [
    {
      id: "timeTrigger",
      type: "timeTrigger",
      position: { x: -1847.3268777790813, y: -845.5444411451047 },
      borderColor: "#16A34A"
    },
    {
      id: "closedWonPull",
      type: "closedWonPull",
      position: { x: -1142.6371570916674, y: -317.21020401285284 },
      borderColor: "#2563EB"
    },
    {
      id: "wonDealList",
      type: "wonDealList",
      position: { x: -352.43021946717363, y: -305.470807911293 },
      borderColor: "#D97706",
      label: "Service Connector: Push Lead Data"
    },
    {
      id: "getAccounts",
      type: "getAccounts",
      position: { x: 501.90302198709196, y: -319.69080784674793 },
      borderColor: "#6D28D9",
      label: "Loop Node"
    },
    {
      id: "enrichAccounts",
      type: "enrichAccounts",
      position: { x: 1332.3556292805042, y: -338.4033334402772 },
      borderColor: "#78350F",
      label: "oGraph: Validator"
    },
    {
      id: "getContacts",
      type: "getContacts",
      position: { x: 2189.117077322049, y: -315.8827761466781 },
      borderColor: "#6D28D9",
      label: "Decision Gate: Match Found?"
    },
    {
      id: "enrichContacts",
      type: "enrichContacts",
      position: { x: 2980.3206751991547, y: -334.48953501408397 },
      borderColor: "#78350F",
      label: "Aggregrator: Aggregrate"
    },
    {
      id: "createAccount",
      type: "createAccount",
      position: { x: 3826.783973754699, y: -334.5700423303106 },
      borderColor: "#0A1128"
    },
    {
      id: "selectAccountSignals",
      type: "selectAccountSignals",
      position: { x: 4725.192490205822, y: -345.4506292327971 },
      borderColor: "#B91C1C",
      label: "oGraph: Enrich"
    },
    {
      id: "getTopLeads",
      type: "getTopLeads",
      position: { x: 5614.837817206068, y: -353.24998589815186 },
      borderColor: "#7C3A00",
      label: "Alert"
    },
    {
      id: "segmentLeads",
      type: "segmentLeads",
      position: { x: 6563.8445435669, y: -351.3996810099541 },
      borderColor: "#10B981",
    },
    {
      id: "push",
      type: "push",
      position: { x: 7352.143548279794, y: -366.28780987787843 },
      borderColor: "#2563EB",
    },
  ];
  
  const initialEdges = [
    {
      id: "timeTrigger->closedWonPull",
      source: "timeTrigger",
      target: "closedWonPull",
      sourceHandle: "a",
      animated: true,
      data: {
        // startLabel: { mainText: 'email', suppText: 'type = text' },
        // endLabel: { mainText: 'email', suppText: 'type = text' }
      },
      type: "circle-edge",
    },
    {
      id: "closedWonPull->wonDealList",
      source: "closedWonPull",
      target: "wonDealList",
      sourceHandle: "a",
      animated: true,
      data: {
        // startLabel: { mainText: 'email', suppText: 'type = text' },
        // endLabel: { mainText: 'email', suppText: 'type = text' }
      },
      type: "circle-edge",
    },
    {
      id: "wonDealList->getAccounts",
      source: "wonDealList",
      target: "getAccounts",
      sourceHandle: "a",
      animated: true,
      data: {
        //   label: "Single Record",
          // translatePercentage: "translate(-150%, -580%)",
      },
      type: "circle-edge",
    },
    {
      id: "getAccounts->enrichAccounts",
      source: "getAccounts",
      target: "enrichAccounts",
      sourceHandle: "a",
      animated: true,
      data: {
        // startLabel: { mainText: 'email', suppText: 'type = text' },
        // endLabel: { mainText: 'email', suppText: 'type = text' }
      },
      type: "circle-edge",
    },
    {
      id: "enrichAccounts->stop",
      source: "enrichAccounts",
      target: "stop",
      sourceHandle: "a",
      animated: true,
      data: {
        //   label: "No Match",
          // translatePercentage: "translate(100%, -340%)",
      },
      type: "circle-edge",
    },
    {
      id: "enrichAccounts->getContacts",
      source: "enrichAccounts",
      target: "getContacts",
      sourceHandle: "a",
      animated: true,
      data: {
        //   label: "Match",
          // translatePercentage: "translate(-150%, -320%)",
      },
      type: "circle-edge",
    },
    {
      id: "getContacts->enrichContacts",
      source: "getContacts",
      target: "enrichContacts",
      sourceHandle: "a",
      animated: true,
      data: {
        // startLabel: { mainText: 'email', suppText: 'type = text' },
        // endLabel: { mainText: 'email', suppText: 'type = text' }
      },
      type: "circle-edge",
    },
    {
      id: "enrichContacts->createAccount",
      source: "enrichContacts",
      target: "createAccount",
      targetHandle: "a",
      sourceHandle: "a",
      animated: true,
      data: {
        // startLabel: { mainText: 'email', suppText: 'type = text' },
        // endLabel: { mainText: 'email', suppText: 'type = text' }
      },
      type: "circle-edge",
    },
    {
      id: "createAccount->selectAccountSignals",
      source: "createAccount",
      target: "selectAccountSignals",
      targetHandle: "a",
      sourceHandle: "a",
      animated: true,
      data: {
        // startLabel: { mainText: 'email', suppText: 'type = text' },
        // endLabel: { mainText: 'email', suppText: 'type = text' }
      },
      type: "circle-edge",
    },
    {
      id: "selectAccountSignals->getTopLeads",
      source: "selectAccountSignals",
      target: "getTopLeads",
      targetHandle: "a",
      sourceHandle: "a",
      animated: true,
      data: {
        // startLabel: { mainText: 'email', suppText: 'type = text' },
        // endLabel: { mainText: 'email', suppText: 'type = text' }
      },
      type: "circle-edge",
    },
    {
      id: "getTopLeads->segmentLeads",
      source: "getTopLeads",
      target: "segmentLeads",
      sourceHandle: "a",
      animated: true,
      data: {
        // startLabel: { mainText: 'email', suppText: 'type = text' },
        // endLabel: { mainText: 'email', suppText: 'type = text' }
      },
      type: "circle-edge",
    },
    {
      id: "segmentLeads->push",
      source: "segmentLeads",
      target: "push",
      sourceHandle: "a",
      animated: true,
      data: {
        // startLabel: { mainText: 'email', suppText: 'type = text' },
        // endLabel: { mainText: 'email', suppText: 'type = text' }
      },
      type: "circle-edge",
    }
  ];
  
  const nodeTypes = {
    timeTrigger: (data) => <TimeTrigger data={data} />,
    closedWonPull: (data) => <ClosedWonPull data={data} />,
    wonDealList: (data) => <WonDealList data={data} />,
    getAccounts: (data) => <GetAccounts data={data} />,
    enrichAccounts: (data) => <EnrichAccounts data={data} />,
    getContacts: (data) => <GetContacts data={data} />,
    enrichContacts: (data) => <EnrichContacts data={data} />,
    createAccount: (data) => <CreateAccount data={data} />,
    selectAccountSignals: (data) => <SelectAccountSignals data={data} />,
    getTopLeads: (data) => <GetTopLeads data={data} />,
    segmentLeads: (data) => <SegmentLeads data={data} />,
    push: (data) => <Push data={data} />,
    // serviceConnectorPull: (data) => <ServiceConnectorPull data={data} />,
    // serviceConnectorPush: (data) => <ServiceConnectorPush data={data} normal={true} />,
    // loop: (data) => <Loop data={data} normal={true} />,
    // oGraphValidator: (data) => <ContactValidator data={data} />,
    // decisionMatchFound: (data) => <MatchFound data={data} />,
    // aggregrator: (data) => <Aggregrator data={data} normal={true} />,
    // tagSetVariable: (data) => <SetVariableOldLead data={data} normal={true} />,
    // oGraphEnrich: (data) => <Enrich data={data} />,
    // stop: (data) => <Stop data={data} />,
    // alert: (data) => <Alert data={data} />,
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
  
  const SmartLeads = () => {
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
    
          setCurrentProcessingRecord(record?.data?.Website || record?.data?.Email);
          console.log("Setting focus to ", record?.node_in_focus?.at(-1));
          setFocusNodeId(record?.node_in_focus?.at(-1));
        }
      });
    
      // If there are no processing records, set the last processed email
      if (!hasProcessingRecord) {
        setCurrentProcessingRecord(null);
        setLastRecordProcessed(records?.[0]?.data?.Website || records?.[0]?.data?.Email); // Set the first record as the last processed
        setFocusNodeId("whole");
      }
    };
    
  
    const checkForExistingWorkflow = async () => {
      const response = await CheckWorkflow()
      console.log(response?.data)
      const existingWorkflows = response?.data?.filter(workflow => workflow?.name === "Time Triggered")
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
          pull_query: "SELECT Id, Name, Website FROM Account",
          aggregrator: 20,
          enrich_template: "2265a959-1607-4bba-8e27-e768aa0411f4"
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
          data={"Smart Lead Segmentation"}
          colorPicked={colorPicked}
          setColorPicked={setColorPicked}
        />
        {activeHead === 0 ? (
          <div
            style={{ width: "98%", height: "80vh" }}
            className="p-2 relative !ml-[18px]"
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
                fitViewOptions={{
                  nodes: nodes.slice(0,3),
                  duration: 800
                }}
                panOnScroll
                selectionOnDrag
                minZoom={0.1}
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
                  {!isCollapsed && <WorkflowRightSider siderWidth={siderWidth} nodes={nodes} records={newRecords} setRecords={setNewNode} nodesList={nodesList} setNodesList={setNodesList} nodeLogs={nodeLogs} setNodeLogs={setNodeLogs} selectedRowID={selectedRowID} setSelectedRowID={setSelectedRowID} name="Smart Lead Segmentation" />}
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
              name="Smart Lead Segmentation"
            />
        }
      </>
    );
  };
  
  export default SmartLeads;
  