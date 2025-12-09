import React, { useState, useRef, useEffect } from "react";

import { EditOutlined, CloseOutlined, CheckOutlined, DownloadOutlined, DeleteOutlined } from "@ant-design/icons";

import { Card, Table, Input, Switch, message } from "antd";
import html2canvas from "html2canvas";
import {jwtDecode} from "jwt-decode";
import { deleteReport, getReport, updateChartName } from "../../services/InsightsServices.js";
// import { formatDate } from "../../utils/formatDate";
import { formatDate } from "../../helpers/formatDate.js";
import shareImg from "../../assets/images/shareImg.png";
import downloadImg from "../../assets/images/downloadImg.png";
import funnelImg from "../../assets/images/funnel.png";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, FunnelChart, Funnel, ScatterChart, Scatter,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, LabelList
} from 'recharts';
import DynamicChart from "./DynamicChart.jsx";

import "./CoPilotStyles.css";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { activeSessionAtom, assistantFocusAtom, reportListAtom } from "../../store/index.js";
import { FaDownload } from "react-icons/fa";
import { loginToken } from "../../store/atoms/AuthUserAtoms.js";

const { Search } = Input;

const Reports = () => {
  const [rowsSelected, setRowsSelected] = useState([]);
  const [filterVisible, setFilterVisible] = useState(false);
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [chart, setChart] = useState(null);
  const [selectedRowKey, setSelectedRowKey] = useState(null);
  const session_id = useRecoilValue(activeSessionAtom);
  const [editingChatId, setEditingChatId] = useState('-1');
  const [newChatName, setNewChatName] = useState("");
  const [hoveredRowId, setHoveredRowId] = useState(null); 
  const divRef = useRef(null);
  const setAssistantFocus = useSetRecoilState(assistantFocusAtom)
  const reportList = useRecoilValue(reportListAtom)
  const jwtToken = useRecoilValue(loginToken)

  const handleEditChatName = async (query_id) => {
    try {
      const response = await updateChartName({ query_id, chartName: newChatName, session_id });
      if (response.data.status === "success") {
        // Update both `data` and `filteredData`
        setData((prevData) =>
          prevData.map((chat) =>
            chat.key === query_id ? { ...chat, reportName: newChatName } : chat
            )
          );
          setFilteredData((prevFilteredData) =>
            prevFilteredData.map((chat) =>
              chat.key === query_id ? { ...chat, reportName: newChatName } : chat
          )
        );
        message.success("Report name updated successfully!");
        setEditingChatId("-1");
      } else {
        message.error("Failed to update the report name.");
      }
    } catch (error) {
      console.error("Error updating report name:", error);
      message.error("An error occurred while updating the report name.");
    }
  };
  
  const handleDeleteReports = async () => {
    try {
      const response = await deleteReport({ query_id_list: rowsSelected });
      if (response.data.status === "success") {
        
        setRowsSelected([])
        message.success("Reports deleted successfully!");
        fetchData()
      } else {
        message.error("Failed to delete reports");
      }
    } catch (error) {
      console.error("Error deleting report:", error);
      message.error("An error occurred while deleting reports.");
    }
  };
  const handleCancelEdit = () => {
    setEditingChatId("-1");
    setNewChatName("");
  };
  useEffect(() => {
    if (divRef?.current) {
      divRef?.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, []);

  // const onSearch = (value, _e, info) => console.log(info?.source, value);
  const onSearch = (value) => {
    const lowercasedValue = value.toLowerCase();
    const filtered = data.filter((item) =>
      Object.values(item).some(
        (val) => String(val).toLowerCase().includes(lowercasedValue)
      )
    );
    setFilteredData(filtered);
  };
  const rowSelection = {
    onChange: (selectedRowKeys, selectedRows) => {
      console.log(
        `selectedRowKeys: ${selectedRowKeys}`,
        "selectedRows: ",
        selectedRows
      );
      setRowsSelected(selectedRows);
    },
  };

  const fetchData = async () => {
    try {
      const token = jwtToken
      const decodedToken = jwtDecode(token);
      const payload = {
        user_id: decodedToken.id,
        session_id: session_id,
      };
      const response = await getReport(payload);
      if (response.data.status === "success") {
        const rawData = response.data.result;
        const transformedData = rawData.map((item) => ({
          key: item.query_id,
          dateCreated: formatDate(item.created_date),
          reportName: item.name,
          description: item.description,
          lastEdit: formatDate(item.created_date), // Adjust this as needed
          catalogue: false, // Adjust this as needed
          chart_data: item.chart_data,
          chart_color: item.chart_color,
          chart_type: item.chart_type,
          show_grid: item.show_grid,
          show_values: item.show_values,
          x_axis: item.x_axis,
          y_axis: item.y_axis,
        }));
        setData(transformedData);
        setFilteredData(transformedData)
      } else {
        message.error("Error fetching dashboard data");
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      message.error("Error fetching dashboard data");
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  const onChange = (checked) => {
    console.log(`switch to ${checked}`);
  };
  const renderChartMain = (selectedChartType, chartData, showReferenceLine, xAxis, yAxis, chartColor, showValues) => {
    switch (selectedChartType) {
      case 'Bar':
        return (
          <BarChart
            width={1000} // Increased width
            height={500}
            data={chartData}
            margin={{ top: 20, right: 30, left: 40, bottom: 30 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={showReferenceLine} horizontal={showReferenceLine} />
            <XAxis
              dataKey={xAxis}
              tick={{
                angle: -60, // Increased angle for better fitting
                fontSize: 10,
                width: 100, // Increased width for labels
                interval: 0, // Show all labels
                textAnchor: 'end', // Align text to the end
                formatter: (value) => {
                  const stringValue = String(value);
                  return stringValue.length > 10 ? `${stringValue.slice(0, 10)}...` : stringValue;
                },
              }}
              height={100} // Further increased height for more space
            />
            <YAxis tick={{ fontSize: 10 }} />
            <Tooltip />
            <Legend />
            <Bar dataKey={yAxis} fill={chartColor}>
              {showValues && (
                <LabelList
                  dataKey={yAxis}
                  position="top" // Move labels outside the bars
                  formatter={(value) => {
                    const stringValue = String(value);
                    return stringValue.length > 10 ? `${stringValue.slice(0, 10)}...` : stringValue;
                  }}
                  style={{ fontSize: 10 }} // Adjust font size if necessary
                />
              )}
            </Bar>
          </BarChart>
        );
      case 'Column':
        return (
<BarChart width={1000} height={500} data={chartData} layout="vertical" margin={{ top: 20, right: 30, left: 40, bottom: 30 }}>
  <CartesianGrid strokeDasharray="3 3" vertical={showReferenceLine} horizontal={showReferenceLine} />
  <XAxis type="number" tick={{ fontSize: 10 }} />
  <YAxis dataKey={xAxis} type="category" tick={{fontSize: 8 }} width={100} /> {/* Adjust width for longer labels */}
  <Tooltip />
  <Legend />
  <Bar dataKey={yAxis} fill={chartColor}>
    {showValues && (
      <LabelList
        dataKey={yAxis}
        position="right" // Options: 'insideLeft', 'insideRight', 'right'
        formatter={(value) => {
          const stringValue = String(value); // Ensure value is a string
          return stringValue.length > 10 ? `${stringValue.slice(0, 10)}...` : stringValue;
        }}
        style={{ fontSize: 10 }} // Adjust font size if necessary
      />
    )}
  </Bar>
</BarChart>

        );
      case 'Stacked Bar':
        return (
          <BarChart width={600} height={300} data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={showReferenceLine} horizontal={showReferenceLine} />
            <XAxis dataKey={xAxis} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="age" stackId="a" fill="#8884d8">
              {showValues && <LabelList dataKey="age" position="top" />}
            </Bar>
            <Bar dataKey="salary" stackId="a" fill={chartColor}>
              {showValues && <LabelList dataKey="salary" position="top" />}
            </Bar>
          </BarChart>
        );
      case 'Stacked Column':
        return (
          <BarChart width={600} height={300} data={chartData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" vertical={showReferenceLine} horizontal={showReferenceLine} />
            <XAxis type="number" />
            <YAxis dataKey={xAxis} type="category" />
            <Tooltip />
            <Legend />
            <Bar dataKey="age" stackId="a" fill="#8884d8">
              {showValues && <LabelList dataKey="age" position="right" />}
            </Bar>
            <Bar dataKey="salary" stackId="a" fill={chartColor}>
              {showValues && <LabelList dataKey="salary" position="right" />}
            </Bar>
          </BarChart>
        );
      case 'Line':
        return (
          <LineChart width={600} height={300} data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={showReferenceLine} horizontal={showReferenceLine} />
            <XAxis dataKey={xAxis} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey={yAxis} stroke={chartColor} />
          </LineChart>
        );
      case 'Donut':
        return (
          <PieChart width={400} height={400}>
            <Pie
              data={chartData}
              dataKey={yAxis}
              nameKey={xAxis}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              fill={chartColor}
              label={showValues}
            />
          </PieChart>
        );
      case 'Funnel':
        return (
          <FunnelChart width={600} height={400}>
          <Tooltip />
          <Funnel
            dataKey={yAxis}
            data={chartData}
            isAnimationActive
            fill={chartColor}
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={chartColor} />
            ))}
          </Funnel>
        </FunnelChart>
        );
      case 'Scatter Plot':
        return (
          <ScatterChart width={600} height={400}>
            <CartesianGrid vertical={showReferenceLine} horizontal={showReferenceLine} />
            <XAxis dataKey={xAxis} />
            <YAxis dataKey={yAxis} />
            <Tooltip cursor={{ strokeDasharray: '3 3' }} />
            <Legend />
            <Scatter name="Scatter Plot" data={chartData} fill={chartColor} />
          </ScatterChart>
        );
      default:
        return null;
    }
  };
  const downloadChartAsImage = (id) => {
    const chartElement = document.getElementById(id);
    if (chartElement) {
      html2canvas(chartElement).then((canvas) => {
        const link = document.createElement("a");
        link.href = canvas.toDataURL("image/png");
        link.download = "chart.png";
        link.click();
        message.success("Image downloaded successfully");
      });
    }
  };

  return (
    <>
      <div className="w-full flex justify-center items-center">
        <Card className="w-[95%] relative mt-2 overflow-y-scroll h-[85vh]">
          {
                  chart?.chart_type == 'python' ?
                    <div id={chart?.id} className="flex justify-center items-center flex-wrap gap-4 text-base rounded-md">
                      <img className="w-[75%]" src={chart?.chart_data} alt="Generated by Python" />
                    </div> : 
                    chart?.chart_type == 'plotly' ?
                    <div id={chart?.id} className="flex justify-center items-center flex-wrap gap-4 text-base rounded-md">
                      <DynamicChart chartData={chart?.chart_data} type="read" />
                    </div>
                      :
                    <div id={chart?.id} className="flex justify-center items-center flex-wrap gap-4 text-base rounded-md">

                      {renderChartMain(chart?.chart_type, (chart && JSON.parse(chart?.chart_data)), chart?.show_grid, chart?.x_axis, chart?.y_axis, chart?.chart_color, chart?.show_values)}
                    </div>
                }
          <div className="flex justify-between items-center w-full border border-black px-4 py-2 rounded-md">
            <div className="flex justify-start items-center gap-4 w-full">
              <p className="w-[fit-content]">{rowsSelected?.length}/{filteredData.length} Rows Selected</p>
              <Search
                placeholder="Search"
                onSearch={onSearch}
                allowClear
                className="extendSearch"
                style={{
                  width: "80%",
                }}
              />
            </div>
            {
            selectedRowKey &&  
            <div className="text-[18px] mr-3">
              <DownloadOutlined onClick={() => downloadChartAsImage(selectedRowKey)}/>
            </div>
            }
            {
            rowsSelected?.length > 0 &&  
            <div className="text-[red] text-[18px]">
              <DeleteOutlined onClick={() => handleDeleteReports()}/>
            </div>
            }
          </div>
          <Table
            rowSelection={rowSelection}
            columns={[
              {
                title: "Date Created",
                dataIndex: "dateCreated",
                width: "15%",
              },
              {
                title: "Report Name",
                dataIndex: "reportName",
                render: (text, record) => {
                  const isEditing = editingChatId === record.key;
                  return (
                    <span onClick={(e) => e.stopPropagation()} style={{ display: "flex", alignItems: "center" }}>
                      {isEditing ? (
                        <>
                          <Input
                            value={newChatName}
                            onChange={(e) => {e.stopPropagation(); setNewChatName(e.target.value)}}
                            style={{ marginRight: "8px" }}
                          />
                          <CheckOutlined
                            style={{ color: "green", cursor: "pointer", marginRight: "8px" }}
                            onClick={(e) => {e.stopPropagation();handleEditChatName(record.key)}}
                          />
                          <CloseOutlined
                            style={{ color: "red", cursor: "pointer" }}
                            onClick={(e) => {e.stopPropagation(); handleCancelEdit()}}
                          />
                        </>
                      ) : (
                        <>
                          <span
                            className="cursor-pointer font-[300]"
                            style={{ marginRight: "8px" }}
                          >
                            {text}
                          </span>
                          {hoveredRowId === record.key && ( 
                            <EditOutlined
                              style={{ cursor: "pointer" }}
                              onClick={(e) => {
                                e.stopPropagation();
                                setEditingChatId(record.key);
                                setNewChatName(record.chat_name); 
                              }}
                            />
                          )}
                        </>
                      )}
                    </span>
                  );
                }
              },
              {
                title: "Description",
                dataIndex: "description",
                width: "30%",
              },
              {
                title: "Last Edit",
                dataIndex: "lastEdit",
              },
              {
                title: "Sync",
                dataIndex: "catalogue",
                render: (_, { reportName }) => (
                  <div className="copilotSwitchContainer">
                    <Switch
                      defaultChecked={reportName === "Tech Report" ? true : false}
                      onChange={onChange}
                    />
                  </div>
                ),
              },
            ]}
            rowHoverable={false}
            dataSource={filteredData}
            bordered
            pagination={{ 
              pageSizeOptions: ['5', '10', '20', '30', '50'], 
              showSizeChanger: true,
              defaultPageSize: 5
            }}
            className={`overflow-scroll shadow-lg`}
            rowClassName={(record) => 
              record.key === selectedRowKey ? "bg-[#73D297]" : "hover:bg-[#E9EDF1]"
            }
            onRow={(record) => ({
              onMouseEnter: () => setHoveredRowId(record.key), 
              onMouseLeave: () => setHoveredRowId(null), 
              onClick: () => {
                if (selectedRowKey === record.key) {
                  setSelectedRowKey(null);
                  setChart(null);
                } else {
                  setSelectedRowKey(record.key);
                  setChart({
                    id: record.key,
                    chart_data: record.chart_data,
                    chart_type: record.chart_type,
                    chart_color: record.chart_color,
                    show_grid: record.show_grid,
                    show_values: record.show_values,
                    x_axis: record.x_axis,
                    y_axis: record.y_axis,
                  });
                  const matchedReport = reportList.find(
                    (report) => report.query_id === record.key
                  );
                  if (matchedReport) {
                    setAssistantFocus(matchedReport.tableName);
                  } else {
                    setAssistantFocus("master");
                  }
                }
              },
            })}
            
          />
        </Card>
      </div>
      {/* Chart Component Ends */}
    </>
  );
};

export default Reports;
