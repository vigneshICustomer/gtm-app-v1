import {
    Background,
    Controls,
    ReactFlow,
    ReactFlowProvider,
    addEdge,
    applyEdgeChanges,
    applyNodeChanges,
    useEdgesState,
    useNodesState,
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

import { championFocusNodeIdAtom, championEmailListAtom, championTrackingDataAtom, EmailListIndexAtom, workflowDataAtom, lastRecordProcessedAtom, toggleTestAtom, championActiveHeadAtom, currentProcessingRecordAtom, segmentNameAtom, segmentsAtom, baseActiveAtom } from "../../store/atoms/ChampionTrackingAtoms.js";
import { CheckProcessingRecords, CheckWorkflow } from "../../services/championTrackingServices.js";
import Logs from "../../components/WorkflowComponents/Logs.jsx";
import WorkflowRightSider from "../../components/WorkflowComponents/WorkflowRightSider.jsx";
import KlaviyoPull from "../../components/WorkflowComponents/ServiceConnectorNodes/KlaviyoPull.jsx";
import TrackWebsiteSession from "../../components/WorkflowComponents/oGraphNodes/TrackWebsiteSession.jsx";
import CartAbandoned from "../../components/WorkflowComponents/DecisionGates/CartAbandoned.jsx";
import GetDemographic from "../../components/WorkflowComponents/oGraphNodes/GetDemographic.jsx";
import AnalyzeDemographics from "../../components/WorkflowComponents/AINodes/AnalyzeDemographic.jsx";
import GenerateInterest from "../../components/WorkflowComponents/AINodes/GenerateInterest.jsx";
import CreateExperiment from "../../components/WorkflowComponents/CreateExperiment.jsx";
import GenerateProduct from "../../components/WorkflowComponents/AINodes/GenerateProduct.jsx";
import CreateAd from "../../components/WorkflowComponents/CreateAd.jsx";
import SendEmail from "../../components/WorkflowComponents/SendEmail.jsx";
import ABTest from "../../components/WorkflowComponents/ABTest.jsx";
import Wait from "../../components/WorkflowComponents/Wait.jsx";
import TrackEmailPerformance from "../../components/WorkflowComponents/TrackEmailPerformance.jsx";
import TrackAdPerformance from "../../components/WorkflowComponents/TrackAdPerformance.jsx";
import Analysis from "../../components/WorkflowComponents/AINodes/Analysis.jsx";
import CreateSegment from "../../components/WorkflowComponents/oGraphNodes/CreateSegment.jsx";
import StoreSuccess from "../../components/WorkflowComponents/ServiceConnectorNodes/StoreSuccess.jsx";
import DummyRightSider from "../../components/WorkflowComponents/DummyRightSider.jsx";
import Segment from "../../components/WorkflowComponents/ServiceConnectorNodes/Segment.jsx";

const initialNodes = [
  {
    id: "timeTrigger",
    type: "timeTrigger",
    position: { x: -1904.1215545489822, y: -703.096019196697 },
    borderColor: "#16A34A"
  },
  {
    id: "klaviyoPull",
    type: "klaviyoPull",
    position: { x: -1256.4092922634827, y: -672.1053564987836 },
    borderColor: "#0EA5E9",
    label: "Audience Selection",
    markdown: `- **Total Users in Database**: 10,000  
- **Users with Abandoned Cart**: 2,000  
- **Users Eligible for Workflow**: 1,850  
- **Re-entry Allowed**: Only Once`
  },
  {
    id: "segment",
    type: "segment",
    position: { x: -424.1044437933948, y: -642.3739919690031 },
    borderColor: "#B91C1C",
    label: "Segment Your Audience",
    markdown: `- **Total Users from Previous Node**: 1,850  
- **Users with Email**: 1,400  
- **Users without Email**: 450  
- **Stopped Here**: 450`
  },
  {
    id: "stop",
    type: "stop",
    position: { x: -177.52958824663847, y: 12.423932056627791 },
    borderColor: "#1E293B"
  }
];

const afterNodes = [
  {
    id: "oGraphGetDemographic",
    type: "oGraphGetDemographic",
    position: { x: 125.14863434442509, y: 88.2726647237422 },
    borderColor: "#6D28D9",
    label: "oGraph: Get Demographic Data",
    markdown: `- **Total Users from Previous Node**: 1,400
- **Enrichment Success Rate**: 95%  
- **Successfully Enriched Users**: 1,330  
- **Failed Enrichment**: 70`
  }
];

const enrichNodes = [
  {
    id: "aiGenerateInterest",
    type: "aiGenerateInterest",
    position: { x: -69.52010770733636, y: 388.48889429987025 },
    borderColor: "#0A1128",
    label: "AI: Generate Interest Profile",
    markdown: `- **Total Users from Previous Node**: 1,330  
- **Interest Profiles Generated for Categories**:  
  - **Security Packages**: 1,000 users  
  - **Smart Home Products**: 1,200 users  
  - **Monitoring Services**: 950 users  
  - **Environmental Hazard Protection**: 800 users`
  },
  {
    id: "createExperiment1",
    type: "createExperiment",
    position: { x: -2086.8731233454037, y: 1014.3288900083978 },
    borderColor: "#B91C1C",
    label: "Create Experiment Group"
  },
  {
    id: "createExperiment2",
    type: "createExperiment",
    position: { x: -633.3131781538423, y: 1118.0454371323824 },
    borderColor: "#B91C1C",
  },
  {
    id: "createExperiment3",
    type: "createExperiment",
    position: { x: 1132.254900963937, y: 1112.6918358538073 },
    borderColor: "#B91C1C",
  },
  {
    id: "createExperiment4",
    type: "createExperiment",
    position: { x: 2513.421230766067, y: 1004.5241668294173 },
    borderColor: "#B91C1C",
  },
  {
    id: "sendEmail1",
    type: "sendEmail",
    position: { x: -2616.669897950812, y: 1256.196889684521 },
    borderColor: "#0F766E",
    label: "Destination Node: Klaviyo"
  },
  {
    id: "abTest1",
    type: "abTest",
    position: { x: -1695.6205278914942, y: 1270.0423063951719 },
    borderColor: "#0F766E",
    label: "Destination Node: Meta"
  },
  {
    id: "waitEmail1",
    type: "wait",
    position: { x: -2654.748064158235, y: 1514.9904568884197 },
    borderColor: "#64748B",
    label: "Wait"
  },
  {
    id: "waitTest1",
    type: "wait",
    position: { x: -1722.6130394031052, y: 1509.811093591912 },
    borderColor: "#64748B",
  },
  {
    id: "trackEmailPerformance1",
    type: "trackEmailPerformance",
    position: { x: -2619.32116694649, y: 1897.3491207887278 },
    borderColor: "#7C3A00",
    label: "Track Email Performance"
  },
  {
    id: "trackAdPerformance1",
    type: "trackAdPerformance",
    position: { x: -1683.499438204794, y: 1902.3742037136903 },
    borderColor: "#7C3A00",
    label: "Track Ad Performance"
  },
  {
    id: "sendEmail2",
    type: "sendEmail",
    position: { x: -1069.2393907598432, y: 1338.2333357276025 },
    borderColor: "#0F766E",
  },
  {
    id: "abTest2",
    type: "abTest",
    position: { x: -243.44058724671436, y: 1354.0468621505572 },
    borderColor: "#0F766E",
  },
  {
    id: "waitEmail2",
    type: "wait",
    position: { x: -1113.199107327249, y: 1546.0086799099606 },
    borderColor: "#64748B",
  },
  {
    id: "waitTest2",
    type: "wait",
    position: { x: -279.4148757367841, y: 1562.6835324411252 },
    borderColor: "#64748B",
  },
  {
    id: "trackEmailPerformance2",
    type: "trackEmailPerformance",
    position: { x: -1073.7904331370457, y: 1966.2853402133344 },
    borderColor: "#7C3A00",
  },
  {
    id: "trackAdPerformance2",
    type: "trackAdPerformance",
    position: { x: -235.25571698462022, y: 1960.2694213398293 },
    borderColor: "#7C3A00",
  },
  {
    id: "sendEmail3",
    type: "sendEmail",
    position: { x: 731.8995480864696, y: 1373.1877781737503 },
    borderColor: "#0F766E",
  },
  {
    id: "abTest3",
    type: "abTest",
    position: { x: 1469.712018865754, y: 1362.1015312151799 },
    borderColor: "#0F766E",
  },
  {
    id: "waitEmail3",
    type: "wait",
    position: { x: 698.8213818790464, y: 1592.8856745145592 },
    borderColor: "#64748B",
  },
  {
    id: "waitTest3",
    type: "wait",
    position: { x: 1434.6192807356676, y: 1604.8110935919124 },
    borderColor: "#64748B",
  },
  {
    id: "trackEmailPerformance3",
    type: "trackEmailPerformance",
    position: { x: 747.2801693784884, y: 1981.2853402133346 },
    borderColor: "#7C3A00",
  },
  {
    id: "trackAdPerformance3",
    type: "trackAdPerformance",
    position: { x: 1471.7875509986022, y: 1995.3149788936817 },
    borderColor: "#7C3A00",
  },
  {
    id: "sendEmail4",
    type: "sendEmail",
    position: { x: 2113.9428160696925, y: 1217.3062278137672 },
    borderColor: "#0F766E",
  },
  {
    id: "abTest4",
    type: "abTest",
    position: { x: 3113.206306632116, y: 1229.2063135890407 },
    borderColor: "#0F766E",
  },
  {
    id: "waitEmail4",
    type: "wait",
    position: { x: 2122.946653459204, y: 1467.0269029315011 },
    borderColor: "#64748B",
  },
  {
    id: "waitTest4",
    type: "wait",
    position: { x: 3085.218350875891, y: 1484.856651145764 },
    borderColor: "#64748B",
  },
  {
    id: "trackEmailPerformance4",
    type: "trackEmailPerformance",
    position: { x: 2156.4282197355715, y: 1908.3445650333424 },
    borderColor: "#7C3A00",
  },
  {
    id: "trackAdPerformance4",
    type: "trackAdPerformance",
    position: { x: 3132.4093999157512, y: 1906.3559806921494 },
    borderColor: "#7C3A00",
  },
  {
    id: "aiAnalysis",
    type: "aiAnalysis",
    position: { x: 92.41320621542809, y: 2397.172763286949 },
    borderColor: "#0A1128",
    label: "AI: Analysis & Learning",
    markdown: `- **Email Campaign Performance**:  
  - Total Opens: 540  
  - Total Clicks: 216  
  - Purchase Conversions: 72  
- **Ad Campaign Performance**:  
  - Total Clicks: 120,000  
  - Purchase Conversions: 12,000`
  },
  {
    id: "createSegment",
    type: "createSegment",
    position: { x: 98.67321082111084, y: 2623.536236751716 },
    borderColor: "#78350F",
    label: "Create/Update Segment",
    markdown: `- **New Segment Created**: High Intent - Smart Home  
- **Total Users Added**: 12,072`
  },
  {
    id: "storeSuccess",
    type: "storeSuccess",
    position: { x: 99.15406560797464, y: 2858.201844651384 },
    borderColor: "#0A1128",
    label: "Store Successful Patterns",
    markdown: `- **Patterns Saved**:  
  - **Pattern 1**: Users aged 25-35 with Smart Home Abandoned Cart items showed a 12% higher conversion rate in ads compared to emails.  
  - **Pattern 2**: Married users with kids showed a 25% higher engagement rate with Security Packages email campaigns.`
  }
]

const initialEdges = [
  {
    id: "timeTrigger->klaviyoPull",
    source: "timeTrigger",
    target: "klaviyoPull",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "klaviyoPull->segment",
    source: "klaviyoPull",
    target: "segment",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  // {
  //   id: "segment->decisionCartAbandoned",
  //   source: "segment",
  //   target: "decisionCartAbandoned",
  //   sourceHandle: "a",
  //   animated: true,
  //   data: {
  //     // startLabel: { mainText: 'email', suppText: 'type = text' },
  //     // endLabel: { mainText: 'email', suppText: 'type = text' }
  //   },
  //   type: "circle-edge",
  // },
  {
    id: "segment->stop",
    source: "segment",
    target: "stop",
    sourceHandle: "a",
    animated: true,
    data: {
      label: "Everyone Else",
      // translatePercentage: "translate(120%, -520%)",
    },
    type: "circle-edge",
  },
  {
    id: "segment->oGraphGetDemographic",
    source: "segment",
    target: "oGraphGetDemographic",
    sourceHandle: "a",
    animated: true,
    data: {
      label: "Yes",
      // translatePercentage: "translate(-250%, -520%)",
    },
    type: "circle-edge",
  },
  {
    id: "oGraphGetDemographic->aiGenerateInterest",
    source: "oGraphGetDemographic",
    target: "aiGenerateInterest",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "aiGenerateInterest->generateProduct",
    source: "aiGenerateInterest",
    target: "generateProduct",
    sourceHandle: "a",
    animated: true,
    data: {
      label: "Email Path",
      // translatePercentage: "translate(1000%, -590%)",
    },
    type: "circle-edge",
  },
  {
    id: "aiGenerateInterest->createExperiment1",
    source: "aiGenerateInterest",
    target: "createExperiment1",
    sourceHandle: "a",
    animated: true,
    data: {
      label: "Security Packages",
      // translatePercentage: "translate(1000%, -590%)",
    },
    type: "circle-edge",
  },
  {
    id: "aiGenerateInterest->createExperiment2",
    source: "aiGenerateInterest",
    target: "createExperiment2",
    sourceHandle: "a",
    animated: true,
    data: {
      label: "Smart Home Products",
      // translatePercentage: "translate(1000%, -590%)",
    },
    type: "circle-edge",
  },
  {
    id: "aiGenerateInterest->createExperiment3",
    source: "aiGenerateInterest",
    target: "createExperiment3",
    sourceHandle: "a",
    animated: true,
    data: {
      label: "Monitoring Services",
      // translatePercentage: "translate(1000%, -590%)",
    },
    type: "circle-edge",
  },
  {
    id: "aiGenerateInterest->createExperiment4",
    source: "aiGenerateInterest",
    target: "createExperiment4",
    sourceHandle: "a",
    animated: true,
    data: {
      label: "Environmatal Hazard Protection",
      // translatePercentage: "translate(1000%, -590%)",
    },
    type: "circle-edge",
  },
  // --> shgqerhgo;eu
  {
    id: "createExperiment1->sendEmail1",
    source: "createExperiment1",
    target: "sendEmail1",
    sourceHandle: "a",
    animated: true,
    data: {
      label: "Email Path",
      // translatePercentage: "translate(1000%, -590%)",
    },
    type: "circle-edge",
  },
  {
    id: "createExperiment1->abTest1",
    source: "createExperiment1",
    target: "abTest1",
    sourceHandle: "a",
    animated: true,
    data: {
      label: "Ad Path",
      // translatePercentage: "translate(1000%, -590%)",
    },
    type: "circle-edge",
  },
  {
    id: "sendEmail1->waitEmail1",
    source: "sendEmail1",
    target: "waitEmail1",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "waitEmail1->trackEmailPerformance1",
    source: "waitEmail1",
    target: "trackEmailPerformance1",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "abTest1->waitTest1",
    source: "abTest1",
    target: "waitTest1",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "waitTest1->trackAdPerformance1",
    source: "waitTest1",
    target: "trackAdPerformance1",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "trackAdPerformance1->aiAnalysis",
    source: "trackAdPerformance1",
    target: "aiAnalysis",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "trackEmailPerformance1->aiAnalysis",
    source: "trackEmailPerformance1",
    target: "aiAnalysis",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "createExperiment2->sendEmail2",
    source: "createExperiment2",
    target: "sendEmail2",
    sourceHandle: "a",
    animated: true,
    data: {
      label: "Email Path",
    },
    type: "circle-edge",
  },
  {
    id: "createExperiment2->abTest2",
    source: "createExperiment2",
    target: "abTest2",
    sourceHandle: "a",
    animated: true,
    data: {
      label: "Ad Path",
    },
    type: "circle-edge",
  },
  {
    id: "sendEmail2->waitEmail2",
    source: "sendEmail2",
    target: "waitEmail2",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "waitEmail2->trackEmailPerformance2",
    source: "waitEmail2",
    target: "trackEmailPerformance2",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "abTest2->waitTest2",
    source: "abTest2",
    target: "waitTest2",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "waitTest2->trackAdPerformance2",
    source: "waitTest2",
    target: "trackAdPerformance2",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "trackAdPerformance2->aiAnalysis",
    source: "trackAdPerformance2",
    target: "aiAnalysis",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "trackEmailPerformance2->aiAnalysis",
    source: "trackEmailPerformance2",
    target: "aiAnalysis",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "createExperiment3->sendEmail3",
    source: "createExperiment3",
    target: "sendEmail3",
    sourceHandle: "a",
    animated: true,
    data: {
      label: "Email Path",
    },
    type: "circle-edge",
  },
  {
    id: "createExperiment3->abTest3",
    source: "createExperiment3",
    target: "abTest3",
    sourceHandle: "a",
    animated: true,
    data: {
      label: "Ad Path",
    },
    type: "circle-edge",
  },
  {
    id: "sendEmail3->waitEmail3",
    source: "sendEmail3",
    target: "waitEmail3",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "waitEmail3->trackEmailPerformance3",
    source: "waitEmail3",
    target: "trackEmailPerformance3",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "abTest3->waitTest3",
    source: "abTest3",
    target: "waitTest3",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "waitTest3->trackAdPerformance3",
    source: "waitTest3",
    target: "trackAdPerformance3",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "trackAdPerformance3->aiAnalysis",
    source: "trackAdPerformance3",
    target: "aiAnalysis",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "trackEmailPerformance3->aiAnalysis",
    source: "trackEmailPerformance3",
    target: "aiAnalysis",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "createExperiment4->sendEmail4",
    source: "createExperiment4",
    target: "sendEmail4",
    sourceHandle: "a",
    animated: true,
    data: {
      label: "Email Path",
    },
    type: "circle-edge",
  },
  {
    id: "createExperiment4->abTest4",
    source: "createExperiment4",
    target: "abTest4",
    sourceHandle: "a",
    animated: true,
    data: {
      label: "Ad Path",
    },
    type: "circle-edge",
  },
  {
    id: "sendEmail4->waitEmail4",
    source: "sendEmail4",
    target: "waitEmail4",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "waitEmail4->trackEmailPerformance4",
    source: "waitEmail4",
    target: "trackEmailPerformance4",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "abTest4->waitTest4",
    source: "abTest4",
    target: "waitTest4",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "waitTest4->trackAdPerformance4",
    source: "waitTest4",
    target: "trackAdPerformance4",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "trackAdPerformance4->aiAnalysis",
    source: "trackAdPerformance4",
    target: "aiAnalysis",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "trackEmailPerformance4->aiAnalysis",
    source: "trackEmailPerformance4",
    target: "aiAnalysis",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "aiAnalysis->createSegment",
    source: "aiAnalysis",
    target: "createSegment",
    sourceHandle: "a",
    animated: true,
    data: {
      // startLabel: { mainText: 'email', suppText: 'type = text' },
      // endLabel: { mainText: 'email', suppText: 'type = text' }
    },
    type: "circle-edge",
  },
  {
    id: "createSegment->storeSuccess",
    source: "createSegment",
    target: "storeSuccess",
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
  stop: (data) => <Stop data={data} />,
  klaviyoPull: (data) => <KlaviyoPull data={data} />,
  trackWebsiteSession: (data) => <TrackWebsiteSession data={data} />,
  decisionCartAbandoned: (data) => <CartAbandoned data={data} />,
  oGraphGetDemographic: (data) => <GetDemographic data={data} />,
  aiAnalyzeDemographic: (data) => <AnalyzeDemographics data={data} />,
  aiGenerateInterest: (data) => <GenerateInterest data={data} />,
  createExperiment: (data) => <CreateExperiment data={data} />,
  generateProduct: (data) => <GenerateProduct data={data} />,
  createAd: (data) => <CreateAd data={data} />,
  sendEmail: (data) => <SendEmail data={data} />,
  abTest: (data) => <ABTest data={data} />,
  wait: (data) => <Wait data={data} />,
  trackEmailPerformance: (data) => <TrackEmailPerformance data={data} />,
  trackAdPerformance: (data) => <TrackAdPerformance data={data} />,
  aiAnalysis: (data) => <Analysis data={data} />,
  createSegment: (data) => <CreateSegment data={data} />,
  storeSuccess: (data) => <StoreSuccess data={data} />,
  segment: (data) => <Segment data={data} />
};

const edgeTypes = {
  "start-end": WorkflowCustomEdge,
  "circle-edge": CustomCircleEdge
};

export const Flow = (props) => {
  const { fitView, getNode } = useReactFlow();
  const [focusNodeId, setFocusNodeId] = useRecoilState(championFocusNodeIdAtom);

  useEffect(() => {
    if (focusNodeId) {
      if (focusNodeId === "whole") {
        fitView({ duration: 800 });
      // } else if (["createExperiment", "sendEmailabTest", "wait", "track"].includes(focusNodeId)) {
      //   const nodes = enrichNodes?.filter(node => node?.type?.includes(focusNodeId))
      //   console.log({nodes})
      //   if (nodes) {
      //     fitView({ nodes, duration: 800 });
      //   }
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

const CustomerConversion = () => {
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

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const setProgFinal = useSetRecoilState(progFinalAtom);
  const setProgInput = useSetRecoilState(progInputAtom);

  const onConnect = useCallback(
    (connection) => setEdges((eds) => addEdge({ ...connection, type: 'circle-edge' }, eds)),
    [setEdges]
  );

  useEffect(() => {
    console.log(nodes);
  }, [nodes]);

  const [newRecords, setNewRecords] = useState([]);
  const [nodesList, setNodesList] = useState([...initialNodes?.filter(node => node?.label), ...afterNodes?.filter(node => node?.label), ...enrichNodes?.filter(node => node?.label)]);
  const [nodeLogs, setNodeLogs] = useState(null)
  const [selectedRowID, setSelectedRowID] = useState(null)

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

  const [testClicked, setTestClicked] = useState(false)
  useEffect(() => {
    setTestClicked(false)
  }, [activeHead])

  const [segmentName, setSegmentName] = useRecoilState(segmentNameAtom)
  const [segments, setSegments] = useRecoilState(segmentsAtom)
  const setBaseActive = useSetRecoilState(baseActiveAtom)

  useEffect(() => {
    setSegmentName("")
    setSegments([
      {
        name: "Everyone Else",
        des: "All users who don't fall into one of the above segments",
      }
    ])
    setBaseActive(0)
    setFocusNodeId(null)
  }, [])

  useEffect(() => {
    if (segmentName) {
      setSegments([
        {
          name: segmentName,
        },
        ...segments,
      ]);
      setBaseActive(0);
      setSegmentName("");

      console.log({ edges });
      setEdges((prevEdges) => {
        const edgeIndex = edges?.findIndex(
          (edge) => edge?.id === "segment->oGraphGetDemographic"
        );
        console.log({ edgeIndex });
        const updatedEdges = [...prevEdges];
        updatedEdges[edgeIndex] = {
          ...updatedEdges?.[edgeIndex],
          data: {
            label: segmentName,
          },
        };
        return updatedEdges;
      });

      setNodes(prevNodes => {
        const updatedNodes = [...prevNodes, ...afterNodes]
        const stopNodeIndex = updatedNodes?.findIndex(node => node?.id === "stop")
        console.log({stopNodeIndex})
        if (stopNodeIndex !== -1) {
          updatedNodes[stopNodeIndex] = {
            ...updatedNodes[stopNodeIndex],
            position: { x: -776.5623579020968, y: 94.11021882782666 }
          }
        }
        return updatedNodes
      })

      setTimeout(() => {
        setFocusNodeId("whole")
      }, 500)
    }
  }, [segmentName]);

  const workflowData = useRecoilValue(workflowDataAtom)

  useEffect(() => {
    // console.log({workflowData})
    setFocusNodeId(null)
    if (workflowData?.enrich_template) {
      setNodes(prevNodes => {
        const updatedNodes = [...prevNodes, ...enrichNodes]
        return updatedNodes
      })

      setTimeout(() => {
        setFocusNodeId("whole")
      }, 500)
    }
  }, [workflowData])

  return (
    <>
      <WorkflowMainHeader 
        data={"Cart Abandonment Conversion"}
        colorPicked={colorPicked}
        setColorPicked={setColorPicked}
        setSelectedRowID={setSelectedRowID}
        setNodesList={setNodesList}
        setNewRecords={setNewRecords}
        setIsCollapsed={setIsCollapsed}
        testClicked={testClicked}
        setTestClicked={setTestClicked}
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
              minZoom={0.05}
              maxZoom={2}
            />
          </ReactFlowProvider>
          {/* {newRecords && newRecords?.length > 0 && ( */}
          {testClicked && (
            <>
              {!isCollapsed && <div className="left-resize-handle" onMouseDown={handleMouseDown} style={{ right: `${siderWidth}px` }} />}
              <button
                onClick={toggleCollapse}
                className={`absolute top-12 z-50 duration-300 ease-in-out`}
                style={{right: isCollapsed ? '2rem' : `${siderWidth + 10}px`}}
              >
                {isCollapsed ? <DoubleLeftOutlined /> : <DoubleRightOutlined />}
              </button>
              {<DummyRightSider siderWidth={siderWidth} nodesList={nodesList} isCollapsed={isCollapsed} />}
            </>
          )}
          {/* )} */}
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
            name="Cart Abandonment Conversion"
          />
      }
    </>
  );
};

export default CustomerConversion;
