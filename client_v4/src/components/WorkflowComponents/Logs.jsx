import { useState, useEffect } from "react";
import {
  GetRecords,
  GetWorkflows,
} from "../../services/championTrackingServices";
import { Collapse, Spin, Table, Tag } from "antd";
import { ReactFlowProvider } from "@xyflow/react";
import { Flow } from "../../pages/Gumloop/ChampionTracking";

const Logs = ({
  colorPicked,
  nodes,
  edges,
  onNodesChange,
  onEdgesChange,
  onConnect,
  nodeTypes,
  edgeTypes,
  name
}) => {
  const [workflows, setWorkflows] = useState([]);
  const [workflowID, setWorkflowID] = useState(null);
  const [records, setRecords] = useState([]);
  const [nodesList, setNodesList] = useState(null);
  const [nodeLogs, setNodeLogs] = useState(null)

  const getWorkflows = async () => {
    const workflowRes = await GetWorkflows();
    const exWorkflows = workflowRes?.data;
    console.log(exWorkflows, "workflows--------->");
    setWorkflows(exWorkflows?.filter(workflow => workflow?.name === name));
  };
  const getRecords = async () => {
    const recordRes = await GetRecords({ workflowID });
    const exRecords = recordRes?.data;
    console.log(exRecords, "records--------->");
    setRecords(exRecords);
  };
  useEffect(() => {
    getWorkflows();
  }, []);
  useEffect(() => {
    if (workflowID) {
      getRecords();
    }
  }, [workflowID]);

  // rowSelection object indicates the need for row selection
  const rowSelection = {
    onChange: (selectedRowKeys, selectedRows) => {
      console.log(
        `selectedRowKeys: ${selectedRowKeys}`,
        "selectedRows: ",
        selectedRows
      );
      setRecords(null)
      setNodesList(null)
      setWorkflowID(selectedRowKeys);
    },
  };

  const recordRowSelection = {
    onChange: (selectedRowKeys, selectedRows) => {
      console.log(
        `selectedRowKeys: ${selectedRowKeys}`,
        "selectedRows: ",
        selectedRows
      );
      setNodesList(selectedRows[0]?.node_in_focus);
      setNodeLogs(selectedRows[0]?.node_logs)
    },
  };

  const workflowColumns = [
    {
      title: "Workflow Name",
      dataIndex: "workflowName",
      render: (_, record) => `${name} v${record?.reverseIdx}`,
    },
    {
      title: "Current Status",
      dataIndex: "current_status",
      render: (current_status) => {
        let color = current_status === "completed" ? "green" : "geekblue";
        if (current_status === "initialized") {
          color = "yellow";
        }
        return (
        //   <div className="flex justify-center items-center">
            <Tag color={color} key={current_status}>
              {current_status?.toUpperCase()}
            </Tag>
        //   </div>
        );
      },
    },
    {
      title: "Created At",
      dataIndex: "created_at",
      render: (created_at) => {
        const date = new Date(created_at);
        return date?.toLocaleString();
      },
    },
  ];

  const recordColumns = [
    {
      title: (name === "High Intent" || (name === "Time Triggered" && records?.[0]?.data?.Website))
              ? "Company"
              : "Full Name",
      dataIndex: "recordName",
      render: (_, { data }) => (name === "High Intent" || (name === "Time Triggered" && records?.[0]?.data?.Website))
                                ? `${data?.Name || ""}`
                                : `${data?.FirstName || ""} ${data?.LastName || ""}`
    },
    {
      title: (name === "High Intent" || (name === "Time Triggered" && records?.[0]?.data?.Website))
              ? "Website"
              : "Email",
      dataIndex: "email",
      render: (_, { data }) => (name === "High Intent" || (name === "Time Triggered" && records?.[0]?.data?.Website))
                                ? `${data?.Website}`
                                : `${data?.Email}`,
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
  ];

  return (
    <div className="flex flex-col justify-start items-start w-full h-[90vh] gap-4">
      <div className={`flex justify-center items-start w-full ${nodesList ? 'mt-12' : 'mt-20'} px-12 gap-4`}>
        <div className={`flex flex-col justify-center items-center gap-2 ${nodesList ? 'w-1/3' : 'w-1/2'}`}>
          <p className="h3_Medium">Your Workflows</p>
          <Table
            rowSelection={{
              type: "radio",
              ...rowSelection,
            }}
            columns={workflowColumns}
            dataSource={workflows?.map((workflow, index) => ({
              ...workflow,
              key: workflow?.id,
              reverseIdx: workflows?.length - index
            }))}
            pagination={false}
            bordered
            className="w-full h-full overflow-auto"
            scroll={{
              y: 55 * 5, // To make header fixed
            }}
          />
        </div>
        {workflowID && (
          <>
            <div className={`flex flex-col justify-center items-center gap-2 ${nodesList ? 'w-1/3' : 'w-1/2'}`}>
              <p className="h3_Medium">Records Processed</p>
              <Table
                rowSelection={{
                  type: "radio",
                  ...recordRowSelection,
                }}
                columns={recordColumns}
                dataSource={records?.map((record) => ({
                  ...record,
                  key: record?.id,
                }))}
                pagination={false}
                bordered
                className="w-full h-full overflow-auto"
                scroll={{
                  y: 55 * 5, // To make header fixed
                }}
                // loading={{
                //   spinning: !records || records?.length === 0,  // Show spinner if no records
                //   indicator: <Spin />, // Optional: Custom loading spinner component
                // }}
              />
            </div>
            {nodesList && (
              <div className="flex flex-col justify-center items-center gap-2 w-1/3">
                <p className="h3_Medium">Logs</p>
                <div className="w-full h-[21rem] overflow-auto">
                  <Collapse 
                    items={nodes
                      ?.filter(node => nodesList?.includes(node?.id) && node?.id !== "stop")
                      ?.sort((a, b) => nodesList?.indexOf(a?.id) - nodesList?.indexOf(b?.id))
                      ?.map(node => (
                        {
                          key: node?.id,
                          label: <p style={{color: node?.borderColor}} className="h5_Regular">{node?.label}</p>,
                          children: (
                            <p className="w-full overflow-auto">
                              {typeof nodeLogs[node?.id] === 'object' 
                                ? <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', color: node?.borderColor, fontFamily: "Avenir" }} className="p-2 max-h-36 overflow-auto text-[14px] ml-4">{JSON.stringify(nodeLogs[node?.id], null, 2)}</pre>
                                : <p style={{color: node?.borderColor}} className="p-2 ml-4">{nodeLogs[node?.id]}</p>
                              }
                            </p>
                          ),
                        }
                      ))}
                    defaultActiveKey={['1']} 
                  />
                </div>
              </div>
            )}
          </>
        )}
      </div>
      {nodesList && (
        <div
          style={{ width: "100%", height: "100%" }}
            className="p-2"
        >
          {/* <SideOpt /> */}
          <ReactFlowProvider>
            <Flow
              colorPicked={colorPicked}
              nodes={nodes?.filter(node => nodesList?.includes(node?.id))}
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
        </div>
      )}
    </div>
  );
};

export default Logs;
