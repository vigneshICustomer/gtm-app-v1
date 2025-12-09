import React, { useState } from 'react';
import { Button, Dropdown, message } from 'antd';
import { PlusOutlined, GlobalOutlined, TeamOutlined, DatabaseFilled, DashboardFilled, BlockOutlined, DeleteOutlined, ShoppingCartOutlined, ShoppingOutlined, BankOutlined, LineChartOutlined, CodeOutlined } from "@ant-design/icons";
import { propertyCategories, categoryIcons as configCategoryIcons, categorizeProperty as configCategorizeProperty } from '../../config/filterCategories';
import AgentCustomBtn from "../AgentCustomBtn/AgentCustomBtn";
import snowflake from '../../assets/images/snowflake_logo.png';
import { convertToLabel } from '../../helpers/utilFunctions';
import { getAllSegmentForModel } from '../../services/audience';
import { getModelColumns } from '../../services/model';
import { eventDefinitions } from './EventFilter/eventDefinitions';
import { useRecoilValue } from 'recoil';
import { authUserAtom } from '../../store/atoms/AuthUserAtoms';

const preBuiltFilters = {
  "High Revenue (US based won)": {
    "condition": "and",
    "rules": [
      {
        "label": "Account Country",
        "field": "account_country",
        "operator": "equal",
        "type": "string",
        "value": "United States"
      },
      {
        "label": "Sum Of Won Arr  C",
        "field": "sum_of_won_arr__c",
        "operator": "greaterthan",
        "type": "number",
        "value": 1
      },
      {
        "label": "Account Revenue",
        "field": "account_revenue",
        "operator": "greaterthan",
        "type": "number",
        "value": 1000000000
      }
    ]
  }
};

// Property categories are now imported from filterCategories.js

// Map icon names from config to actual icon components
const categoryIcons = {
  "Firmographics": <BankOutlined className="border rounded-md p-2 bg-primary text-white" />,
  "GTM & Customer Engagement": <LineChartOutlined className="border rounded-md p-2 bg-primary text-white" />,
  "Technographics": <CodeOutlined className="border rounded-md p-2 bg-primary text-white" />,
  "Relevancy Signals": <BlockOutlined className="border rounded-md p-2 bg-primary text-white" />,
  "Custom": <BlockOutlined className="border rounded-md p-2 bg-primary text-white" />
};

const FilterDropdown = ({ 
  selectedObject, 
  availableColumns, 
  handlePropertyClick, 
  handleCustomTraitClick,
  handleRelationshipFilterEntry,
  handleEventClick,
  onPreBuiltFilterSelect,
  userFilters = [],
  onDeleteFilter,
  isLoadingFilters = false,
  relationships = [],
  isLoadingRelationships = false,
  currentGroupPath,
  currentGroupId
}) => {
  const [segments, setSegments] = useState([]);
  const [isLoadingSegments, setIsLoadingSegments] = useState(false);
  const authUser = useRecoilValue(authUserAtom)

  const handleSegmentClick = async () => {
    if (!selectedObject?.key || !selectedObject?.tenant_id) {
      message.error('No model selected or missing tenant ID');
      return;
    }

    setIsLoadingSegments(true);
    try {
      const response = await getAllSegmentForModel({
        modelId: selectedObject.id,
        tenantId: selectedObject.tenant_id
      });

      if (!response?.data) {
        throw new Error('Failed to fetch segments');
      }

      const activeSegments = response.data;
      setSegments(activeSegments);

      if (activeSegments.length === 0) {
        message.info('No active segments available from this model');
        return;
      }

      console.log({activeSegments})

      const newRule = {
        field: 'segment',
        operator: 'included_in',
        value: '',
        type: 'segment',
        label: 'Segment',
        options: activeSegments.map(segment => ({
          value: segment?.segment_data_query || '',
          label: segment.name
        }))
      };

      handlePropertyClick(newRule, currentGroupPath, currentGroupId);
    } catch (error) {
      console.error('Error fetching segments:', error);
      message.error('Failed to load segments');
    } finally {
      setIsLoadingSegments(false);
    }
  };

  // Use the imported categorizeProperty function from the config file
  const categorizeProperty = (field) => {
    return configCategorizeProperty(field, propertyCategories);
  };

  // Group available columns by category
  const getGroupedProperties = () => {
    const groupedProperties = {
      "Firmographics": [],
      "GTM & Customer Engagement": [],
      "Technographics": [],
      "Relevancy Signals": [],
      "Custom": [],
    };
    
    // Only process columns that aren't custom traits and don't have dots (relation fields)
    availableColumns?.filter(x => x.field.toLowerCase().slice(-2) !== '_c' && !x.field.includes('.')).forEach(column => {
      const category = categorizeProperty(column.field);
      groupedProperties[category].push(column);
    });    
    return groupedProperties;
  };

  const getRelationChildren = () => {
    if (!relationships || relationships.length === 0) {
      return [{
        key: 'no-relations',
        label: (
          <div className="flex items-center gap-2">
            <TeamOutlined className="border rounded-md p-2 text-gray-400" />
            <p className="text-character text-[14px] text-gray-400">No Relationships Available</p>
          </div>
        ),
        disabled: true
      }];
    }
    const excludedModelIds = [
      '11458da4-2e9e-4a25-a8d8-2a9bad85728f',
      '6294f95f-4c07-484d-8e2a-e57e871f326b',
      '90ccc064-7b46-443e-8db2-492feeff82ce',
    ];
    return relationships.filter((relation) => !excludedModelIds.includes(relation.target_model_id))
    .map((relation, index) => {
      const modelId = relation.target_model_id;
      
      console.log('Mapping relation:', { 
        relation,
        modelId,
        selectedObject
      });
      
      if (!modelId) {
        console.warn('No target model ID found for relation:', relation);
        return null;
      }

      const enrichedRelation = {
        ...relation,
        targetTable: modelId,
        sourceTable: selectedObject.key,
        label: relation.target_model_name,
        sourceColumn: relation.source_column,
        targetColumn: relation.target_column,
        alias: relation.alias,
        sourceQuery: selectedObject.query,
        target_model_query: relation.target_model_query
      };

      console.log('Created enriched relation:', enrichedRelation);

      return {
        key: `relation-${index}`,
        label: (
          <div className="flex items-center gap-2">
            <TeamOutlined className="border rounded-md p-2 bg-primary text-white" />
            <p className="text-character text-[14px]">{enrichedRelation.label}</p>
          </div>
        ),
        onClick: () => {
          console.log('Relation clicked:', {
            modelId,
            enrichedRelation,
            selectedObject
          });
          getCatalogData(modelId, enrichedRelation);
        }
      };
    }).filter(Boolean);
  };

  const getb2cCustomTraitsChildren = () => {
    if (!relationships || relationships.length === 0) {
      return [{
        key: 'no-relations',
        label: (
          <div className="flex items-center gap-2">
            <TeamOutlined className="border rounded-md p-2 text-gray-400" />
            <p className="text-character text-[14px] text-gray-400">No Relationships Available</p>
          </div>
        ),
        disabled: true
      }];
    }
    const excludedModelIds = [
      '11458da4-2e9e-4a25-a8d8-2a9bad85728f',
      '6294f95f-4c07-484d-8e2a-e57e871f326b',
      '90ccc064-7b46-443e-8db2-492feeff82ce',
    ];
    return relationships.filter((relation) => excludedModelIds.includes(relation.target_model_id))
    .map((relation, index) => {
      const modelId = relation.target_model_id;
      
      if (!modelId) {
        console.warn('No target model ID found for relation:', relation);
        return null;
      }

      const enrichedRelation = {
        ...relation,
        targetTable: modelId,
        sourceTable: selectedObject.key,
        label: relation.target_model_name,
        sourceColumn: relation.source_column,
        targetColumn: relation.target_column,
        alias: relation.alias,
        sourceQuery: selectedObject.query,
        target_model_query: relation.target_model_query
      };

      return {
        key: `relation-${index}`,
        label: (
          <div className="flex items-center gap-2">
            <TeamOutlined className="border rounded-md p-2 bg-primary text-white" />
            <p className="text-character text-[14px]">{enrichedRelation.label}</p>
          </div>
        ),
        onClick: () => getCatalogData(modelId, enrichedRelation)
      };
    }).filter(Boolean);
  };

  const getCatalogData = async (modelId, relationInfo) => {
    try {
      const response = await getModelColumns({ id: modelId });
      if (!response?.data?.success) {
        throw new Error('Failed to fetch model columns');
      }
      
      const newColumns = response.data.columns
        .map((item) => ({
          field: `${relationInfo.alias}.${item.col_name}`,
          label: `${relationInfo.label} ${convertToLabel(item.col_name)}`,
          type: item.col_type,
          joinInfo: {
            sourceTable: selectedObject.key,
            targetTable: modelId,
            sourceColumn: relationInfo.sourceColumn,
            targetColumn: relationInfo.targetColumn,
            alias: relationInfo.alias,
            sourceQuery: selectedObject.query,
            targetQuery: relationInfo.target_model_query
          }
        }))
        .filter((col) => col.field.toLowerCase().slice(-2) !== '_c');

      handleRelationshipFilterEntry(newColumns, {
        ...relationInfo,
        targetTable: modelId,
        targetQuery: relationInfo.target_model_query
      });
    } catch (error) {
      console.error("Error fetching model columns:", error);
      message.error('Failed to load relationship columns');
    }
  };

  const getEventMenuItems = () => {
    // Check if it's a b2c tenant
    const isB2CTenant = authUser?.organisation_id === "7e56fdf9-3012-4484-a3da-f29c4c780333";
    
    if (!isB2CTenant) {
      // For non-b2c tenants, show empty submenu
      return [{
        key: 'no-events',
        label: (
          <div className="flex items-center gap-4">
            <GlobalOutlined className="border rounded-md p-2 bg-primary text-white" />
            <div className="flex flex-col justify-center gap-0">
              <p className="body_Regular !font-bold text-primary">Events</p>
            </div>
          </div>
        ),
        children: [{
          key: 'empty-events',
          label: (
            <div className="flex items-center gap-2">
              <p className="text-character text-[14px] text-gray-400">No events available</p>
            </div>
          ),
          disabled: true
        }]
      }];
    }
    
    // For b2c tenants, show full event menu
    return Object.entries(eventDefinitions).map(([category, categoryData], categoryIndex) => ({
      key: `event-category-${categoryIndex}`,
      label: (
        <div className="flex items-center gap-4">
          {category === 'product' ? (
            <ShoppingOutlined className="border rounded-md p-2 bg-primary text-white" />
          ) : category === 'cart' ? (
            <ShoppingCartOutlined className="border rounded-md p-2 bg-primary text-white" />
          ) : (
            <GlobalOutlined className="border rounded-md p-2 bg-primary text-white" />
          )}
          <div className="flex flex-col justify-center gap-0">
            <p className="body_Regular !font-bold text-primary">{categoryData.label}</p>
          </div>
        </div>
      ),
      children: Object.entries(categoryData.events).map(([eventName, eventData], eventIndex) => ({
        key: `${category}-event-${eventIndex}`,
        label: (
          <div className="flex items-center gap-2">
            <DashboardFilled className="border rounded-md p-2 bg-primary text-white" />
            <p className="text-character text-[14px]">{eventName}</p>
          </div>
        ),
        onClick: () => handleEventClick({
          eventName,
          eventType: category,
          properties: eventData.properties
        })
      }))
    }));
  };

  // Generate property menu items with nested categories
  const getPropertyMenuItems = () => {
    const groupedProperties = getGroupedProperties();
    
    return Object.entries(groupedProperties).map(([category, properties], categoryIndex) => ({
      key: `property-category-${categoryIndex}`,
      label: (
        <div className="flex items-center gap-4">
          {categoryIcons[category]}
          <div className="flex flex-col justify-center gap-0">
            <p className="body_Regular !font-bold text-primary">{category}</p>
            <p className="text-character text-[14px]">
              {properties.length} properties
            </p>
          </div>
        </div>
      ),
      children: properties.length === 0 
        ? [{
            key: `empty-${category}`,
            label: (
              <div className="flex items-center gap-2">
                <p className="text-character text-[14px] text-gray-400">No properties available</p>
              </div>
            ),
            disabled: true
          }]
        : properties.map((property, propertyIndex) => ({
            key: `property-${category}-${propertyIndex}`,
            label: (
              <div className="flex items-center gap-2">
                <TeamOutlined className="border rounded-md p-2 bg-primary text-white" />
                <p className="text-character text-[14px]">{property.label}</p>
              </div>
            ),
            onClick: () => handlePropertyClick(property, currentGroupPath, currentGroupId) // Pass both path and ID
          }))
    }));
  };

  const items = [
    {
      key: "1",
      label: (
        <div className="flex items-center gap-4">
          <GlobalOutlined className="border rounded-md p-2 bg-primary text-white" />
          <div className="flex flex-col justify-center gap-0">
            <p className="body_Regular !font-bold text-primary">All Filters</p>
            <p className="text-character text-[14px]">
              View all saved filters
            </p>
          </div>
        </div>
      ),
      children: userFilters.length === 0 
        ? [
            {
              key: 'no-filters',
              label: (
                <div className="flex items-center gap-2">
                  <p className="text-character text-[14px] text-gray-400">No saved filters</p>
                </div>
              ),
              disabled: true
            }
          ]
        : [
            ...userFilters.map((filter, index) => ({
              key: `user-${index}`,
              label: (
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-2 mr-5">
                    <GlobalOutlined className="border rounded-md p-2 bg-primary text-white" />
                    <p className="text-character text-[14px]">{filter.name}</p>
                  </div>
                  <DeleteOutlined
                    className="text-red-500 hover:text-red-700"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onDeleteFilter) {
                        onDeleteFilter(filter.id);
                      }
                    }}
                  />
                </div>
              ),
              onClick: () => onPreBuiltFilterSelect(filter.filter_data)
            }))
          ]
    },
    {
      key: "2",
      label: (
        <div className="flex items-center gap-4">
          <img src={snowflake} alt={"Snowflake"} width={35} className="border rounded-md p-2 bg-primary text-white" />
          <div className="flex flex-col justify-center gap-0">
            <p className="body_Regular !font-bold text-primary">Properties</p>
            <p className="text-character text-[14px]">
              Filter by a column in the table
            </p>
          </div>
        </div>
      ),
      children: getPropertyMenuItems(),
    },
    {
      key: "4",
      label: (
        <div className="flex items-center gap-4">
          <DatabaseFilled className="border rounded-md p-2 bg-primary text-white" />
          <div className="flex flex-col justify-center gap-0">
            <p className="body_Regular !font-bold text-primary">Relations</p>
            <p className="text-character text-[14px]">
              Filter by a property in a related model
            </p>
          </div>
        </div>
      ),
      children: getRelationChildren(),
      disabled: isLoadingRelationships
    },
    {
      key: "5",
      label: (
        <div className="flex items-center gap-4">
          <DashboardFilled className="border rounded-md p-2 bg-primary text-white" />
          <div className="flex flex-col justify-center gap-0">
            <p className="body_Regular !font-bold text-primary">Events</p>
            <p className="text-character text-[14px]">
              Filter by events performed
            </p>
          </div>
        </div>
      ),
      children: getEventMenuItems()
    },
    {
      key: "6",
      label: (
        <div className="flex items-center gap-4">
          <DashboardFilled className="border rounded-md p-2 bg-primary text-white" />
          <div className="flex flex-col justify-center gap-0">
            <p className="body_Regular !font-bold text-primary">Segments</p>
            <p className="text-character text-[14px]">
              Filter by whether they are included or not in a Segment
            </p>
          </div>
        </div>
      ),
      onClick: handleSegmentClick,
      disabled: isLoadingSegments
    },
    {
      key: "7",
      label: (
        <div className="flex items-center gap-4">
          <BlockOutlined className="border rounded-md p-2 bg-primary text-white" />
          <div className="flex flex-col justify-center gap-0">
            <p className="body_Regular !font-bold text-primary">Custom Traits</p>
            <p className="text-character text-[14px]">
              Filter by your organization's custom attributes
            </p>
          </div>
        </div>
      ),
      children: selectedObject?.key === "5e500a2d-f5b4-40ed-b516-80231ad76557"
        ? getb2cCustomTraitsChildren()
        : availableColumns
            ?.filter((x) => {
              return ['signal_score', 'similarity_score', 'overall_ranking_score', 'tier'].includes(x.field)
            })
            .map((rowData, index) => ({
              key: `customTraits-${index}`,
              label: (
                <div className="flex items-center gap-2 ">
                  <BlockOutlined className="border rounded-md p-2 bg-primary text-white" />
                  <p className="text-character text-[14px]">{rowData.label}</p>
                </div>
              ),
              onClick: () => handleCustomTraitClick(rowData),
            })),
    }
  ];

  return (
    <Dropdown
      menu={{ items }}
      trigger={["click"]}
      overlayClassName="custom-dropdown query-builder-dropdown"
    >
      {/* <AgentCustomBtn otherClasses={"!w-fit h-10 query-builder-add-filter"}>
        <PlusOutlined />
        <p className="pl-[1ch]">Filter Group </p>
      </AgentCustomBtn> */}
      {/* <div className='h-8 my-5 w-[150px] p-6 border border-gray-500 flex items-center'>
        <p className='cursor-pointer'></p> */}
        <Button className='w-[190px] bg-blue-500 text-white hover:bg-blue-600'>Pick a Field</Button>
      {/* </div> */}
    </Dropdown>
  );
};

export default FilterDropdown;
