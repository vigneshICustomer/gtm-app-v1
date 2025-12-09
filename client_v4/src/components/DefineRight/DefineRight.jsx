import React, { useState, useRef, useEffect } from "react";
import _ from 'lodash';
import { Modal, Button, Spin, Descriptions, Typography, Divider, Tag } from 'antd';
import LoaderComponent from "../LoaderComponent";
import { objectConfigs } from "../../config/objectConfigs";
import { useRecoilValue } from "recoil";
import { selectedAudienceAtom } from "../../store";

const { Title } = Typography;

// Renamed from AccountDetailsModal to EntityDetailsModal to be more generic
const EntityDetailsModal = ({ visible, entity, onClose, objectType = 'account' }) => {
  if (!entity) return null;

  const config = objectConfigs[objectType];
  if (!config) return null;

  // Get a display name based on the object type
  const getDisplayName = () => {
    const name = entity[config.nameField];
    if (!name) {
      // Fallback to a generic title based on object type
      const typeLabels = {
        'account': 'Account',
        'contact': 'Contact',
        'lead': 'Lead',
        'opportunity': 'Opportunity',
        'b2c': 'Customer'
      };
      return typeLabels[objectType] || 'Details';
    }
    return name;
  };

  const formatValue = (value) => {
    if (value === null || value === undefined) {
      return '-';
    }
    if (Array.isArray(value)) {
      return value.join(', ');
    }
    if (typeof value === 'boolean') {
      return value ? 'Yes' : 'No';
    }
    return value;
  };

  const renderSection = (title, fields) => {
    const sectionData = Object.entries(fields).reduce((acc, [key, label]) => {
      // Only add the field if it exists in the entity
      if (entity[key] !== undefined) {
        acc[label] = entity[key];
      }
      return acc;
    }, {});

    if (Object.keys(sectionData).length === 0) return null;

    return (
      <div key={title} className="mb-6">
        <Title level={5} className="mb-3">{title}</Title>
        <Descriptions bordered column={1}>
          {Object.entries(sectionData).map(([label, value]) => (
            <Descriptions.Item key={label} label={label}>
              {formatValue(value)}
            </Descriptions.Item>
          ))}
        </Descriptions>
      </div>
    );
  };

  return (
    <Modal
      title={getDisplayName()}
      open={visible}
      onCancel={onClose}
      width={700}
      footer={[
        <Button key="close" type="primary" onClick={onClose}>
          Close
        </Button>
      ]}
    >
      <div className="max-h-[70vh] overflow-y-auto px-4">
        {Object.entries(config.sections).map(([title, fields], index) => {
          const section = renderSection(title, fields);
          return section ? (
            <React.Fragment key={title}>
              {section}
              {index < Object.keys(config.sections).length - 1 && <Divider />}
            </React.Fragment>
          ) : null;
        })}
      </div>
    </Modal>
  );
};

const DefineRight = ({ 
  matchedQueryData, 
  onLoadMore, 
  hasMore, 
  isLoadingMore, 
  loadError, 
  onRetry,
  objectType = 'account',
  parentModel,
  totalCount = 0
}) => {
  const [selected, setSelected] = useState(0);
  const loadingRef = useRef(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const selectedObject = useRecoilValue(selectedAudienceAtom);

  // Determine the correct object type based on the selected object
  const determineObjectType = () => {
    // Special case for b2c model
    if (selectedObject.key === "5e500a2d-f5b4-40ed-b516-80231ad76557") {
      return 'b2c';
    }
    
    // Check if the model name or key contains indicators of specific object types
    const modelName = (selectedObject.name || '').toLowerCase();
    const modelKey = (selectedObject.key || '').toLowerCase();
    
    if (modelName.includes('contact') || modelKey.includes('contact')) {
      return 'contact';
    }
    if (modelName.includes('lead') || modelKey.includes('lead')) {
      return 'lead';
    }
    if (modelName.includes('opportunity') || modelKey.includes('opportunity')) {
      return 'opportunity';
    }
    
    // Default to the provided objectType or 'account'
    return objectType || 'account';
  };
  
  const actualObjectType = determineObjectType();
  const config = objectConfigs[actualObjectType];
  if (!config) return null;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first.isIntersecting && hasMore && !isLoadingMore && !loadError) {
          onLoadMore();
        }
      },
      { threshold: 0.5 }
    );

    const currentRef = loadingRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [hasMore, isLoadingMore, loadError, onLoadMore]);

  const handleItemClick = (item) => {
    setSelectedItem(item);
    setIsModalVisible(true);
  };

  const getDisplayValue = (item, fieldConfig) => {
    const value = typeof fieldConfig === 'string' ? item[fieldConfig] : typeof fieldConfig === 'object' ? item[fieldConfig.field] || fieldConfig.default : fieldConfig.default;
    return value;
  };

  const capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  useEffect(() => {
    console.log({selectedObject});
  }, [selectedObject]);

  return (
    <div className="w-1/4 h-full flex flex-col gap-2">
      <div className="flex items-center gap-4 border-b">
        {["Results", "Overlap", "Breakdown"].map((sel, ind) => (
          <p
            key={ind}
            className={`${
              selected === ind
                ? "text-primary border-primary"
                : "text-black border-none"
            } border-b pb-2 cursor-pointer duration-300 ease-in-out`}
            onClick={() => setSelected(ind)}
          >
            {sel}
          </p>
        ))}
      </div>

      <div className="px-4 py-2 border-b">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-gray-600">Total Size:</span>
            <span className="font-semibold">{totalCount}</span>
          </div>
          <Tag color="blue">{parentModel}</Tag>
        </div>
      </div>

      <div className="h-[calc(60vh-60px)] overflow-scroll flex flex-col gap-4 border-l py-2">
        {matchedQueryData === null ? (
          <LoaderComponent />
        ) : _.isEmpty(matchedQueryData) ? (
          <div className="flex items-center text-center w-full justify-center mt-4">
            No Data Found
          </div>
        ) : (
          <>
            {matchedQueryData.map((item, index) => (
              <React.Fragment key={index + item[config.nameField]}>
                <div 
                  className="flex cursor-pointer hover:bg-gray-50 p-2 rounded transition-colors"
                  onClick={() => handleItemClick(item)}
                >
                  <div className="flex justify-center items-center mx-4">
                    <p className="border bg-gray-100 rounded-full px-1.5">
                      {getDisplayValue(item, selectedObject?.primary_field ?? config.previewFields.primary)?.charAt(0)}
                    </p>
                  </div>
                  <div className="">
                    <p className="font-medium">
                      {getDisplayValue(item, selectedObject?.primary_field ?? config.previewFields.primary)}
                    </p>
                    <p className="text-sm text-gray-500">
                      {getDisplayValue(item, selectedObject?.secondary_field ?? config.previewFields.secondary)}
                    </p>
                  </div>
                </div>
                <hr />
              </React.Fragment>
            ))}
            {(hasMore || loadError) && (
              <div ref={loadingRef} className="flex flex-col items-center py-4">
                {loadError ? (
                  <div className="flex flex-col items-center gap-2">
                    <p className="text-red-500">Failed to load more results</p>
                    <Button type="primary" onClick={onRetry} size="small">
                      Retry
                    </Button>
                  </div>
                ) : isLoadingMore ? (
                  <LoaderComponent />
                ) : (
                  <div className="h-4" /> // Spacer for intersection observer
                )}
              </div>
            )}
          </>
        )}
      </div>

      <EntityDetailsModal
        visible={isModalVisible}
        entity={selectedItem}
        onClose={() => setIsModalVisible(false)}
        objectType={actualObjectType}
      />
    </div>
  );
};

export default DefineRight;
