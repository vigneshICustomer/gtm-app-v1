import { useEffect, useRef, useState } from "react";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import {
  progActiveIndexAtom,
  progBtnLoadingAtom,
  progCollapsibleAtom,
  progFocusNodeIdAtom,
  progGumloopChatArrayAtom,
  progModalOpenAtom,
  progNodeInProgressAtom,
  progVisibleAtom
} from "../../store/index.js";
import Timer from "../ProgGumloopComponents/ProgTimer.jsx";
import "./WorkflowRightSider.css";

import calcImg from "../../assets/images/calcImg.png";
import companyImg from "../../assets/images/companyImg.png";
import inputImg from "../../assets/images/inputImg.png";
import parseImg from "../../assets/images/parseImg.png";
import robotImg from "../../assets/images/robotImg.png";
import { Collapse, Spin, Table, Tag } from "antd";

const siderProcess = [
  {
    id: "node-1",
    label: "Input",
    icon: inputImg,
    duration: 0.23,
  },
  {
    id: "node-4",
    label: "Contact Discovery",
    icon: parseImg,
    duration: 3.45,
  },
  {
    id: "node-16",
    label: "Job Title Standardization",
    icon: companyImg,
    duration: 2.93,
  },
  {
    id: "node-18",
    label: "Contact Name Standardization",
    icon: calcImg,
    duration: 2.33,
  },
  {
    id: "node-17",
    label: "Leads",
    icon: calcImg,
    duration: 4.2,
  },
  {
    id: "node-3",
    label: "Output",
    icon: robotImg,
    duration: 0.22,
  },
];

const WorkflowRightSider = ({ siderWidth, nodes, records, setRecords, nodesList, setNodesList, nodeLogs, setNodeLogs, selectedRowID, setSelectedRowID, name }) => {
  const isCollapsed = useRecoilValue(progCollapsibleAtom);
  const setBtnLoading = useSetRecoilState(progBtnLoadingAtom);
  const [activeIndex, setActiveIndex] = useRecoilState(progActiveIndexAtom);
  const [visibleProcesses, setVisibleProcesses] =
    useRecoilState(progVisibleAtom);
  const setNodeInProgress = useSetRecoilState(progNodeInProgressAtom);

  const setModalOpen = useSetRecoilState(progModalOpenAtom);
  const setFocusNodeId = useSetRecoilState(progFocusNodeIdAtom);

  const handleTimerComplete = () => {
    // setActiveIndex((prevIndex) => prevIndex + 1);
    setActiveIndex((prevIndex) => {
      const newIndex = prevIndex + 1;
      setTimeout(() => {
        setVisibleProcesses([...visibleProcesses, newIndex]);
      }, 0);
      return newIndex;
    });
  };

  useEffect(() => {
    if (activeIndex === siderProcess?.length) {
      setBtnLoading(false);
      setModalOpen(true);
    }
  }, [activeIndex]);

  const ref = useRef(null);

  useEffect(() => {
    let timeout;
    if (ref) {
      timeout = setTimeout(() => {
        ref?.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }

    // const newElement = document.querySelector(`.process-${activeIndex}`);
    // if (newElement) {
    //   setTimeout(() => {
    //     newElement.classList.add('visible');
    //   }, 100); // Timeout is needed to allow the element to be rendered before adding the class
    // }

    console.log(activeIndex, "activeIndex----------->");
    const id = siderProcess[visibleProcesses[visibleProcesses?.length - 1]]?.id;
    // setFocusNodeId(id === "node-3" ? "whole" : id);
    setNodeInProgress(id);

    return () => clearTimeout(timeout);
  }, [activeIndex, visibleProcesses]);

  useEffect(() => {
    if (selectedRowID) {
      const selectedRecord = records?.find(record => record?.id === selectedRowID);
      if (selectedRecord) {
        setNodesList(selectedRecord?.node_in_focus);
        setNodeLogs(selectedRecord?.node_logs);
      }
    }
  }, [selectedRowID, records]);

  const recordRowSelection = {
    onChange: (selectedRowKeys, selectedRows) => {
      console.log(
        `selectedRowKeys: ${selectedRowKeys}`,
        "selectedRows: ",
        selectedRows
      );
      setSelectedRowID(selectedRows[0]?.id)
    },
  };

  return (
    <div
      className={`workflow-right-sider bg-white ${
        isCollapsed ? "collapsed" : ""
      }`}
      style={{width: siderWidth}}
    >
      <div className="sider-content flex gap-4">
        <Table
          columns={[
            {
              dataIndex: "runNumber",
              title: "Run",
              width: "15%",
              render: (_, { processing_attempts }) => `${processing_attempts === 0 ? "Not Yet Processed" : processing_attempts}`,
            },
            {
              dataIndex: "email",
              title: (name === "High Intent"
                      || (name === "Time Triggered" && (name === "Time Triggered" && records?.[0]?.data?.Website)))
                      ? "Website"
                      : "Email",
              render: (_, { data }) => (name === "High Intent" || (name === "Time Triggered" && (name === "Time Triggered" && records?.[0]?.data?.Website)))
                                        ? `${data?.Website}`
                                        : `${data?.Email}`
            },
            {
              title: "Status",
              dataIndex: "status",
              render: (status) => {
                let color = status === "completed" ? "green" : "geekblue";
                if (status === "failed") {
                  color = "volcano";
                }
                if (status === "processing") {
                  color = "yellow";
                }
                return (
                //   <div className="flex justify-center items-center">
                    <Tag color={color} key={status}>
                      {status?.toUpperCase()}
                    </Tag>
                //   </div>
                );
              },
            },
          ]}
          rowSelection={{
            type: "radio",
            ...recordRowSelection,
          }}
          dataSource={records?.map((record) => ({
            ...record,
            key: record?.id
          }))}
          pagination={false}
          bordered
          className={`${nodesList ? 'w-1/2' : 'w-full'} h-full overflow-auto`}
          scroll={{
            y: 110 * 5, // To make header fixed
          }}
        />
        {nodesList && selectedRowID && (
          <Collapse
            className="w-1/2 max-h-[38rem] overflow-auto"
            items={nodes
              ?.filter(node => nodesList?.includes(node?.id) && node?.id !== "stop")
              ?.sort((a, b) => nodesList?.indexOf(a?.id) - nodesList?.indexOf(b?.id))
              ?.map(node => (
                {
                  key: node?.id,
                  label: <p style={{ color: node?.borderColor }} className="h5_Regular">{node?.label}</p>,
                  children: (
                    <p className="w-full overflow-auto">
                      {nodeLogs && nodeLogs[node?.id] != null // Check if nodeLogs[node?.id] exists and is not null
                        ? (typeof nodeLogs[node?.id] === 'object' 
                            ? <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', color: node?.borderColor, fontFamily: "Avenir" }} className="p-2 max-h-36 overflow-auto text-[14px] ml-4">{JSON.stringify(nodeLogs[node?.id], null, 2)}</pre>
                            : <p style={{ color: node?.borderColor }} className="p-2 ml-4">{nodeLogs[node?.id]}</p>
                          )
                        : <p style={{ color: node?.borderColor }} className="p-2 ml-4">Processing.. <Spin /></p> // Fallback content
                      }
                    </p>
                  ),
                }
              ))}
            defaultActiveKey={['oGraphMasterTableSearch']}
          />
        )}
        {/* {siderProcess.map(
          (process, index) =>
            index <= activeIndex && (
              <div
                key={process?.id}
                ref={ref}
                className={`flex flex-col gap-3 process ${
                  visibleProcesses.includes(index) ? "visible border-b pb-4" : ""
                }`}
              >
                <div className="flex items-center gap-2">
                  <img src={process?.icon} alt={process?.id} width={18} />
                  <p className="font-bold text-[12px]">{process?.label}</p>
                </div>
                <Timer
                  duration={process?.duration}
                  onComplete={handleTimerComplete}
                />
              </div>
            )
        )} */}
      </div>
    </div>
  );
};

export default WorkflowRightSider;
