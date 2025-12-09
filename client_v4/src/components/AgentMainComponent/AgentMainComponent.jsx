import React, { useState, useEffect } from "react";
import { Input, Select, Button } from "antd";
import NavBar from "../NavBar/NavBar";
import AgentCardWrapper from "../AgentCardWrapper/AgentCardWrapper";
import AgentFooter from "../AgentFooter/AgentFooter";

import inputImg from "../../assets/images/inputImg.png";
import outputImg from "../../assets/images/outputImg.png";
import splitTextImg from "../../assets/images/splitTextImg.png";
import getListImg from "../../assets/images/getListImg.png";
import combineTextImg from "../../assets/images/combineTextImg.png";
import webScraperImg from "../../assets/images/webScraperImg.png";
import companyImg from "../../assets/images/companyImg.png";
import summaryImg from "../../assets/images/summaryImg.png";
import slackImg from "../../assets/images/slackLogo.png";
import hubspotImg from "../../assets/images/hubspot.png";
import personImg from "../../assets/images/personImg.png";
import calcImg from "../../assets/images/calcImg.png";
import parseImg from "../../assets/images/parseImg.png";
import robotImg from "../../assets/images/robotImg.png";
import { useRecoilValue } from "recoil";
import { selectedGalleryAtom, selectedGalleryCategoryAtom } from "../../store";
import { initialNodes } from "../../pages/Gumloop/EnrichmentGumloop";
import './AgentMainComponent.css'
import AgentCustomBtn from "../AgentCustomBtn/AgentCustomBtn";
import { authUserAtom } from "../../store/atoms/AuthUserAtoms";

const { Search } = Input;

export const navBarValues = [
  // "Favourites",
  // "Revenue",
  // "Marketing",
  // "CS/CX",
  // "Advertising",
  // "BI/Reporting",
  // "Data Ops",
  // "Compliance",
  // "Alerts",
  // "Research",
  // "Aquisition",
  // "Retention",
  // "Expansion"
];

export const initialValues = [
  {
    name: "Smart Lead Segmentation",
    des: "End-to-end AI pipeline for enriching, scoring, and segmenting leads.",
    category: 0,
    process: "The AI-powered system begins by identifying Closed-Won deals in HubSpot, retrieves related accounts and contacts, enriches them, identifies lookalikes, filters signals, scores leads, segments them, and finally pushes prioritized leads back into the CRM for activation.",
    output: "Enriched, scored, and segmented leads pushed to HubSpot CRM.",
    tools: ["Hubspot", "Salesforce"],
    route: "smart-lead-segmentation",
    href: "/smart-lead-segmentation?template=true&flow_id=u1So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [
      {
        id: "closedWonPull",
        type: "closedWonPull",
        position: { x: -1142.6371570916674, y: -317.21020401285284 },
        borderColor: "#2563EB"
      },
      {
        id: "enrichAccounts",
        type: "enrichAccounts",
        position: { x: -345.1443707194958, y: -343.40333344027727 },
        borderColor: "#78350F",
        label: "oGraph: Validator"
      },
      {
        id: "push",
        type: "push",
        position: { x: 453.87206390479514, y: -351.28780987787854 },
        borderColor: "#2563EB",
      }
    ],
    initialEdges: [
      {
        id: "closedWonPull->enrichAccounts",
        source: "closedWonPull",
        target: "enrichAccounts",
        sourceHandle: "a",
        animated: true,
      },
      {
        id: "enrichAccounts->push",
        source: "enrichAccounts",
        target: "push",
        sourceHandle: "a",
        animated: true,
      }
    ]
  },
  {
    name: "Precision",
    des: "Targeted AI workflow for contact enrichment and LinkedIn activation",
    category: 100,
    process: "The workflow begins by uploading a contact list with emails, then uses AI-based enrichment and matching to enhance the data. An audience is built and exported through a LinkedIn-compatible CSV. The user is redirected to LinkedIn to create and finalize the campaign. Analytics and performance data are captured for evaluation",
    output: "Enriched contact list exported to LinkedIn and campaign initiated",
    tools: ["Hubspot", "Salesforce"],
    route: "precision",
    href: "/precision?template=true&flow_id=u1So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [
      {
        id: "listUpload",
        type: "listUpload",
        position: { x: -1142.6371570916674, y: -317.21020401285284 },
        borderColor: "#16A34A"
      },
      {
        id: "buildAudience",
        type: "buildAudience",
        position: { x: -345.1443707194958, y: -343.40333344027727 },
        borderColor: "#78350F",
        label: "oGraph: Validator"
      },
      {
        id: "campaign",
        type: "campaign",
        position: { x: 453.87206390479514, y: -351.28780987787854 },
        borderColor: "#1E293B",
      }
    ],
    initialEdges: [
      {
        id: "listUpload->buildAudience",
        source: "listUpload",
        target: "buildAudience",
        sourceHandle: "a",
        animated: true,
      },
      {
        id: "buildAudience->campaign",
        source: "buildAudience",
        target: "campaign",
        sourceHandle: "a",
        animated: true,
      }
    ]
  },
  {
    name: "Pinpoint",
    des: "Pinpoint AI workflow for lookalike audience activation",
    category: 101,
    process: "The workflow begins by defining a seed audience through uploading, pasting, or filtering account lists. It uses graph-based modeling to generate lookalike accounts. Pinpoint engagement and intent signals are applied to filter these candidates. The user sets limits, selects personas for alignment, and creates actionable segments. Finally, the output is routed to a selected external destination for Pinpoint-targeted activation.",
    output: "Pinpoint lookalike audience ready for targeted activation",
    tools: ["Hubspot", "Salesforce"],
    route: "pinpoint",
    href: "/pinpoint?template=true&flow_id=u1So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [
      {
        id: "source",
        type: "source",
        position: { x: -1142.6371570916674, y: -317.21020401285284 },
        borderColor: "#16A34A"
      },
      {
        id: "getAccounts",
        type: "getAccounts",
        position: { x: -345.1443707194958, y: -343.40333344027727 },
        borderColor: "#78350F",
        label: "oGraph: Validator"
      },
      {
        id: "destination",
        type: "destination",
        position: { x: 453.87206390479514, y: -351.28780987787854 },
        borderColor: "#1E293B",
      }
    ],
    initialEdges: [
      {
        id: "source->getAccounts",
        source: "source",
        target: "getAccounts",
        sourceHandle: "a",
        animated: true,
      },
      {
        id: "getAccounts->destination",
        source: "getAccounts",
        target: "destination",
        sourceHandle: "a",
        animated: true,
      }
    ]
  },
  {
    name: "Cart Abandonment Conversion",
    des: "AI driven workflow to analyze customer behaviour & optimization",
    category: 1,
    process: 'When a customer abandons their cart, the platform leverages AI to analyze customer data and generate personalized marketing strategies. By integrating demographic insights, it creates targeted email and ad campaigns. A continuous learning loop tracks performance, refining customer segments and improving conversion tactics with each interaction.',
    output: 'AI-driven cart recovery with email & ads for conversion',
    tools: ['Salesforce', "LinkedIn Sales Navigator", 'Gmail', "Calendly"],
    route: "conversion-platform",
    href: "/conversion-platform?template=true&flow_id=u1So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [
      {
        id: "timeTrigger",
        type: "timeTrigger",
        position: {x: -1901.6462125256126, y: -628.835758495607},
        borderColor: "#16A34A"
      },
      {
        id: "klaviyoPull",
        type: "klaviyoPull",
        position: {x: -1268.786002380331, y: -573.0916755639971},
        borderColor: "#0EA5E9",
        label: "Klaviyo: Get Customer Data"
      },
      {
        id: "createExperiment",
        type: "createExperiment",
        position: {x: -874.8179977014297, y: -188.730308249043},
        borderColor: "#B91C1C",
        label: "Create Experiment Group"
      },
      {
        id: "sendEmail",
        type: "sendEmail",
        position: {x: -1517.904375789435, y: 209.765457214236},
        borderColor: "#0F766E",
        label: "Destination Node: Klaviyo"
      },
      {
        id: "abTest",
        type: "abTest",
        position: {x: -576.2532554636955, y: 185.72501419691275},
        borderColor: "#0F766E",
        label: "Destination Node: Meta"
      },
      {
        id: "aiAnalysis",
        type: "aiAnalysis",
        position: {x: -1062.5867937845705, y: 565.0230860103377},
        borderColor: "#0A1128",
        label: "AI: Analysis & Learning"
      }
    ],
    initialEdges: [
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
        id: "klaviyoPull->createExperiment",
        source: "klaviyoPull",
        target: "createExperiment",
        sourceHandle: "a",
        animated: true,
        data: {
          // startLabel: { mainText: 'email', suppText: 'type = text' },
          // endLabel: { mainText: 'email', suppText: 'type = text' }
        },
        type: "circle-edge",
      },
      {
        id: "createExperiment->sendEmail",
        source: "createExperiment",
        target: "sendEmail",
        sourceHandle: "a",
        animated: true,
        data: {
          label: "Email Path"
          // startLabel: { mainText: 'email', suppText: 'type = text' },
          // endLabel: { mainText: 'email', suppText: 'type = text' }
        },
        type: "circle-edge",
      },
      {
        id: "createExperiment->abTest",
        source: "createExperiment",
        target: "abTest",
        sourceHandle: "a",
        animated: true,
        data: {
          label: "Ad Path"
          // startLabel: { mainText: 'email', suppText: 'type = text' },
          // endLabel: { mainText: 'email', suppText: 'type = text' }
        },
        type: "circle-edge",
      },
      {
        id: "abTest->aiAnalysis",
        source: "abTest",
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
        id: "sendEmail->aiAnalysis",
        source: "sendEmail",
        target: "aiAnalysis",
        sourceHandle: "a",
        animated: true,
        data: {
          // startLabel: { mainText: 'email', suppText: 'type = text' },
          // endLabel: { mainText: 'email', suppText: 'type = text' }
        },
        type: "circle-edge",
      },
    ],
  }, 
  {
    name: "Champion Tracking",
    des: "Time-triggered workflow retrieves, processes, and pushes Lead/Account data.",
    category: 0,
    process: 'The workflow starts with a time trigger, pulls data, searches a master table, and checks specific criteria. Based on decisions, it creates or updates accounts and leads. The data is then pushed to service connectors, followed by notifications sent via alerts at the end of the process.',
    output: 'Leads/Accounts processed and pushed, with alerts triggered.',
    tools: ['Salesforce', "LinkedIn Sales Navigator", 'Gmail', "Calendly"],
    route: "champion-tracking",
    href: "/champion?template=true&flow_id=u1So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [
      {
        id: "timeTrigger",
        type: "timeTrigger",
        position: { x: -1305.3265227400584, y: -168.21412261187163 },
        borderColor: "#16A34A"
      },
      {
        id: "serviceConnectorPull",
        type: "serviceConnectorPull",
        position: { x: -797.9172523632192, y: -386.6745088595335 },
        borderColor: "#2563EB"
      },
      {
        id: "serviceConnectorPush",
        type: "serviceConnectorPush",
        position: { x: -58.14407345149675, y: 9.706110220792539 },
        borderColor: "#2563EB"
      },
      {
        id: "alert",
        type: "alert",
        position: { x: -150.39859961283764, y: 313.4033263951801 },
        borderColor: "#1E293B"
      },
    ],
    initialEdges: [
      {
        id: "timeTrigger->serviceConnectorPull",
        source: "timeTrigger",
        target: "serviceConnectorPull",
        sourceHandle: "a",
        animated: true,
        data: {
          // startLabel: { mainText: "email", suppText: "type = text" },
          // endLabel: {
          //   mainText: "enriched information",
          //   suppText: "type = text",
          // },
        },
        type: "circle-edge",
      },
      {
        id: "serviceConnectorPull->serviceConnectorPush",
        source: "serviceConnectorPull",
        target: "serviceConnectorPush",
        sourceHandle: "a",
        animated: true,
        data: {
          // startLabel: { mainText: "email", suppText: "type = text" },
          // endLabel: {
          //   mainText: "enriched information",
          //   suppText: "type = text",
          // },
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
          // startLabel: { mainText: "email", suppText: "type = text" },
          // endLabel: {
          //   mainText: "enriched information",
          //   suppText: "type = text",
          // },
        },
        type: "circle-edge",
      },
    ],
  },
    //Tags not found
    //Tags not found
  {
    name: "Identifying Relevant Contacts in High Intent Accounts",
    des: "Time-triggered workflow pulls data, processes it in a loop, searches for contacts, aggregates results, and pushes data.",
    category: 1,
    process: 'The workflow starts with a time trigger, pulling data via a service connector. It enters a loop, setting variables and searching for contacts using oGraph. Results are aggregated, then either pushed to a service connector or cycled back into the loop for further processing.',
    output: 'Contacts processed, aggregated, and data pushed to service connector.',
    tools: ['Salesforce', "LinkedIn Sales Navigator", 'Gmail', "Calendly"],
    route: "high-intent",
    href: "/intent?template=true&flow_id=u1So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [
      {
        id: "timeTrigger",
        type: "timeTrigger",
        position: { x: -1551.68591656412, y: -392.3813034448083 },
        borderColor: "#16A34A"
      },
      {
        id: "serviceConnectorPull",
        type: "serviceConnectorPull",
        position: { x: -965.3122138518738, y: -351.62731648551494 },
        borderColor: "#2563EB"
      },
      {
        id: "loop",
        type: "loop",
        position: { x: -178.1440734514963, y: 159.70611022079243 },
        borderColor: "#E11D48"
      },
      {
        id: "aggregator",
        type: "aggregator",
        position: { x: -786.000761405584, y: 403.4033263951801 },
        borderColor: "#E11D48"
      },
      {
        id: "serviceConnectorPush",
        type: "serviceConnectorPush",
        position: { x: -928.1543293294208, y: 695.5194065855908 },
        borderColor: "#2563EB"
      },
    ],
    initialEdges: [
      {
        id: "timeTrigger->serviceConnectorPull",
        source: "timeTrigger",
        target: "serviceConnectorPull",
        sourceHandle: "a",
        animated: true,
        data: {
          // startLabel: { mainText: "email", suppText: "type = text" },
          // endLabel: {
          //   mainText: "enriched information",
          //   suppText: "type = text",
          // },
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
          // startLabel: { mainText: "email", suppText: "type = text" },
          // endLabel: {
          //   mainText: "enriched information",
          //   suppText: "type = text",
          // },
        },
        type: "circle-edge",
      },
      {
        id: "loop->aggregator",
        source: "loop",
        target: "aggregator",
        sourceHandle: "a",
        animated: true,
        data: {
          // startLabel: { mainText: "email", suppText: "type = text" },
          // endLabel: {
          //   mainText: "enriched information",
          //   suppText: "type = text",
          // },
        },
        type: "circle-edge",
      },
      {
        id: "aggregator->loop",
        source: "aggregator",
        target: "loop",
        sourceHandle: "b",
        targetHandle: "b",
        animated: true,
        data: {
          // startLabel: { mainText: "email", suppText: "type = text" },
          // endLabel: {
          //   mainText: "enriched information",
          //   suppText: "type = text",
          // },
        },
        type: "circle-edge",
      },
      {
        id: "aggregator->serviceConnectorPush",
        source: "aggregator",
        target: "serviceConnectorPush",
        sourceHandle: "a",
        animated: true,
        data: {
          // startLabel: { mainText: "email", suppText: "type = text" },
          // endLabel: {
          //   mainText: "enriched information",
          //   suppText: "type = text",
          // },
        },
        type: "circle-edge",
      },
    ],
  },
  {
    name: "Time Triggered Lead, Contact or Account Enrichment",
    des: "Time-triggered process enriches lead, contact, or account data by pulling, updating, and pushing it to relevant services.",
    category: 1,
    process: 'This workflow begins with a time trigger, pulling existing lead, contact, or account data. The system enriches this information by querying external services or databases. After enrichment, updated data is either appended to existing records or new records are created. The enriched data is then routed to the appropriate systems, completing the enrichment cycle.',
    output: 'Leads, contacts, or accounts enriched and pushed.',
    tools: ['Salesforce', "LinkedIn Sales Navigator", 'Gmail', "Calendly"],
    route: "time-triggered-lead",
    href: "/time-triggered?template=true&flow_id=u1So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [
      {
        id: "timeTrigger",
        type: "timeTrigger",
        position: { x: -1558.052614646018, y: -487.1770681219017 },
        borderColor: "#16A34A"
      },
      {
        id: "serviceConnectorPull",
        type: "serviceConnectorPull",
        position: { x: -1038.8836938801187, y: -225.74910570395673 },
        borderColor: "#2563EB"
      },
      {
        id: "loop",
        type: "loop",
        position: { x: -458.1440734514963, y: 109.70611022079243 },
        borderColor: "#E11D48"
      },
      {
        id: "aggregator",
        type: "aggregator",
        position: { x: -841.000761405584, y: 313.4033263951801 },
        borderColor: "#E11D48"
      },
      {
        id: "serviceConnectorPush",
        type: "serviceConnectorPush",
        position: { x: -1018.1543293294199, y: 671.1444065855906 },
        borderColor: "#2563EB"
      },
    ],
    initialEdges: [
      {
        id: "timeTrigger->serviceConnectorPull",
        source: "timeTrigger",
        target: "serviceConnectorPull",
        sourceHandle: "a",
        animated: true,
        data: {
          // startLabel: { mainText: "email", suppText: "type = text" },
          // endLabel: {
          //   mainText: "enriched information",
          //   suppText: "type = text",
          // },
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
          // startLabel: { mainText: "email", suppText: "type = text" },
          // endLabel: {
          //   mainText: "enriched information",
          //   suppText: "type = text",
          // },
        },
        type: "circle-edge",
      },
      {
        id: "loop->aggregator",
        source: "loop",
        target: "aggregator",
        sourceHandle: "a",
        animated: true,
        data: {
          // startLabel: { mainText: "email", suppText: "type = text" },
          // endLabel: {
          //   mainText: "enriched information",
          //   suppText: "type = text",
          // },
        },
        type: "circle-edge",
      },
      {
        id: "aggregator->loop",
        source: "aggregator",
        target: "loop",
        sourceHandle: "b",
        targetHandle: "b",
        animated: true,
        data: {
          // startLabel: { mainText: "email", suppText: "type = text" },
          // endLabel: {
          //   mainText: "enriched information",
          //   suppText: "type = text",
          // },
        },
        type: "circle-edge",
      },
      {
        id: "aggregator->serviceConnectorPush",
        source: "aggregator",
        target: "serviceConnectorPush",
        sourceHandle: "a",
        animated: true,
        data: {
          // startLabel: { mainText: "email", suppText: "type = text" },
          // endLabel: {
          //   mainText: "enriched information",
          //   suppText: "type = text",
          // },
        },
        type: "circle-edge",
      },
    ],
  },
  {
    name: "Lead Background Research",
    des: "Do background research on a lead to determine its fitment",
    route: 'sales_crm',
    category: 10,
    process: "AI agents do research on the lead and its account, to determine if this is a good fit based on ICP and persona by generating a score and a concise summary.",
    output: "Lead score and fitment summary",
    strategyOptions: ["Content Marketing", "Demand Gen"],
    goals: ["Acquisition", "Compliance"],
    coreSystems: ["HubSpot"],
    tools: ["Salesforce", "Research Agent"],
    href: "/pipeline?template=true&flow_id=u1So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [
      {
        id: "node-1",
        type: "ioNode",
        position: { x: -250, y: 195 },
        data: {
          label: "User Email",
          icon: inputImg,
          firstKey: "Default Value:",
          firstVal: "max@hubspot.com",
          bgColor: "grey",
        },
      },
      {
        id: "node-3",
        // type: 'output',
        type: "ioNode",
        targetPosition: "top",
        position: { x: -108.7, y: 579.6 },
        data: {
          label: "Output",
          icon: outputImg,
          firstKey: "Output Name:",
          firstVal: "research_results",
          bgColor: "grey",
        },
      },
    ],
    initialEdges: [
      {
        id: "edge-1",
        source: "node-1",
        target: "node-3",
        sourceHandle: "b",
        animated: true,
        data: {
          startLabel: { mainText: "email", suppText: "type = text" },
          endLabel: {
            mainText: "enriched information",
            suppText: "type = text",
          },
        },
        type: "start-end",
      },
    ],
  },
  {
    name: "Intelligent Lead Enrichment and Routing",
    des: "Enriches lead data, scores leads, and routes them to appropriate sales reps.",
    route: 'lead',
    category: 10,
    process: "Lead arrives in Hubspot form. AI agents enrich lead information from HubSpot, calculate lead scores, and automatically assign leads to the most suitable sales representatives in the CRM.",
    output: "Enriched and routed leads",
    tools: ["HubSpot", "Salesforce"],
    strategyOptions: ["Influencer Marketing", "Demand Gen"],
    goals: ["Acquisition", "Compliance"],
    coreSystems: ["G2"],
    href: "/lead?template=true&flow_id=u1So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [
      {
        id: "node-1",
        type: "summarizerNode",
        position: { x: 7.148331091731507, y: 386.68003499334736 },
        data: {
          label: "Webhook Listener",
          icon: hubspotImg,
          firstKey: "Default Value:",
          firstVal: "max@hubspot.com",
          bgColor: "grey",
        },
      },

      {
        id: "node-23",
        // type: 'output',
        type: "summarizerNode",
        targetPosition: "top",
        position: { x: 489.64, y: 991.63 },
        data: {
          label: "iCustomer Person Push API",
          icon: companyImg,
          bgColor: "peach",
          firstKey: "Domain Name",
          firstVal: "hubspot.com",
        },
      },
    ],
    initialEdges: [
      {
        id: "edge-1",
        source: "node-1",
        target: "node-23",
        sourceHandle: "b",
        animated: true,
        data: {
          startLabel: {
            mainText: "webhook data",
            suppText: "type = json",
          },
          endLabel: {
            mainText: "form data",
            suppText: "type = json",
          },
        },
        type: "start-end",
      },
    ],
  },
  {
    name: "Lead Enrichment Waterfall",
    des: "Turn an email address into a detailed fitment analysis",
    route: 'enrichment',
    category: 0,
    process: "You enter anyone work email and the flow dissect and research about the person and its company, run lead and ICP score and share a final analysis and recommendation",
    output: "Lead score and recommendation",
    href: "enrichment",
    strategyOptions: [ "Demand Gen"],
    goals: ["Acquisition", "Compliance"],
    coreSystems: ["OpenGraph"],
    initialNodes: [
      {
        id: "node-1",
        type: "ioNode",
        position: { x: -90, y: 150 },
        data: {
          label: "User Email",
          icon: inputImg,
          firstKey: "Default Value:",
          firstVal: "max@hubspot.com",
          bgColor: "grey",
        },
      },
      {
        id: "node-3",
        // type: 'output',
        type: "ioNode",
        targetPosition: "top",
        position: { x: 187.63, y: 501.46 },
        data: {
          label: "Agent Made Decision",
          icon: robotImg,
          firstKey: "Output Name:",
          firstVal: "research_results",
          bgColor: "grey",
        },
      },
    ],
    initialEdges: [
      {
        id: "edge-1",
        source: "node-1",
        target: "node-3",
        sourceHandle: "b",
        targetHandle: "a",
        animated: true,
        data: {
          startLabel: { mainText: "email", suppText: "type = text" },
          endLabel: {
            mainText: "fit & lead scores",
            suppText: "type = number",
          },
        },
        type: "start-end",
      },
    ],
  },
  //Tags not found
  {
    name: "Programmatic Leads",
    des: "Automatically qualifies leads using data-driven algorithms.",
    category: 10,
    route: 'prog',
    process: "AI agents collect lead data from various sources, apply machine learning algorithms to analyze demographics, firmographics, and behavioral data, then score and qualify leads based on predefined criteria. The system automatically routes high-quality leads to sales teams and provides detailed insights for personalized outreach.",
    href: "/prog?template=true&flow_id=u1So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [
      {
        id: "node-1",
        type: "progIoNode",
        position: { x: 121.73, y: -313.35 },
        data: {
          label: "Input",
          icon: inputImg,
          firstKey: "Account Name:",
          firstVal: "cisco",
          bgColor: "grey",
        },
      },
      {
        id: "node-3",
        // type: 'output',
        type: "progIoNode",
        targetPosition: "top",
        position: { x: 579.23, y: 89.14 },
        data: {
          label: "Output",
          icon: robotImg,
          // firstKey: "Output Name:",
          firstVal: "research_results",
          bgColor: "grey",
        },
      },
    ],
    initialEdges: [
      {
        id: "edge-1",
        source: "node-1",
        target: "node-3",
        sourceHandle: "b",
        targetHandle: "a",
        animated: true,
        data: {
          startLabel: { mainText: "form data", suppText: "type = json" },
          endLabel: { mainText: "lead information", suppText: "type = text" },
        },
        type: "canvas-start-end",
      },
    ],
  },
  {
    name: "AI SDR (Sales Development Representative)",
    des: "Automates initial prospect outreach and qualification.",
    category: 10,
    process: 'AI agents identify target lists based on ICP and persona, analyze lead data, craft personalized messages, and engage prospects through email and LinkedIn, scheduling meetings for human SDRs.',
    output: 'Appointment settings in the calendar with summary',
    tools: ['Salesforce', "LinkedIn Sales Navigator", 'Gmail', "Calendly"],
    href: "/pipeline?template=true&flow_id=u1So8Ta6FEsBsG7F3gb8o9",
    strategyOptions: [ "ABM/ICP","Demand Gen"],
    goals: ["Acquisition"],
    coreSystems: ["SFDC"],
    initialNodes: [
      {
        id: "node-1",
        type: "ioNode",
        position: { x: -250, y: 195 },
        data: {
          label: "User Email",
          icon: inputImg,
          firstKey: "Default Value:",
          firstVal: "max@hubspot.com",
          bgColor: "grey",
        },
      },
      {
        id: "node-3",
        // type: 'output',
        type: "ioNode",
        targetPosition: "top",
        position: { x: -108.7, y: 579.6 },
        data: {
          label: "Output",
          icon: outputImg,
          firstKey: "Output Name:",
          firstVal: "research_results",
          bgColor: "grey",
        },
      },
    ],
    initialEdges: [
      {
        id: "edge-1",
        source: "node-1",
        target: "node-3",
        sourceHandle: "b",
        animated: true,
        data: {
          startLabel: { mainText: "email", suppText: "type = text" },
          endLabel: {
            mainText: "enriched information",
            suppText: "type = text",
          },
        },
        type: "start-end",
      },
    ],
  },
  {
    name: "AI Marketer - Multi-Channel Campaign Orchestrator",
    des: "Coordinates and optimizes marketing campaigns across various channels.",
    category: 2,
    process: "AI agents plan, execute, and adjust campaigns based on real-time performance data across email, social media, and advertising platforms.",
    output: "Optimized, cross-channel marketing campaigns with real-time adjustments",
    tools: ["HubSpot", "Hootsuite"],
    strategyOptions: [ 'Performance Marketing', 'Demand Gen', 'ABM/ ICP', 'Content Marketing'],
    goals: ["Acquisition"],
    coreSystems: ["SFDC"],
    href: "/pipeline?template=true&flow_id=u5So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [],
    initialEdges: [],
  },
  {
    name: "Predictive Lead Scoring",
    des: "Identifies and prioritizes high-quality leads for marketing nurture campaigns.",
    category: 2,
    process: "AI agents analyze historical conversion data, lead behaviors, and firmographics to assign scores and recommend next best actions.",
    output: "Scored and segmented leads with recommended actions",
    tools: ["Marketo", "Salesforce"],
    strategyOptions: ['Demand Gen', 'ABM/ ICP'],
    goals: ["Retention"],
    coreSystems: ["SFDC"],
    href: "/pipeline?template=true&flow_id=u6So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [],
    initialEdges: [],
  },
  {
    name: "Proactive Customer Health Monitor",
    des: "Predicts potential churn and suggests preemptive actions.",
    category: 3,
    process: "AI agents analyze product usage data, support tickets, and customer feedback to identify at-risk accounts and recommend interventions.",
    output: "At-risk account list with recommended interventions",
    tools: ["Gainsight", "Zendesk"],
    strategyOptions: ['Content Marketing'],
    goals: ["Retention"],
    coreSystems: ["HubSpot"],
    href: "/pipeline?template=true&flow_id=u7So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [],
    initialEdges: [],
  },
  {
    name: "Intelligent Ticket Routing",
    des: "Automatically assigns and prioritizes customer support tickets.",
    category: 3,
    process: "AI agents analyze ticket content, customer history, and agent expertise to route issues to the most appropriate team or individual.",
    output: "Optimally routed and prioritized support tickets",
    tools: ["Zendesk", "Salesforce Service Cloud"],
    strategyOptions: ['Influencer Marketing'],
    goals: ["Retention"],
    coreSystems: ["G2"],
    href: "/pipeline?template=true&flow_id=u8So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [],
    initialEdges: [],
  },
  {
    name: "Voice of Customer Analyzer",
    des: "Synthesizes customer feedback from multiple sources to identify trends and sentiment.",
    category: 3,
    process: "AI agents collect and analyze data from surveys, social media, support tickets, and call transcripts to generate actionable insights.",
    output: "Actionable customer insights and sentiment analysis reports",
    tools: ["Qualtrics", "Clarabridge"],
    strategyOptions: ['Demand Gen'],
    goals: ["Retention", "Compliance"],
    coreSystems: ["OpenGraph"],
    href: "/pipeline?template=true&flow_id=u9So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [],
    initialEdges: [],
  },
  {
    name: "Cross-Platform Budget Optimizer",
    des: "Dynamically allocates advertising budget across multiple platforms for maximum ROI.",
    category: 4,
    process: "AI agents monitor performance metrics, analyze historical data, and adjust budget allocation in real-time across various ad platforms.",
    output: "Optimized budget allocation across ad platforms",
    tools: ["Google Ads", "Facebook Ads Manager"],
    strategyOptions: ['Advertising', 'Performance Marketing', 'Demand Gen'],
    goals: ["Retention"],
    coreSystems: ["Bombora"],
    href: "/pipeline?template=true&flow_id=u10So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [],
    initialEdges: [],
  },
  {
    name: "Creative A/B Testing Automator",
    des: "Continuously tests and optimizes ad creatives across campaigns.",
    category: 4,
    process: "AI agents generate variations of ad copy and visuals, run tests, analyze performance, and automatically implement winning combinations.",
    output: "High-performing ad creatives for each campaign",
    tools: ["Persado", "Phrasee"],
    strategyOptions: ['Performance Marketing', 'Demand Gen', 'ABM/ ICP', 'Content Marketing'],
    goals: ["Retention"],
    coreSystems: ["SFDC"],
    href: "/pipeline?template=true&flow_id=u11So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [],
    initialEdges: [],
  },
  {
    name: "Audience Lookalike Expander",
    des: "Identifies and targets new audiences similar to high-performing segments.",
    category: 4,
    process: "AI agents analyze characteristics of converting customers, find similar profiles in advertising platforms, and create expanded targeting segments.",
    output: "Expanded, high-potential audience segments for targeting",
    tools: ["Facebook Audience Insights", "Google Ads Customer Match"],
    strategyOptions: ['ABM/ICP', 'Performance Marketing', 'Demand Gen'],
    goals: ["Expansion"],
    coreSystems: ["SFDC"],
    href: "/pipeline?template=true&flow_id=u12So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [],
    initialEdges: [],
  },
  {
    name: "Automated Insight Generator",
    des: "Proactively identifies significant trends and anomalies in business data.",
    category: 5,
    process: "AI agents continuously analyze data across various sources, detect patterns or deviations, and generate natural language summaries of key findings.",
    output: "Automated reports highlighting key business insights and anomalies",
    tools: ["Power BI", "Tableau"],
    strategyOptions: ['Content Marketing'],
    goals: ["Expansion"],
    coreSystems: ["HubSpot"],
    href: "/pipeline?template=true&flow_id=u13So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [],
    initialEdges: [],
  },
  {
    name: "Predictive Sales Forecasting",
    des: "Generates accurate sales projections based on historical and current data.",
    category: 5,
    process: "AI agents analyze sales pipeline, historical performance, and external factors to create detailed forecasts and confidence intervals.",
    output: "Detailed sales forecasts with confidence intervals",
    tools: ["Salesforce Einstein", "InsightSquared"],
    strategyOptions: ['Influencer Marketing'],
    goals: ["Expansion"],
    coreSystems: ["G2"],
    href: "/pipeline?template=true&flow_id=u14So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [],
    initialEdges: [],
  },
  {
    name: "Cross-Functional KPI Dashboard",
    des: "Creates and maintains a real-time, company-wide performance dashboard.",
    category: 5,
    process: "AI agents collect data from various departments, calculate KPIs, and dynamically update a centralized dashboard with the most relevant metrics.",
    output: "Real-time, interactive KPI dashboard for all departments",
    tools: ["Domo", "Sisense"],
    strategyOptions: ['Demand Gen'],
    goals: ["Expansion"],
    coreSystems: ["OpenGraph"],
    href: "/pipeline?template=true&flow_id=u15So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [],
    initialEdges: [],
  },
  {
    name: "Data Quality Monitor",
    des: "Continuously checks and maintains data quality across systems.",
    category: 6,
    process: "AI agents perform regular data audits, identify inconsistencies or errors, and either auto-correct issues or alert relevant teams.",
    output: "Data quality reports and automated error corrections",
    tools: ["Talend", "Informatica"],
    strategyOptions: ['Advertising'],
    goals: ["Expansion"],
    coreSystems: ["Bombora"],
    href: "/pipeline?template=true&flow_id=u16So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [],
    initialEdges: [],
  },
  {
    name: "ETL Workflow Optimizer",
    des: "Improves efficiency of data extraction, transformation, and loading processes.",
    category: 6,
    process: "AI agents analyze ETL job performance, identify bottlenecks, and suggest or implement optimizations to reduce processing time and resource usage.",
    output: "Optimized ETL workflows with reduced processing time",
    tools: ["Alteryx", "Matillion"],
    strategyOptions: ['Performance Marketing'],
    goals: ["Expansion"],
    coreSystems: ["SFDC"],
    href: "/pipeline?template=true&flow_id=u17So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [],
    initialEdges: [],
  },
  {
    name: "Adaptive Data Modeling",
    des: "Automatically adjusts data models based on changing business requirements and data patterns.",
    category: 6,
    process: "AI agents monitor data usage patterns, analyze query performance, and propose or implement changes to data models for improved efficiency.",
    output: "Continuously optimized data models for improved query performance",
    tools: ["dbt", "Snowflake"],
    strategyOptions: ['ABM/ICP'],
    goals: ["Compliance"],
    coreSystems: ["SFDC"],
    href: "/pipeline?template=true&flow_id=u18So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [],
    initialEdges: [],
  },
  {
    name: "GDPR Compliance Checker",
    des: "Ensures ongoing compliance with GDPR and other data protection regulations.",
    category: 7,
    process: "AI agents scan databases and data flows, identify potential compliance issues, and generate reports or trigger remediation workflows.",
    output: "Compliance status reports and remediation task lists",
    tools: ["OneTrust", "BigID"],
    strategyOptions: ['Content Marketing'],
    goals: ["Compliance"],
    coreSystems: ["HubSpot"],
    href: "/pipeline?template=true&flow_id=u19So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [],
    initialEdges: [],
  },
  {
    name: "Sensitive Data Detector",
    des: "Identifies and classifies sensitive information across company systems.",
    category: 7,
    process: "AI agents use NLP and pattern recognition to scan documents, databases, and communications for sensitive data, flagging items for review or protection.",
    output: "Mapped sensitive data locations with security recommendations",
    tools: ["Microsoft Information Protection", "Varonis"],
    strategyOptions: ['Influencer Marketing'],
    goals: ["Compliance"],
    coreSystems: ["G2"],
    href: "/pipeline?template=true&flow_id=u20So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [],
    initialEdges: [],
  },
  {
    name: "Regulatory Change Monitor",
    des: "Tracks and assesses the impact of new regulations on business operations.",
    category: 7,
    process: "AI agents monitor regulatory sources, analyze new rules, and generate impact assessments and action plans for affected departments.",
    output: "Regulatory impact assessments and action plans",
    tools: ["Thomson Reuters Regulatory Intelligence", "Compliance.ai"],
    strategyOptions: ['Demand Gen'],
    goals: ["Compliance"],
    coreSystems: ["OpenGraph"],
    href: "/pipeline?template=true&flow_id=u21So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [],
    initialEdges: [],
  },
  {
    name: "High-Value Prospect Notifier",
    des: "Identifies and alerts sales teams about high-potential prospects requiring immediate attention.",
    category: 8,
    process: "AI agents analyze prospect behavior, firmographics, and intent signals to identify high-potential leads and provide actionable notifications to sales reps.",
    output: "Prioritized list of high-value prospects with engagement recommendations",
    tools: ["Salesforce", "ZoomInfo"],
    strategyOptions: ['Advertising','ABM/ICP'],
    goals: ["Retention", "Compliance"],
    coreSystems: ["Bombora"],
    href: "/pipeline?template=true&flow_id=u22So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [],
    initialEdges: [],
  },
  {
    name: "Churn Risk Alert System",
    des: "Predicts and notifies teams about customers at risk of churning.",
    category: 8,
    process: "AI agents monitor customer usage patterns, support interactions, and contract details to identify churn risks and suggest personalized retention tactics.",
    output: "Real-time alerts of at-risk accounts with retention strategies",
    tools: ["Gainsight", "Totango"],
    strategyOptions: ['Performance Marketing','ABM/ICP'],
    goals: ["Retention", "Compliance"],
    coreSystems: ["SFDC"],
    href: "/pipeline?template=true&flow_id=u23So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [],
    initialEdges: [],
  },
  {
    name: "Competitive Threat Detector",
    des: "Alerts teams to potential competitive threats in customer accounts.",
    category: 8,
    process: "AI agents analyze customer communications, social media, and industry news to detect signs of competitor engagement and provide actionable intelligence.",
    output: "Timely alerts on competitive activities with defensive strategies",
    tools: ["Gong.io", "Crayon"],
    strategyOptions: ['ABM/ICP'],
    goals: ["Retention"],
    coreSystems: ["G2"],
    href: "/pipeline?template=true&flow_id=u24So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [],
    initialEdges: [],
  },
  {
    name: "Upsell/Cross-sell Opportunity Alerter",
    des: "Identifies and notifies teams about potential upsell or cross-sell opportunities within existing accounts.",
    category: 8,
    process: "AI agents analyze customer usage data, purchase history, and industry trends to identify expansion opportunities and suggest targeted offerings.",
    output: "Personalized upsell/cross-sell recommendations for each account",
    tools: ["Salesforce", "Gainsight"],
    strategyOptions: ['ABM/ICP'],
    goals: ["Retention", "Expansion"],
    coreSystems: ["SFDC"],
    href: "/pipeline?template=true&flow_id=u25So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [],
    initialEdges: [],
  },
  {
    name: "Customer Sentiment Shift Detector",
    des: "Monitors and alerts teams to significant changes in customer sentiment.",
    category: 8,
    process: "AI agents analyze customer interactions across various touchpoints (support, social media, surveys) to detect meaningful changes in sentiment and provide context-aware notifications.",
    output: "Real-time alerts on customer sentiment shifts with context and suggested actions",
    tools: ["Qualtrics", "Sprout Social"],
    strategyOptions: ['ABM/ICP'],
    goals: ["Retention", "Expansion"],
    coreSystems: ["SFDC"],
    href: "/pipeline?template=true&flow_id=u26So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [],
    initialEdges: [],
  },
  {
    name: "Market Trend Analyzer",
    des: "Identifies emerging market trends and opportunities.",
    category: 9,
    process: "AI agents analyze news sources, social media, and industry reports to detect emerging trends, sentiment shifts, and potential market opportunities.",
    output: "Market trend reports with opportunity analysis",
    tools: ["Quid", "Brandwatch"],
    strategyOptions: ['Demand Gen','ABM/ICP'],
    goals: ["Acquisition"],
    coreSystems: ["G2"],
    href: "/pipeline?template=true&flow_id=u27So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [],
    initialEdges: [],
  },
  {
    name: "Ideal Customer Profile (ICP) Generator",
    des: "Dynamically creates and updates ideal customer profiles based on successful deals and market changes.",
    category: 9,
    process: "AI agents analyze closed-won deals, customer success metrics, and market data to continuously refine and segment ICPs, informing targeting and positioning strategies.",
    output: "Detailed ICP segmentation with targeting recommendations",
    tools: ["Salesforce", "Datanyze"],
    strategyOptions: ['Demand Gen','ABM/ICP'],
    goals: ["Acquisition"],
    coreSystems: ["G2"],
    href: "/pipeline?template=true&flow_id=u28So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [],
    initialEdges: [],
  },
  {
    name: "Competitive Positioning Tracker",
    des: "Monitors and analyzes competitor positioning to inform GTM strategies.",
    category: 9,
    process: "AI agents track competitor messaging, product features, and market reception to provide insights on competitive differentiation and positioning opportunities.",
    output: "Competitive landscape map with positioning gap analysis",
    tools: ["Crayon", "G2 Crowd"],
    strategyOptions: ['Demand Gen','ABM/ICP'],
    goals: ["Acquisition"],
    coreSystems: ["G2"],
    href: "/pipeline?template=true&flow_id=u29So8Ta6FEsBsG7F3gb8o9",
    initialNodes: [],
    initialEdges: [],
  },
  //Tags not found 
    //Tags not found
  {
    name: "Basic Lead Enrichment, Scoring & Routing from Webhook",
    des: "Webhook-triggered lead enrichment process adds scoring and routes leads to services.",
    category: 1,
    process: 'This workflow is initiated by a webhook when new lead information is received. It enriches the lead data using external sources, assigns a lead score based on predefined criteria, and then routes the lead to the appropriate team or system for further follow-up. The scoring helps prioritize leads, ensuring high-quality prospects receive attention first.',
    output: 'Leads enriched, scored, and routed.',
    tools: ['Salesforce', "LinkedIn Sales Navigator", 'Gmail', "Calendly"],
    route: "basic-lead-enrich",
    href: "",
    initialNodes: [],
    initialEdges: [],
  },
    //Tags not found
  {
    name: "Advanced Lead Enrichment, Scoring & Routing from Webhook",
    des: "Webhook-based lead enrichment adds advanced scoring, complex routing, and enrichment.",
    category: 1,
    process: 'Upon receiving lead data through a webhook, this workflow performs advanced enrichment by leveraging multiple data sources. Sophisticated scoring algorithms are applied, incorporating additional criteria such as behavioral signals or demographic data. The workflow then routes leads using complex rules to specific teams or automated systems for immediate action, ensuring high-value leads are prioritized and handled accordingly.',
    output: 'Leads enriched, advanced scored, and routed.',
    tools: ['Salesforce', "LinkedIn Sales Navigator", 'Gmail', "Calendly"],
    route: "advanced-lead-enrich",
    href: "",
    initialNodes: [],
    initialEdges: [],
  },
];

const AgentMainComponent = () => {
  const [penTestTenant, setPenTestTenant] = useState(false);

  const penTestAgents = ["Identifying Relevant Contacts in High Intent Accounts", "Champion Tracking"]

  const [values, setValues] = useState(penTestTenant ? initialValues : initialValues?.filter(val => penTestAgents?.some(pen => pen === val?.name)));
  const [selectedStrategies, setSelectedStrategies] = useState([]);
  const [selectedGoals, setSelectedGoals] = useState([]);
  const [selectedCoreSystems, setSelectedCoreSystems] = useState([]);
  const authUser = useRecoilValue(authUserAtom)
  const [favouritesSelected, setFavouritesSelected] = useState(false);

  const onSearch = (value) => {
    const filteredValues = initialValues.filter((item) =>
      item.name.toLowerCase().includes(value.toLowerCase())
    );
    applyFilters(filteredValues);
  };

  const applyFilters = (filteredList) => {
    const filteredValues = filteredList.filter((item) => {
      const strategyMatch = selectedStrategies.length
        ? item?.strategyOptions?.some(opt => selectedStrategies.includes(opt))
        : true;
      const goalMatch = selectedGoals.length
        ? item?.goals?.some(goal => selectedGoals.includes(goal))
        : true;
      const coreSystemMatch = selectedCoreSystems.length
        ? item?.coreSystems?.some(core => selectedCoreSystems.includes(core))
        : true;
      return strategyMatch && goalMatch && coreSystemMatch;
    });
    setValues(filteredValues);
  };
  const selectedGallery = useRecoilValue(selectedGalleryAtom);
  const selectedCategory = useRecoilValue(selectedGalleryCategoryAtom)
  console.log({selectedGallery})
  useEffect(() => {
    if (localStorage.getItem("workflow")) {
      const configure = JSON.parse(localStorage.getItem("workflow"));
      setValues((prevValues) => [
        ...configure?.map((conf) => ({
          name: conf?.name,
          des: conf?.des,
          href: "enrich",
          genOutput: conf?.genOutput,
          works: conf?.works,
          initialNodes: [
            {
              ...initialNodes?.filter(
                (node) => node?.id === conf?.input?.nodeId
              )[0],
              position: { x: -90, y: 150 },
            },
            {
              ...initialNodes?.filter(
                (node) => node?.id === conf?.output?.nodeId
              )[0],
              position: { x: 187.63, y: 501.46 },
            },
          ],
          initialEdges: [
            {
              id: "edge-1",
              source: conf?.input?.nodeId,
              target: conf?.output?.nodeId,
              sourceHandle: "b",
              targetHandle: "a",
              animated: true,
              data: {
                startLabel: {
                  mainText: conf?.input?.nodeOutput,
                  suppText: `type = ${conf?.input?.outputType}`,
                },
                endLabel: {
                  mainText: conf?.output?.nodeInput,
                  suppText: `type = ${conf?.output?.inputType}`,
                },
              },
              type: "start-end",
            },
          ],
          nodes: conf?.nodes,
        })),
        ...prevValues,
      ]);
    }
  }, []);

  const agentTemp = [
    {
      name: "Analytics Agent",
      des: "Transforms raw data into meaningful business insights.",
      genOutput: "Data insights and metrics.",
    },
    {
      name: "Knowledge Agent",
      des: "Compiles and organizes information for easy access.",
      genOutput: "Curated expertise base.",
    },
    {
      name: "Generative Agent",
      des: "Generates unique content and ideas using AI models.",
      genOutput: "Creates new content models.",
    },
    {
      name: "Research Agent",
      des: "Conducts in-depth studies to gather information and data.",
      genOutput: "Systematic study and data.",
    },
    {
      name: "Conversational Agent",
      des: "Facilitates natural language interactions and dialogue.",
      genOutput: "Engages in real-time chat.",
    },
    {
      name: "QA & Support Agent",
      des: "Provides answers and assists with customer inquiries.",
      genOutput: "Answers queries and aids.",
    },
    // {
    //   name: "Decision Support Agent",
    //   des: "Helps in making informed and data-driven decisions.",
    //   genOutput: "Guides strategic choices.",
    // },
  ];
  useEffect(() => {
    console.log({authUser})
    if (authUser?.organisation_id === "10885d41-8569-44ea-ba7e-56d26f4b641c") {
      setPenTestTenant(true)
    } else {
      applyFilters(initialValues);
    }
  }, [selectedStrategies, selectedGoals, selectedCoreSystems]);
  const resetFilters = () => {
    setSelectedStrategies([]);
    setSelectedGoals([]);
    setSelectedCoreSystems([]);
    setValues(initialValues); 
  };
  const handleFavourites = () => {
    if (favouritesSelected) {
      setValues(initialValues)
    } else {
      const favourites = [
        "Smart Lead Segmentation",
        "Cart Abandonment Conversion",
        "Precision",
        "Pinpoint",
        // "Lead Enrichment Waterfall",
        "Champion Tracking",
        "Identifying Relevant Contacts in High Intent Accounts",
        "Time Triggered Lead, Contact or Account Enrichment"
      ]
      const filteredVal = initialValues.filter(item => (
        favourites.includes(item?.name)
      ))
      // console.log(filteredVal)
      setValues(filteredVal)
    }
    setFavouritesSelected(!favouritesSelected)
  }
  return (
    <div className="bg-[#F7F8FA] py-10">
<div className="flex flex-col gap-4 bg-white mx-4 sm:mx-10 p-6 min-h-[75vh]">
  {/* Search and Filters Section */}
  <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-2">
    <Search
      placeholder="Search"
      onSearch={onSearch}
      enterButton
      className="extendSearch w-full sm:w-auto flex-grow"
      allowClear
      disabled={penTestTenant}
    />
    <Select
      mode="multiple"
      value={selectedGoals}
      placeholder="Goal"
      onChange={setSelectedGoals}
      className="w-full sm:w-auto flex-grow"
      style={{ minWidth: 150 }}
      disabled={penTestTenant}
    >
      <Option value="Acquisition">Acquisition</Option>
      <Option value="Retention">Retention</Option>
      <Option value="Expansion">Expansion</Option>
      <Option value="Compliance">Compliance</Option>
    </Select>
    <Select
      mode="multiple"
      value={selectedStrategies}
      placeholder="Strategy Options"
      onChange={setSelectedStrategies}
      className="w-full sm:w-auto flex-grow"
      style={{ minWidth: 150 }}
      disabled={penTestTenant}
    >
      <Option value="ABM/ ICP">ABM/ ICP</Option>
      <Option value="Content Marketing">Content Marketing</Option>
      <Option value="Influencer Marketing">Influencer Marketing</Option>
      <Option value="Demand Gen">Demand Gen</Option>
      <Option value="Advertising">Advertising</Option>
      <Option value="Performance Marketing">Performance Marketing</Option>
    </Select>
    <Select
      mode="multiple"
      placeholder="Core Systems"
      value={selectedCoreSystems}
      onChange={setSelectedCoreSystems}
      className="w-full sm:w-auto flex-grow"
      style={{ minWidth: 150 }}
      disabled={penTestTenant}
    >
      <Option value="SFDC">SFDC</Option>
      <Option value="HubSpot">HubSpot</Option>
      <Option value="G2">G2</Option>
      <Option value="OpenGraph">OpenGraph</Option>
      <Option value="Bombora">Bombora</Option>
    </Select>
    <Button onClick={!penTestTenant ? resetFilters : null} className="w-auto">Reset</Button>
    <AgentCustomBtn 
      onClick={!penTestTenant ? handleFavourites : null} 
      otherClasses={`${!favouritesSelected && '!bg-light-primary !text-primary'} !py-1 hover:!scale-100`}
    >
      Favourites
    </AgentCustomBtn>
  </div>
  <NavBar />
  <AgentCardWrapper values={values} />
  {/* {selectedGallery === 0 && <AgentFooter />} */}
</div>

    </div>
  );
};

export default AgentMainComponent;
