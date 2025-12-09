import React, { useState, useEffect, useRef } from 'react';
import { Checkbox, Input, Button, Space, Typography, Spin } from 'antd';
import InfiniteScroll from 'react-infinite-scroll-component';
import debounce from 'lodash/debounce';

const SignalsFilter = (props) => {
  const [filterOptions, setFilterOptions] = useState([]);
  const [selectedValues, setSelectedValues] = useState(new Set());
  const [searchText, setSearchText] = useState('');
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [selectAll, setSelectAll] = useState(false);
  
  // Keep track of total available options for select all functionality
  const totalOptionsRef = useRef(new Set());

  // Extract unique signals from the grid data
  const extractUniqueSignals = () => {
    const uniqueSignals = new Set();
    props.api.forEachNode(node => {
      try {
        const value = node.data[props.colDef.field];
        if (value) {
          // Parse the string array
          const signals = JSON.parse(value);
          signals.forEach(signal => uniqueSignals.add(signal));
        }
      } catch (e) {
        console.error('Error parsing signals:', e);
      }
    });
    return Array.from(uniqueSignals).sort();
  };

  // Load options based on search and pagination
  const loadOptions = async (pageNum, search = searchText) => {
    if (loading || (pageNum !== 1 && !hasMore)) return;

    try {
      setLoading(true);
      
      // Get all unique signals
      const allSignals = extractUniqueSignals();
      
      // Filter based on search text
      const filteredSignals = allSignals.filter(signal => 
        signal.toLowerCase().includes(search.toLowerCase())
      );

      // Paginate results
      const pageSize = 100;
      const start = (pageNum - 1) * pageSize;
      const end = start + pageSize;
      const values = filteredSignals.slice(start, end);
      
      if (pageNum === 1) {
        setFilterOptions(values);
        totalOptionsRef.current = new Set(values);
      } else {
        setFilterOptions(prev => {
          const newOptions = [...prev, ...values];
          values.forEach(value => totalOptionsRef.current.add(value));
          return newOptions;
        });
      }

      setHasMore(end < filteredSignals.length);
      setPage(pageNum);

      if (selectAll && values.length > 0) {
        setSelectedValues(prev => {
          const newSet = new Set(prev);
          values.forEach(value => newSet.add(value));
          return newSet;
        });
      }
    } catch (error) {
      console.error('Error loading filter options:', error);
    } finally {
      setLoading(false);
    }
  };

  // Debounced search function
  const debouncedSearch = useRef(
    debounce(async (search) => {
      setPage(1);
      setFilterOptions([]);
      totalOptionsRef.current.clear();
      setHasMore(true);
      await loadOptions(1, search);
    }, 500)
  ).current;

  // Load initial options
  useEffect(() => {
    loadOptions(1);
    return () => {
      debouncedSearch.cancel();
    };
  }, []);

  // Handle search input change
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchText(value);
    debouncedSearch(value);
  };

  // Handle checkbox changes
  const handleCheckboxChange = (value) => {
    const newSelected = new Set(selectedValues);
    if (newSelected.has(value)) {
      newSelected.delete(value);
    } else {
      newSelected.add(value);
    }
    setSelectedValues(newSelected);
    setSelectAll(newSelected.size === totalOptionsRef.current.size);
  };

  // Handle select all
  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedValues(new Set());
    } else {
      setSelectedValues(new Set(totalOptionsRef.current));
    }
    setSelectAll(!selectAll);
  };

  // Handle infinite scroll
  const fetchMoreData = () => {
    if (!loading && hasMore) {
      const nextPage = page + 1;
      loadOptions(nextPage);
    }
  };

  // AG Grid interface methods
  const isFilterActive = () => selectedValues.size > 0;
  
  const doesFilterPass = (params) => {
    const value = params.data[props.colDef.field];
    try {
      if (!value) return false;
      
      // Parse the string array
      const signals = JSON.parse(value);
      return signals.some(signal => selectedValues.has(signal));
    } catch (e) {
      console.error('Error in doesFilterPass:', e);
      return false;
    }
  };

  const getModel = () => {
    if (!isFilterActive()) {
      return null;
    }
    return {
      filterType: 'signals',
      type: 'set',
      values: Array.from(selectedValues)
    };
  };

  const setModel = (model) => {
    if (!model) {
      setSelectedValues(new Set());
      setSelectAll(false);
    } else {
      const values = model.values || [];
      setSelectedValues(new Set(values));
      setSelectAll(values.length === totalOptionsRef.current.size);
    }
  };

  // Handle apply filter
  const handleApply = () => {
    try {
      const currentModel = props.api.getFilterModel() || {};
      const newModel = {
        ...currentModel,
        [props.colDef.field]: {
          filterType: 'signals',
          type: 'set',
          values: Array.from(selectedValues)
        }
      };
      props.api.setFilterModel(newModel);
      if (props.closePopup) {
        props.closePopup();
      }
    } catch (error) {
      console.error('Error applying filter:', error);
    }
  };

  // Handle reset
  const handleReset = () => {
    try {
      setSelectedValues(new Set());
      setSelectAll(false);
      const currentModel = props.api.getFilterModel() || {};
      delete currentModel[props.colDef.field];
      props.api.setFilterModel(currentModel);
    } catch (error) {
      console.error('Error resetting filter:', error);
    }
  };

  return (
    <div style={{ padding: '16px', width: '300px' }}>
      <Space direction="vertical" style={{ width: '100%' }} size={16}>
        {/* Search input */}
        <Input
          placeholder="Search signals..."
          value={searchText}
          onChange={handleSearchChange}
          size="small"
        />
        
        {/* Select all checkbox */}
        <Space>
          <Checkbox
            checked={selectAll}
            onChange={handleSelectAll}
          >
            Select All
          </Checkbox>
          <Typography.Text type="secondary" style={{ fontSize: '14px' }}>
            ({selectedValues.size} selected)
          </Typography.Text>
        </Space>

        {/* Options list with infinite scroll */}
        <div
          id="scrollableDiv"
          style={{
            height: '200px',
            overflow: 'auto',
            border: '1px solid #d9d9d9',
            borderRadius: '4px',
            padding: '0 8px'
          }}
        >
          {filterOptions.length === 0 && loading ? (
            <div style={{ textAlign: 'center', padding: '8px 0' }}>
              <Spin size="small" />
            </div>
          ) : (
            <InfiniteScroll
              dataLength={filterOptions.length}
              next={fetchMoreData}
              hasMore={hasMore}
              loader={
                <div style={{ textAlign: 'center', padding: '8px 0' }}>
                  <Spin size="small" />
                </div>
              }
              scrollableTarget="scrollableDiv"
              endMessage={
                <div style={{ textAlign: 'center', padding: '8px 0', color: '#999' }}>
                  {filterOptions.length > 0 ? 'No more options' : 'No options found'}
                </div>
              }
            >
              <Space direction="vertical" style={{ width: '100%', padding: '8px 0' }} size={4}>
                {filterOptions.map((option) => (
                  <Checkbox
                    key={option}
                    checked={selectedValues.has(option)}
                    onChange={() => handleCheckboxChange(option)}
                  >
                    {option}
                  </Checkbox>
                ))}
              </Space>
            </InfiniteScroll>
          )}
        </div>

        {/* Action buttons */}
        <Space style={{ justifyContent: 'flex-end', width: '100%' }}>
          <Button size="small" onClick={handleReset}>
            Reset
          </Button>
          <Button size="small" type="primary" onClick={handleApply}>
            Apply
          </Button>
        </Space>
      </Space>
    </div>
  );
};

export default SignalsFilter;
