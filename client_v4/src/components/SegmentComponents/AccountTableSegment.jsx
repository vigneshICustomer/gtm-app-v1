import React, { useEffect, useState, useRef } from "react";
import { Card, Tooltip, Table, Typography } from "antd";
import { useRecoilState, useRecoilValue } from "recoil";
import { matchedQueryDataForSegmentAtom, segmentRecordsFromModelAtom, selectedAudienceAtom, sqlQueryForSegmentAtom } from "../../store";
import { getSagmentFilterResults } from "../../services/audience";
import { getSchemaName } from "../../helpers/utilFunctions";
import "./AccountTable.css";
import { loginToken } from "../../store/atoms/AuthUserAtoms";

// Detect data type for appropriate rendering
const detectDataType = (value) => {
    if (value === null || value === undefined) return 'empty';
    
    if (Array.isArray(value)) return 'array';
    
    if (typeof value === 'object') return 'object';
    
    return 'primitive';
};

// Function to format cell content
const formatCellContent = (value) => {
    if (value === null || value === undefined) return '-';
    
    if (typeof value === 'object') {
        try {
            return JSON.stringify(value, null, 2);
        } catch (e) {
            return String(value);
        }
    }
    
    return String(value);
};

// Renderer for array values
const ArrayRenderer = ({ value }) => {
    const [expanded, setExpanded] = useState(false);
    
    // Parse array if it's a string
    let items = [];
    try {
        if (Array.isArray(value)) {
            items = value;
        } else if (typeof value === 'string' && value.startsWith('[')) {
            items = JSON.parse(value);
        } else {
            return <div>Invalid array format</div>;
        }
    } catch (e) {
        return <div>Error parsing array: {e.message}</div>;
    }
    
    if (!items.length) return <div>-</div>;
    
    // Determine how many items to show initially
    const initialCount = 3;
    const visibleItems = expanded ? items : items.slice(0, initialCount);
    const hasMore = items.length > initialCount;
    
    return (
        <div className="array-container">
            <div className="array-header">
                <span>{items.length} Items</span>
                {hasMore && (
                    <button
                        className="toggle-button"
                        onClick={(e) => {
                            e.stopPropagation();
                            setExpanded(!expanded);
                        }}
                    >
                        {expanded ? 'Show Less ∧' : 'Show More ∨'}
                    </button>
                )}
            </div>
            <div className={`tech-tags-container ${expanded ? 'expanded' : ''}`}>
                {visibleItems.map((item, index) => (
                    <span key={index} className="tech-tag">
                        {typeof item === 'object' ? JSON.stringify(item) : String(item)}
                    </span>
                ))}
            </div>
        </div>
    );
};

// Renderer for object values
const JsonRenderer = ({ value }) => {
    const [expanded, setExpanded] = useState(false);
    
    // Parse object if it's a string
    let obj = {};
    try {
        if (typeof value === 'object' && value !== null) {
            obj = value;
        } else if (typeof value === 'string' && value.startsWith('{')) {
            obj = JSON.parse(value);
        } else {
            return <div>Invalid object format</div>;
        }
    } catch (e) {
        return <div>Error parsing object: {e.message}</div>;
    }
    
    const keys = Object.keys(obj);
    if (!keys.length) return <div>-</div>;
    
    // Determine how many keys to show initially
    const initialCount = 3;
    const visibleKeys = expanded ? keys : keys.slice(0, initialCount);
    const hasMore = keys.length > initialCount;
    
    return (
        <div className="json-container">
            <div className="json-header">
                <span>{keys.length} Properties</span>
                {hasMore && (
                    <button
                        className="toggle-button"
                        onClick={(e) => {
                            e.stopPropagation();
                            setExpanded(!expanded);
                        }}
                    >
                        {expanded ? 'Show Less ∧' : 'Show More ∨'}
                    </button>
                )}
            </div>
            <div className={`tech-tags-container ${expanded ? 'expanded' : ''}`}>
                {visibleKeys.map((key) => (
                    <span key={key} className="tech-tag">
                        {key}: {typeof obj[key] === 'object' ? JSON.stringify(obj[key]) : String(obj[key])}
                    </span>
                ))}
            </div>
        </div>
    );
};

// Default renderer for primitive values
const DefaultRenderer = ({ value }) => {
    return <div className="default-content">{formatCellContent(value)}</div>;
};

// Main cell content component that selects the appropriate renderer
const TableCellContent = ({ content }) => {
    const dataType = detectDataType(content);
    
    // Full content for tooltip
    const formattedContent = formatCellContent(content);
    
    return (
        <Tooltip 
            title={
                <div style={{ 
                    maxHeight: '200px', 
                    overflowY: 'auto', 
                    overflowX: 'hidden',
                    padding: '4px',
                    fontSize: '12px',
                    whiteSpace: 'pre-wrap'
                }}>
                    {formattedContent}
                </div>
            }
            mouseEnterDelay={0.5}
            overlayStyle={{
                maxWidth: '400px'
            }}
            overlayInnerStyle={{
                maxHeight: '200px'
            }}
        >
            <div className="table-cell-content">
                {dataType === 'array' && <ArrayRenderer value={content} />}
                {dataType === 'object' && <JsonRenderer value={content} />}
                {dataType === 'primitive' && <DefaultRenderer value={content} />}
                {dataType === 'empty' && <div>-</div>}
            </div>
        </Tooltip>
    );
};

const AccountTableForSegment = () => {
  const matchedQueryData = useRecoilValue(matchedQueryDataForSegmentAtom);
  const sqlQuery = useRecoilValue(sqlQueryForSegmentAtom);
  const [isLoading, setIsLoading] = useState(false);
  const [allRecords, setAllRecords] = useRecoilState(segmentRecordsFromModelAtom);
  const [columns, setColumns] = useState([]);
  const selectedObject = useRecoilValue(selectedAudienceAtom);
  const jwtToken = useRecoilValue(loginToken)


  useEffect(() => {
    const fetchAllRecords = async () => {
      try {
        setIsLoading(true);
        // Get total count first
        const countResult = await getSagmentFilterResults({
          payload: sqlQuery,
          table_slug: matchedQueryData[0]?.table_slug,
          organisation: selectedObject.key === "5e500a2d-f5b4-40ed-b516-80231ad76557" ? 'dev' : getSchemaName(jwtToken),
          page: 1,
          limit: 1
        });
        
        const totalCount = countResult.data?.pagination?.total || 0;
        
        // Fetch all records in one go
        const result = await getSagmentFilterResults({
          payload: sqlQuery,
          table_slug: matchedQueryData[0]?.table_slug,
          organisation: selectedObject.key === "5e500a2d-f5b4-40ed-b516-80231ad76557" ? 'dev' : getSchemaName(jwtToken),
          page: 1,
          limit: totalCount
        });

        if (result.data?.results) {
          setAllRecords(result.data.results);
          
          // Dynamically generate columns from the first record
          if (result.data.results.length > 0) {
            const firstRecord = result.data.results[0];
            
            // Calculate appropriate column widths based on content
            const dynamicColumns = Object.keys(firstRecord).map(key => {
              // Format the title with proper capitalization
              const title = key.replace(/(^\w)/g, g => g[0].toUpperCase())
                             .replace(/([-_]\w)/g, g => " " + g[1].toUpperCase())
                             .trim();
              
              // Estimate width based on title length and content type
              let estimatedWidth;
              const sampleValue = firstRecord[key];
              
              if (sampleValue === null || sampleValue === undefined) {
                estimatedWidth = Math.max(100, title.length * 10); // Base width on title
              } else if (Array.isArray(sampleValue) || typeof sampleValue === 'object') {
                estimatedWidth = 250; // Wider for complex data
              } else if (typeof sampleValue === 'number') {
                estimatedWidth = 120; // Numbers are usually shorter
              } else if (typeof sampleValue === 'string') {
                // Estimate based on string length, but cap it
                const contentLength = sampleValue.length;
                if (contentLength > 100) {
                  estimatedWidth = 250; // Very long strings
                } else if (contentLength > 50) {
                  estimatedWidth = 200; // Medium strings
                } else if (contentLength > 20) {
                  estimatedWidth = 150; // Short strings
                } else {
                  estimatedWidth = Math.max(100, contentLength * 8); // Very short strings
                }
              } else {
                estimatedWidth = 150; // Default
              }
              
              return {
                title: <Typography.Text strong>{title}</Typography.Text>,
                dataIndex: key,
                key: key,
                width: estimatedWidth,
                ellipsis: true,
                render: (text) => <TableCellContent content={text} />
              };
            });
            
            setColumns(dynamicColumns);
          }
        }
      } catch (error) {
        console.error("Error fetching all records:", error);
      } finally {
        setIsLoading(false);
      }
    };

    if (sqlQuery && matchedQueryData?.length > 0) {
      fetchAllRecords();
    }
  }, [sqlQuery, matchedQueryData]);

  // Reference to the card container for responsive sizing
  const cardRef = useRef(null);
  
  return (
    <Card
      title={
        <div className="flex justify-between items-center w-full">
          <Typography.Title level={4} className="text-primary m-0">Accounts</Typography.Title>
          <Typography.Text className="font-medium">
            Total: <span className="font-bold">{allRecords.length}</span>
          </Typography.Text>
        </div>
      }
      className="w-full h-full shadow-sm"
      bodyStyle={{ padding: '12px', height: 'calc(100% - 58px)' }}
      ref={cardRef}
      bordered={false}
    >
      <Table
        className="accounts-table"
        loading={isLoading}
        columns={columns}
        dataSource={allRecords.map((item, index) => ({
          ...item,
          key: index
        }))}
        pagination={{
          pageSize: 10,
          showTotal: (total) => `Total ${total} items`,
          position: ['bottomRight']
        }}
        scroll={{ x: 'max-content', y: 'calc(100vh - 300px)' }}
        size="middle"
        rowClassName={() => "fixed-height-row"}
        bordered={false}
      />
    </Card>
  );
};

export default AccountTableForSegment;
