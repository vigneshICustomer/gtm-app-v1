import React, { useRef, useEffect, useState } from 'react';
import VisualMenu from './VisualMenu';
import VisualGraph from './VisualGraph';
import { Card, Table } from 'antd'
import { copilotChatVisibleMode, visualModeAtom } from '../../../../../store';
import { useRecoilState, useRecoilValue } from 'recoil';
import DisplayTableComponent from '../../../../CopilotComponents/DisplayTableComponent';
import { authUserAtom } from '../../../../../store/atoms/AuthUserAtoms';
import './VisualAnswer.css';

const VisualAnswer = ({ chat, index }) => {
    // Use optional chaining to prevent errors when properties are undefined
    console.log(chat?.tableData || 'No table data yet', 'this is table data')
    console.log("Number of rows in tableData:", chat?.tableData?.length || 0)
    console.log(chat?.topic || 'No topic yet', 'this is the topic')
    const [visualMode, setVisualMode] = useState('table');
    
    useEffect(() => {
        if(chat?.data && chat.data.length > 0){
            setVisualMode('graph')
        }
        else{
            setVisualMode('table')
        }
    },[chat, chat.data, setVisualMode])
    
    const authUser = useRecoilValue(authUserAtom)
    
    // Function to create columns for the table
    const createTableColumns = (tableData) => {
        if (!tableData || !Array.isArray(tableData) || tableData.length === 0) {
            console.log("createTableColumns: tableData is invalid or empty");
            return [];
        }
        
        // Check if user is from b2c organization
        const isB2cOrg = authUser?.organization_domain === "b2c.com";
        
        // Make sure tableData[0] is an object before trying to get its keys
        if (typeof tableData[0] !== 'object' || tableData[0] === null) {
            console.log("createTableColumns: tableData[0] is not an object");
            return [];
        }
        
        console.log("createTableColumns: tableData[0] keys:", Object.keys(tableData[0]));
        
        const columns = Object.keys(tableData[0]).map(key => {
            // Only rename empty column to "Brand" for b2c organization
            const columnTitle = key === "" ? (isB2cOrg ? "Brand" : key) : key;
            const columnKey = key === "" ? (isB2cOrg ? "_brand" : key) : key;
            
            return {
                title: columnTitle,
                dataIndex: columnKey,
                key: columnKey,
                render: (text, record) => {
                    // For the empty key column, get value from the record
                    if (key === "") {
                        return record[""];
                    }
                    // Format numbers with commas and handle percentages
                    if (key.includes('%') || key.includes('Chg')) {
                        return typeof text === 'number' ? `${text.toFixed(1)}%` : text;
                    } else if (key.includes('$') && typeof text === 'number') {
                        return text.toLocaleString('en-US');
                    }
                    return text;
                }
            };
        });
        
        console.log("createTableColumns: created columns:", columns);
        return columns;
    };
    
    const renderSnackShopperInsights = () => {
        if (visualMode === 'graph') {
            return <div id={`graph-${index}`} className="mb-8"><VisualGraph chat={chat} index={index} /></div>;
        } else {
            return chat.tableData && (
                <Table 
                    dataSource={chat.tableData} 
                    columns={createTableColumns(chat.tableData)} 
                    pagination={false}
                    bordered
                    size="middle"
                    className="snack-sales-table"
                    rowClassName={(record, index) => {
                        if (index === 0) return 'font-bold bg-gray-100';
                        return '';
                    }}
                />
            );
        }
    };
    
    const renderShopperMetricsAnalysis = () => {
        return chat.tableData && (
            <Table 
                dataSource={chat.tableData} 
                columns={createTableColumns(chat.tableData)} 
                pagination={false}
                bordered
                size="middle"
                className="snack-sales-table"
                rowClassName={(record, index) => {
                    if (index === 0) 
                        return 'font-bold bg-gray-100';
                    return '';
                }}
            />
        );
    };
    
    const renderTopPerformingBrandsAnalysis = () => {
        if (visualMode === 'graph') {
            return <div id={`graph-${index}`} className="mb-8"><VisualGraph chat={chat} index={index} /></div>;
        } else {
            return chat.tableData && (
                <Table 
                    dataSource={chat.tableData} 
                    columns={createTableColumns(chat.tableData)} 
                    pagination={false}
                    bordered
                    size="middle"
                    className="snack-sales-table"
                    rowClassName={(record, index) => {
                        if (!record) return '';
                        if (index === 0) return 'font-bold bg-gray-100';
                        const shrChg = record["Shr Chg"];
                        if (typeof shrChg === 'string') {
                            if (shrChg.includes('(')) return 'negative-change';
                            if (parseFloat(shrChg) > 0) return 'positive-change';
                        }
                        return '';
                    }}
                />
            );
        }
    };
    
    const renderSnackSalesShareAnalysis = () => {
        return (
            <>
                <div id={`graph-${index}`} className="mb-8"><VisualGraph chat={chat} index={index} /></div>
                <div>
                    {chat.tableData && (
                        <Table 
                            dataSource={chat.tableData} 
                            columns={createTableColumns(chat.tableData)} 
                            pagination={false}
                            bordered
                            size="middle"
                            className="snack-sales-table"
                            rowClassName={(record) => {
                                if (!record) return '';
                                const changeValue = record["% point Change"];
                                if (typeof changeValue !== 'number') return '';
                                return changeValue > 0 ? 'positive-change' : changeValue < 0 ? 'negative-change' : '';
                            }}
                        />
                    )}
                </div>
            </>
        );
    };
    
    const renderSnackSalesTrendsAnalysis = () => {
        if (visualMode === 'graph') {
            return <div id={`graph-${index}`} className="mb-8"><VisualGraph chat={chat} index={index} /></div>;
        } else {
            return (
                <Table 
                    dataSource={[
                        {
                            category: "Total",
                            "Sales $": 276309409,
                            "% Chg": 11.2,
                            "Reg $": 173168853,
                            "% Chg_reg": 5.6,
                            "Promo $": 97352612,
                            "% chg_promo": 21.3,
                        },
                        {
                            category: "DC SALTY SNACKS",
                            "Sales $": 66056949,
                            "% Chg": 15.6,
                            "Reg $": 47446358,
                            "% Chg_reg": 13.1,
                            "Promo $": 15421766,
                            "% chg_promo": 12.4,
                        },
                        {
                            category: "LUNCHBOX",
                            "Sales $": 61246173,
                            "% Chg": 15.9,
                            "Reg $": 39869249,
                            "% Chg_reg": 10.4,
                            "Promo $": 20112699,
                            "% chg_promo": 27.1,
                        },
                        {
                            category: "FRITO LAY",
                            "Sales $": 55148735,
                            "% Chg": 13.2,
                            "Reg $": 32267568,
                            "% Chg_reg": 14.5,
                            "Promo $": 22650592,
                            "% chg_promo": 10.9,
                        },
                        {
                            category: "CRACKERS",
                            "Sales $": 41318436,
                            "% Chg": 4.8,
                            "Reg $": 21982909,
                            "% Chg_reg": 7.7,
                            "Promo $": 18713599,
                            "% chg_promo": 25.7,
                        },
                        {
                            category: "COOKIES",
                            "Sales $": 38047474,
                            "% Chg": 4.4,
                            "Reg $": 21412092,
                            "% Chg_reg": -14.9,
                            "Promo $": 16294987,
                            "% chg_promo": 57.9,
                        },
                        {
                            category: "DSD SALTY SNACKS",
                            "Sales $": 14493641,
                            "% Chg": 4.4,
                            "Reg $": 10189676,
                            "% Chg_reg": 15.6,
                            "Promo $": 4158969,
                            "% chg_promo": -15.6,
                        }
                    ]} 
                    columns={[
                        {
                            title: "category",
                            dataIndex: "category",
                            key: "category"
                        },
                        {
                            title: "Sales $",
                            dataIndex: "Sales $",
                            key: "Sales $",
                            render: (text) => text.toLocaleString('en-US')
                        },
                        {
                            title: "% Chg",
                            dataIndex: "% Chg",
                            key: "% Chg",
                            render: (text) => `${text.toFixed(1)}%`
                        },
                        {
                            title: "Reg $",
                            dataIndex: "Reg $",
                            key: "Reg $",
                            render: (text) => text.toLocaleString('en-US')
                        },
                        {
                            title: "% Chg_reg",
                            dataIndex: "% Chg_reg",
                            key: "% Chg_reg",
                            render: (text) => `${text.toFixed(1)}%`
                        },
                        {
                            title: "Promo $",
                            dataIndex: "Promo $",
                            key: "Promo $",
                            render: (text) => text.toLocaleString('en-US')
                        },
                        {
                            title: "% chg_promo",
                            dataIndex: "% chg_promo",
                            key: "% chg_promo",
                            render: (text) => `${text.toFixed(1)}%`
                        }
                    ]}
                    pagination={false}
                    bordered
                    size="middle"
                    className="snack-sales-table"
                    rowKey={(record, index) => `sales-trend-${index}`}
                    rowClassName={(record, index) => {
                        if (index === 0) return 'font-bold bg-gray-100';
                        return '';
                    }}
                />
            );
        }
    };
    
    const renderDefaultGraph = () => {
        return <div id={`graph-${index}`}><VisualGraph chat={chat} index={index} /></div>;
    };
    
    const renderDefaultTable = () => {
        return (
            <Table 
                dataSource={(() => {
                    console.log("Default table data being rendered:", chat.tableData);
                    console.log("Default table data length:", chat.tableData.length);
                    // Force all rows to be displayed
                    return chat.tableData;
                })()} 
                columns={createTableColumns(chat.tableData)} 
                pagination={false}
                bordered
                size="middle"
                className="snack-sales-table"
                rowKey={(record, index) => `default-${index}`} // Add explicit row key
                rowClassName={(record, index) => {
                    console.log(`Rendering default row ${index}:`, record);
                    if (!record) return '';
                    return index === 0 ? 'font-bold bg-gray-100' : '';
                }}
            />
        );
    };
    
    const renderSqlQuery = () => {
        return <Card className='mt-8' title='SQL Query'>{chat?.postgres_query}</Card>;
    };
    
    const renderQueryTable = () => {
        return <DisplayTableComponent query_id={chat.query_id} postgres_query={chat.postgres_query} minimized={true} />;
    };
    
    const renderContent = () => {
        if (chat?.topic === "Snack Shopper Insights") {
            return renderSnackShopperInsights();
        } else if (chat?.topic === "Shopper Metrics Analysis") {
            return renderShopperMetricsAnalysis();
        } else if (chat?.topic === "Top Performing Brands Analysis") {
            return renderTopPerformingBrandsAnalysis();
        } else if (chat?.topic === "Snack Sales Share Analysis") {
            return renderSnackSalesShareAnalysis();
        } else if (chat?.topic === "Snack Sales Trends Analysis") {
            return renderSnackSalesTrendsAnalysis();
        } else if ((chat?.data || chat?.chart) && visualMode === 'graph') {
            return renderDefaultGraph();
        } else if (chat?.tableData && visualMode === 'table') {
            return renderDefaultTable();
        } else if (chat?.postgres_query && visualMode === 'table' && chat?.query_id) {
            return renderQueryTable();
        } else if (visualMode === 'sql') {
            return renderSqlQuery();
        } else {
            return null;
        }
    };
    
    return (
        <>
            {
                chat?.visuals && !chat.is_sql_error && !chat.onlySummary &&
                <div className="w-full flex justify-center pb-4 items-center">
                    <Card className="w-[85%] relative">
                        <>
                            {chat?.chartTitle ? <div><h2>{chat?.chartTitle}</h2></div> : <div><h2> </h2></div>}
                        </>
                        {
                            (authUser.role === "Admin" || authUser.role === "Editor") &&
                            <VisualMenu chat={chat} index={index} setVisualMode={setVisualMode} visualMode={visualMode} />
                        }

                        <div className='mt-8'>
                            {renderContent()}
                        </div>
                    </Card>
                </div>
            }
        </>
    );
};

export default VisualAnswer;
