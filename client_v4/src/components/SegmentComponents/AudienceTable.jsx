import React, { useState, useEffect } from 'react';
import { Table, InputNumber, Space, Button } from 'antd';
import { useRecoilState } from 'recoil';
import { filteredAudienceDataAtom } from '../../store/atoms/AudienceAtoms';

const AudienceTable = ({ data }) => {
  const [columns, setColumns] = useState([]);
  const [filteredInfo, setFilteredInfo] = useState({});
  const [sortedInfo, setSortedInfo] = useState({});
  const [, setFilteredAudienceData] = useRecoilState(filteredAudienceDataAtom);

  const isNumeric = (value) => {
    return !isNaN(parseFloat(value)) && isFinite(value);
  };

  const handleChange = (pagination, filters, sorter, { currentDataSource }) => {
    setFilteredInfo(filters);
    setSortedInfo(sorter);
    setFilteredAudienceData(currentDataSource);
  };

  const clearFilters = () => {
    setFilteredInfo({});
    setFilteredAudienceData(data);
  };

  useEffect(() => {
    if (data && data.length > 0) {
      const dynamicColumns = Object.keys(data[0]).map(key => {
        // Check if column contains numeric data
        const hasNumericValues = data.some(item => isNumeric(item[key]));

        if (hasNumericValues) {
          return {
            title: key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' '),
            dataIndex: key,
            key: key,
            width: 200,
            filteredValue: filteredInfo[key] || null,
            filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => {
              const minValue = selectedKeys?.[0]?.[0];
              const maxValue = selectedKeys?.[0]?.[1];
              
              return (
                <div style={{ padding: 8 }}>
                  <Space direction="vertical">
                    <InputNumber
                      placeholder="Min"
                      value={minValue}
                      onChange={val => {
                        setSelectedKeys([[val, maxValue]]);
                      }}
                      style={{ width: 120, marginRight: 8 }}
                    />
                    <InputNumber
                      placeholder="Max"
                      value={maxValue}
                      onChange={val => {
                        setSelectedKeys([[minValue, val]]);
                      }}
                      style={{ width: 120, marginRight: 8 }}
                    />
                    <Space>
                      <Button
                        type="primary"
                        onClick={() => {
                          confirm();
                        }}
                        size="small"
                      >
                        Filter
                      </Button>
                      <Button
                        onClick={() => {
                          clearFilters();
                          confirm();
                        }}
                        size="small"
                      >
                        Reset
                      </Button>
                    </Space>
                  </Space>
                </div>
              );
            },
            onFilter: (value, record) => {
              if (!record[key]) return false;
              
              const recordValue = parseFloat(record[key]);
              if (isNaN(recordValue)) return false;
              
              const [min, max] = value;
              const hasMin = min !== null && min !== undefined;
              const hasMax = max !== null && max !== undefined;
              
              if (hasMin && hasMax) {
                return recordValue >= min && recordValue <= max;
              } else if (hasMin) {
                return recordValue >= min;
              } else if (hasMax) {
                return recordValue <= max;
              }
              return true;
            },
            sorter: (a, b) => {
              const aVal = parseFloat(a[key]);
              const bVal = parseFloat(b[key]);
              if (isNaN(aVal) || isNaN(bVal)) return 0;
              return aVal - bVal;
            },
            sortOrder: sortedInfo.columnKey === key && sortedInfo.order,
          };
        } else {
          // For non-numeric columns, keep the regular filter
          const uniqueValues = Array.from(new Set(data.map(item => item[key])))
            .filter(value => value !== null && value !== undefined)
            .map(value => ({
              text: value.toString(),
              value: value
            }));

          return {
            title: key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' '),
            dataIndex: key,
            key: key,
            width: 200,
            filters: uniqueValues,
            filteredValue: filteredInfo[key] || null,
            filterMode: 'menu',
            filterSearch: true,
            onFilter: (value, record) => {
              if (record[key] === null || record[key] === undefined) return false;
              return record[key].toString() === value.toString();
            },
            sorter: (a, b) => {
              if (typeof a[key] === 'string') {
                return a[key].localeCompare(b[key]);
              }
              return a[key] - b[key];
            },
            sortOrder: sortedInfo.columnKey === key && sortedInfo.order,
          };
        }
      });
      setColumns(dynamicColumns);
    }
  }, [data, filteredInfo, sortedInfo]);

  return (
    <div className="w-full">
      <div style={{ marginBottom: 16 }}>
        <Button onClick={clearFilters}>Clear filters</Button>
      </div>
      <Table
        columns={columns}
        dataSource={data?.map((item, index) => ({ ...item, key: index }))}
        scroll={{ x: 'max-content', y: 600 }}
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
        }}
        onChange={handleChange}
        bordered
        size="middle"
      />
    </div>
  );
};

export default AudienceTable;
