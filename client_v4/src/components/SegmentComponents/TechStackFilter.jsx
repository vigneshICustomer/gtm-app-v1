import React, { useState, useEffect, useRef } from 'react';
import { Checkbox, Input, Button, Space, Typography, Spin } from 'antd';
import InfiniteScroll from 'react-infinite-scroll-component';
import debounce from 'lodash/debounce';

const TechStackFilter = (props) => {
  const [filterOptions, setFilterOptions] = useState([]);
  const [selectedValues, setSelectedValues] = useState(new Set());
  const [searchText, setSearchText] = useState('');
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [selectAll, setSelectAll] = useState(false);
  
  // Keep track of total available options for select all functionality
  const totalOptionsRef = useRef(new Set());

  // Debounced search function
  const debouncedSearch = useRef(
    debounce(async (search) => {
      setPage(1);
      setFilterOptions([]);
      totalOptionsRef.current.clear();
      setHasMore(true); // Reset hasMore when searching
      await loadOptions(1, search);
    }, 500)
  ).current;

  const loadOptions = async (pageNum, search = searchText) => {
    // Don't try to load if already loading or if no more data (unless it's page 1)
    if (loading || (pageNum !== 1 && !hasMore)) {
      return;
    }

    try {
      setLoading(true);
      
      const response = await props.getValues({
        page: pageNum,
        pageSize: 100,
        searchText: search
      });

      if (!response?.values) {
        console.error('Invalid response format:', response);
        setLoading(false);
        return;
      }

      const { values, pagination } = response;

      // Update options based on page number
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
      
      // Update hasMore based on pagination info
      const newHasMore = pagination?.hasMore ?? false;
      setHasMore(newHasMore);
      setPage(pageNum);

      // If select all is checked, add new options to selected values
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
      
      // Handle JSON string case
      if (typeof value === 'string' && value.includes('technographic')) {
        const parsed = JSON.parse(value);
        const techArray = parsed.technographic || [];
        return techArray.some(tech => selectedValues.has(tech));
      }
      
      // Handle array case
      if (Array.isArray(value)) {
        return value.some(v => selectedValues.has(v));
      }
      
      // Handle single value case
      return selectedValues.has(value);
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
      filterType: 'tech',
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
      // Get current filter model
      const currentModel = props.api.getFilterModel() || {};
      
      // Update filter model with our values
      const newModel = {
        ...currentModel,
        [props.colDef.field]: {
          filterType: 'tech',
          type: 'set',
          values: Array.from(selectedValues)
        }
      };

      // Apply the new filter model
      props.api.setFilterModel(newModel);

      // Close the filter popup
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

      // Get current filter model
      const currentModel = props.api.getFilterModel() || {};
      
      // Remove our filter
      delete currentModel[props.colDef.field];
      
      // Apply the updated model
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
          placeholder="Search..."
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

export default TechStackFilter;