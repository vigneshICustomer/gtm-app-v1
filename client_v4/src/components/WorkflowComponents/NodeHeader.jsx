import React from "react";
import {
  ZapIcon, // Trigger
  PackageOpenIcon, // Initialization
  FilterIcon, // Selection
  SendIcon, // Dispatch
  ClockIcon, // Listener
  BarChart2Icon, // Evaluation
  GraduationCapIcon, // Learning
  GitBranchIcon, // Branch
  CheckCircleIcon, // Finalization
  CpuIcon, // Data Processing
  LinkIcon, // Data Connector
  EditIcon, // Data Manipulation
  RepeatIcon, // Flow Control
  SplitIcon, // Decision Making
  DatabaseIcon, // oGraph Operations
} from "lucide-react";
import collapseImg from "../../assets/images/collapseImg.png";
import expandImg from "../../assets/images/expandImg.png";
import { useRecoilValue } from "recoil";
import { championFocusNodeIdAtom } from "../../store/atoms/ChampionTrackingAtoms";
import { Spin } from "antd";

const getNodeProperties = (type) => {
  switch (type) {
    case "Trigger":
      return {
        forefront: "#16A34A", // Green
        background: "#dcfce7",
        Icon: ZapIcon,
      };
    case "Initialization":
      return {
        forefront: "#0EA5E9", // Sky Blue
        background: "#e0f2fe",
        Icon: PackageOpenIcon,
      };
    case "oGraphOperations":
      return {
        forefront: "#6D28D9", // Purple
        background: "#f3e8ff",
        Icon: DatabaseIcon,
      };
    case "DataManipulation":
      return {
        forefront: "#78350F", // Earthly Brown Orange
        background: "#FEF9C3",
        Icon: EditIcon,
      };
    case "DataConnector":
      return {
        forefront: "#2563EB", // Blue
        background: "#eff6ff",
        Icon: LinkIcon,
      };
    case "DataProcessing":
      return {
        forefront: "#D97706", // Amber
        background: "#FFFBEB",
        Icon: CpuIcon,
      };
    case "DecisionMaking":
      return {
        forefront: "#10B981", // Emerald
        background: "#ecfdf5",
        Icon: SplitIcon,
      };
    case "FlowControl":
      return {
        forefront: "#E11D48", // Rose
        background: "#fff1f2",
        Icon: RepeatIcon,
      };
    case "Branch":
      return {
        forefront: "#C2410C",   // Toasted orange (Tailwind orange-700)
        background: "#FFFAF0",  // Soft ivory background
        Icon: GitBranchIcon,
      };
    case "Listener":
      return {
        forefront: "#64748B", // Gray
        background: "#f3f4f6",
        Icon: ClockIcon,
      };
    case "Dispatch":
      return {
        forefront: "#0F766E", // Teal
        background: "#ecfdf5",
        Icon: SendIcon,
      };
    case "Selection":
      return {
        forefront: "#B91C1C", // Red
        background: "#fef2f2",
        Icon: FilterIcon,
      };
    case "Evaluation":
      return {
        forefront: "#7C3A00", // Rust Brown
        background: "#FFF4E6",
        Icon: BarChart2Icon,
      };
    case "Learning":
      return {
        forefront: "#0A1128", // Rich Navy
        background: "#08FDD8",
        Icon: GraduationCapIcon,
      };
    case "Finalization":
      return {
        forefront: "#1E293B", // Slate
        background: "#f1f5f9",
        Icon: CheckCircleIcon,
      };
    default:
      return {
        forefront: "#6D28D9",
        background: "#f3e8ff",
        Icon: DatabaseIcon,
      };
  }
};

const NodeHeader = ({
  type,
  children,
  label,
  collapsed,
  isHovered,
  setCollapsed,
  width = "25rem",
  dataID,
}) => {
  const { Icon: NodeIcon, forefront, background } = getNodeProperties(type);

  const focusNodeID = useRecoilValue(championFocusNodeIdAtom);

  return (
    <div
      className={`w-[${width}] flex flex-col border border-dashed nodes-in-canvas`}
      style={{
        boxShadow: `0 10px 15px -3px ${forefront}`,
        transform: isHovered ? "scale(1.05)" : "scale(1)",
        border: isHovered
          ? `8px solid ${background}`
          : `1px dashed ${forefront}`,
        padding: isHovered ? "0.25rem" : "0",
        backgroundColor: isHovered ? "white" : "transparent",
        borderRadius:
          type === "Finalization" ? "2rem" : collapsed ? "0.375rem" : "0",
        transition: "all 300ms ease-in-out",
      }}
    >
      <div
        className={`flex flex-col justify-center items-start min-h-[4rem] ${
          type === "Finalization"
            ? "rounded-full"
            : collapsed
            ? "rounded-md"
            : "rounded-none"
        }`}
        style={{ backgroundColor: background }}
      >
        <div className="flex justify-between items-center w-full">
          <div className="flex justify-center items-center gap-2.5 px-2 py-1">
            <NodeIcon
              className={`w-8 h-8 p-1 text-white rounded-md`}
              style={{ backgroundColor: forefront }}
            />
            <div className="flex flex-col justify-center gap-0">
              <p
                className="h4_Medium !font-bold tracking-wider"
                style={{ color: forefront }}
              >
                {label?.includes(":") ? (
                  <>
                    <span>{label?.split(":")?.[0]}:</span>
                    <br />
                    <span className="!text-base !font-normal !tracking-wide">{label?.split(":")?.[1]?.trim()}</span>
                  </>
                ) : (
                  label
                )}{" "}
                {focusNodeID === dataID && (
                  <>
                    <Spin className="ml-2" />
                    <style>{`
                      .ant-spin-dot-item {
                        background-color: ${forefront} !important;
                      }
                    `}</style>
                  </>
                )}
              </p>
              {/* <p className="body_Regular" style={{ color: forefront }}>
                v0.01
              </p> */}
            </div>
          </div>
          {collapsed !== undefined && (
            <img
              src={collapsed ? expandImg : collapseImg}
              alt="collapseOrExpandImg"
              width={24}
              className="mr-4 cursor-pointer hover:scale-110 duration-300 ease-in-out"
              onClick={() => setCollapsed(!collapsed)}
            />
          )}
        </div>
      </div>
      {children}
    </div>
  );
};

export default NodeHeader;
