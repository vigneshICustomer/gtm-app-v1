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
  
  import Source from "../../components/WorkflowComponents/PinpointComponents/Source.jsx";
  import GetAccounts from "../../components/WorkflowComponents/PinpointComponents/GetAccounts.jsx";
  import Signal from "../../components/WorkflowComponents/PinpointComponents/Signal.jsx";
  import AccountLimit from "../../components/WorkflowComponents/PinpointComponents/AccountLimit.jsx";
  import Persona from "../../components/WorkflowComponents/PinpointComponents/Persona.jsx";
  import Segment from "../../components/WorkflowComponents/PinpointComponents/Segment.jsx";
  import Destination from "../../components/WorkflowComponents/PinpointComponents/Destination.jsx";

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
  import CustomCircleEdge from "../../components/WorkflowComponents/CustomCircleEdge.jsx";
  import { championActiveHeadAtom, championFocusNodeIdAtom, currentProcessingRecordAtom, lastRecordProcessedAtom, toggleTestAtom, workflowDataAtom } from "../../store/atoms/ChampionTrackingAtoms.js";
  import { CheckProcessingRecords, CheckWorkflow } from "../../services/championTrackingServices.js";
  import WorkflowRightSider from "../../components/WorkflowComponents/WorkflowRightSider.jsx";
  import Logs from "../../components/WorkflowComponents/Logs.jsx";
  
  const initialNodes = [
    {
      id: "source",
      type: "source",
      position: { x: -1847.3268777790813, y: -845.5444411451047 },
      borderColor: "#16A34A"
    },
    {
      id: "getAccounts",
      type: "getAccounts",
      position: { x: -1142.6371570916674, y: -317.21020401285284 },
      borderColor: "#0A1128"
    },
    {
      id: "signal",
      type: "signal",
      position: { x: -352.43021946717363, y: -305.470807911293 },
      borderColor: "#B91C1C",
      label: "Apply Signal Filters"
    },
    {
      id: "accountLimit",
      type: "accountLimit",
      position: { x: 501.90302198709196, y: -319.69080784674793 },
      borderColor: "#7C3A00",
      label: "Select Account Limit"
    },
    {
      id: "persona",
      type: "persona",
      position: { x: 1352.398213089013, y: -326.3777831551717 },
      borderColor: "#78350F",
      label: "Select Persona"
    },
    {
      id: "segment",
      type: "segment",
      position: { x: 2119.636120119217, y: -343.9423934785909 },
      borderColor: "#B91C1C",
      label: "Create Segment"
    },
    {
      id: "destination",
      type: "destination",
      position: { x: 2952.071434299297, y: -484.24048013815485 },
      borderColor: "#0F766E",
      label: "Select Destination"
    },
  ];
  
  const initialEdges = [
    {
      id: "source->getAccounts",
      source: "source",
      target: "getAccounts",
      sourceHandle: "a",
      animated: true,
      data: {
        // startLabel: { mainText: 'email', suppText: 'type = text' },
        // endLabel: { mainText: 'email', suppText: 'type = text' }
      },
      type: "circle-edge",
    },
    {
      id: "getAccounts->signal",
      source: "getAccounts",
      target: "signal",
      sourceHandle: "a",
      animated: true,
      data: {
        // startLabel: { mainText: 'email', suppText: 'type = text' },
        // endLabel: { mainText: 'email', suppText: 'type = text' }
      },
      type: "circle-edge",
    },
    {
      id: "signal->accountLimit",
      source: "signal",
      target: "accountLimit",
      sourceHandle: "a",
      animated: true,
      data: {
        // startLabel: { mainText: 'email', suppText: 'type = text' },
        // endLabel: { mainText: 'email', suppText: 'type = text' }
      },
      type: "circle-edge",
    },
    {
      id: "accountLimit->persona",
      source: "accountLimit",
      target: "persona",
      sourceHandle: "a",
      animated: true,
      data: {
        // startLabel: { mainText: 'email', suppText: 'type = text' },
        // endLabel: { mainText: 'email', suppText: 'type = text' }
      },
      type: "circle-edge",
    },
    {
      id: "persona->segment",
      source: "persona",
      target: "segment",
      sourceHandle: "a",
      animated: true,
      data: {
        // startLabel: { mainText: 'email', suppText: 'type = text' },
        // endLabel: { mainText: 'email', suppText: 'type = text' }
      },
      type: "circle-edge",
    },
    {
      id: "segment->destination",
      source: "segment",
      target: "destination",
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
    source: (data) => <Source data={data} />,
    getAccounts: (data) => <GetAccounts data={data} />,
    signal: (data) => <Signal data={data} />,
    accountLimit: (data) => <AccountLimit data={data} />,
    persona: (data) => <Persona data={data} />,
    segment: (data) => <Segment data={data} />,
    destination: (data) => <Destination data={data} />,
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
  
  const Pinpoint = () => {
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
          data={"Pinpoint"}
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
                  {!isCollapsed && <WorkflowRightSider siderWidth={siderWidth} nodes={nodes} records={newRecords} setRecords={setNewNode} nodesList={nodesList} setNodesList={setNodesList} nodeLogs={nodeLogs} setNodeLogs={setNodeLogs} selectedRowID={selectedRowID} setSelectedRowID={setSelectedRowID} name="Pinpoint" />}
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
              name="Pinpoint"
            />
        }
      </>
    );
  };
  
  export default Pinpoint;
  