import React, { useEffect, useCallback, useState } from "react";

import {
  ReactFlow,
  Controls,
  Background,
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  useReactFlow,
  ReactFlowProvider,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import TimeTrigger from "../WorkflowComponents/TimeTrigger.jsx";
import ServiceConnectorPush from "../WorkflowComponents/ServiceConnectorNodes/ServiceConnectorPush.jsx";

import IONode from "../GumloopComponents/IONode.jsx";
import LeadSummarizerNode from "../LeadGumloopComponents/LeadSummarizerNode.jsx";
import ProgIONode from "../ProgGumloopComponents/ProgIONode.jsx";

import zoomInImg from '../../assets/images/zoomInImg.svg'
import zoomOutImg from '../../assets/images/zoomOutImg.svg'
import fitImg from '../../assets/images/fitImg.svg'

import EnrichmentCustomEdge from "../EnrichmentGumloopComponents/EnrichmentCustomEdge.jsx";
import CanvasCustomEdge from "./CanvasCustomEdge.jsx";

import { useRecoilValue } from "recoil";
import { agentValAtom } from "../../store/index.js";
import Alert from "../WorkflowComponents/Alert.jsx";
import ServiceConnectorPull from "../WorkflowComponents/ServiceConnectorNodes/ServiceConnectorPull.jsx";
import WorkflowCustomEdge from "../WorkflowComponents/WorkflowCustomEdge.jsx";
import Loop from "../WorkflowComponents/Loop.jsx";
import Aggregrator from "../WorkflowComponents/Aggregrator.jsx";
import CustomCircleEdge from "../WorkflowComponents/CustomCircleEdge.jsx";
import KlaviyoPull from "../WorkflowComponents/ServiceConnectorNodes/KlaviyoPull.jsx";
import CreateExperiment from "../WorkflowComponents/CreateExperiment.jsx";
import SendEmail from "../WorkflowComponents/SendEmail.jsx";
import ABTest from "../WorkflowComponents/ABTest.jsx";
import Analysis from "../WorkflowComponents/AINodes/Analysis.jsx";
import ClosedWonPull from "../WorkflowComponents/NestorComponents/ClosedWonPull.jsx";
import EnrichAccounts from "../WorkflowComponents/NestorComponents/EnrichAccounts.jsx";
import Push from "../WorkflowComponents/NestorComponents/Push.jsx";
import ListUpload from "../WorkflowComponents/PrecisionComponents/ListUpload.jsx";
import BuildAudience from "../WorkflowComponents/PrecisionComponents/BuildAudience.jsx";
import Campaign from "../WorkflowComponents/PrecisionComponents/Campaign.jsx";
import GetAccounts from "../WorkflowComponents/PinpointComponents/GetAccounts.jsx";
import Source from "../WorkflowComponents/PinpointComponents/Source.jsx";
import Destination from "../WorkflowComponents/PinpointComponents/Destination.jsx";

const CustomControls = () => {
  const { zoomIn, zoomOut, fitView } = useReactFlow();

  return (
    <div className="absolute bottom-2 right-5 flex gap-2 z-50">
      <div className="bg-black flex justify-center items-center w-full">
        <button onClick={() => zoomIn()} className="border-r border-white w-full p-1.5">
          <img src={zoomInImg} alt="zoomInImg" />
        </button>
        <button onClick={() => zoomOut()} className="w-full p-1.5">
          <img src={zoomOutImg} alt="zoomOutImg" />
        </button>
      </div>
      <button onClick={() => fitView()} className="bg-black px-2 py-1.5">
        <img src={fitImg} alt="fitImg" width={18} />
      </button>
    </div>
  );
};

const nodeTypes = {
  ioNode: (data) => <IONode data={data} />,
  summarizerNode: (data) => <LeadSummarizerNode data={data} />,
  progIoNode: (data) => <ProgIONode data={data} />,
  timeTrigger: (data) => <TimeTrigger data={data} />,
  serviceConnectorPush: (data) => <ServiceConnectorPush data={data} />,
  alert: (data) => <Alert data={data} />,
  serviceConnectorPull: (data) => <ServiceConnectorPull data={data} />,
  loop: (data) => <Loop data={data} normal={true} />,
  aggregator: (data) => <Aggregrator data={data} normal={true} />,
  klaviyoPull: (data) => <KlaviyoPull data={data} />,
  createExperiment: (data) => <CreateExperiment data={data} />,
  sendEmail: (data) => <SendEmail data={data} />,
  abTest: (data) => <ABTest data={data} />,
  aiAnalysis: (data) => <Analysis data={data} />,
  closedWonPull: (data) => <ClosedWonPull data={data} />,
  enrichAccounts: (data) => <EnrichAccounts data={data} />,
  push: (data) => <Push data={data} />,
  listUpload: (data) => <ListUpload data={data} />,
  buildAudience: (data) => <BuildAudience data={data} />,
  campaign: (data) => <Campaign data={data} />,
  getAccounts: (data) => <GetAccounts data={data} />,
  source: (data) => <Source data={data} />,
  destination: (data) => <Destination data={data} />,
};

const edgeTypes = {
  "start-end": EnrichmentCustomEdge,
  "canvas-start-end": CanvasCustomEdge,
  "workflow-start-end": WorkflowCustomEdge,
  "circle-edge": CustomCircleEdge
};

const Flow = (props) => {
  return (
    <ReactFlow {...props}>
      {/* <Controls position="bottom-left" /> */}
      <CustomControls />
      <Background variant="dots" gap={20} size={1} />
    </ReactFlow>
  );
};

const Canvas = () => {
  const agentVal = useRecoilValue(agentValAtom);

  const [nodes, setNodes] = useState(agentVal?.initialNodes);
  const [edges, setEdges] = useState(agentVal?.initialEdges);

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
  return (
    <ReactFlowProvider>
      <Flow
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
          nodes: nodes.slice(0, 2),
          // duration: 800
        }}
        panOnScroll
        selectionOnDrag
        minZoom={0.2}
        maxZoom={2}
      />
    </ReactFlowProvider>
  );
};

export default Canvas;
