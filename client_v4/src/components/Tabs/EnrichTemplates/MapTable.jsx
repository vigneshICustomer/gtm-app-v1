import React, { useState, useEffect, useCallback } from "react";
import { useRecoilState, useRecoilValue } from "recoil";
import { entityAtom, selectedEnrichDestinationAtom, selectedoGraphAtom } from "../../../store";
import { Select, Table, Tooltip } from "antd";
import { ArrowRightOutlined, BulbFilled, EditOutlined } from "@ant-design/icons"
import {getColumns} from '../../../services/InsightsServices'
import oGraphItems from "./oGraphItems.json"
import { getSchemaName } from "../../../helpers/utilFunctions";
import stringSimilarity from 'string-similarity';
import { GetPicklistValues } from "../../../services/championTrackingServices";
import { authUserAtom } from "../../../store/atoms/AuthUserAtoms";

const MapTable = () => {
  const selectedEnrichDestination = useRecoilValue(selectedEnrichDestinationAtom);
  const entity = useRecoilValue(entityAtom);
  const [selectedoGraph, setSelectedoGraph] = useRecoilState(selectedoGraphAtom);
  const [objectColumns, setObjectColumns] = useState([]);
  const [dataMapping, setDataMapping] = useState([]);
  const [isLoading, setIsLoading] = useState(false)
  const authUser = useRecoilValue(authUserAtom)

  const fetchColumns = useCallback(async () => {
    try {
      setIsLoading(true)
      const {system, object} = selectedEnrichDestination;
      // const tableName = (system+'_'+object).toLowerCase();
      // const payload = {
      //   schema_name: getSchemaName(jwtToken),
      //   table_name: tableName
      // };
      // const {data, status} = await getColumns(payload);

      const payload = {
        object: object,  // Keep original case
        email: authUser?.email
      };
      
      console.log('Making API call with:', payload);
      
      const { data, status } = await GetPicklistValues(payload).catch(error => {
        console.error('API Error Details:', {
          status: error?.response?.status,
          data: error?.response?.data,
          error: error?.message,
          config: error?.config
        });
        throw error;
      });
      const responseForObject = data?.responseData
      // console.log({responseForObject})

      if (status === 200 && responseForObject?.length > 0) {
        // const result = data
        //   .filter(x => x.table_name === tableName)
        //   .map(x => ({
        //     label: x.column_name,
        //     value: x.column_name
        //   }));

        const modifiedPickListValues = responseForObject?.map(obj => {
          const { name, ...rest } = obj
          return { value: name, ...rest }
        })
  
        // console.log({modifiedPickListValues})

        setObjectColumns(modifiedPickListValues);
      } else {
        console.error("Failed to fetch columns or no data returned");
      }
    } catch (error) {
      console.error("Error fetching columns:", error);
    } finally {
      setIsLoading(false)
    }
  }, [selectedEnrichDestination]);

  useEffect(() => {
    fetchColumns();
  }, [entity, fetchColumns]);

  const findBestMatch = (ographField) => {
    const targetStrings = objectColumns.map(field => field.value);
    const bestMatch = stringSimilarity.findBestMatch(ographField, targetStrings);
    return objectColumns[bestMatch.bestMatchIndex].value;
  };

  useEffect(() => {
    if (objectColumns.length > 0 && selectedoGraph) {
      const mappedData = selectedoGraph.map(({ name, example, sf_mapping, enrichOptions }) => ({
        key: `${name}-${example}`,
        users: name,
        examples: example,
        hubField: sf_mapping || findBestMatch(name),
        enrichOptions: enrichOptions || "Complete if missing"
      }));
      setDataMapping(mappedData);
    }
  }, [objectColumns, selectedoGraph]);

  const handleHubFieldChange = (key, value) => {
    setDataMapping(prevMapping =>
      prevMapping.map(item =>
        item.key === key ? { ...item, hubField: value } : item
      )
    );
    updateSelectedoGraph(key, 'sf_mapping', value);
  };

  const handleEnrichOptionsChange = (key, value) => {
    setDataMapping(prevMapping =>
      prevMapping.map(item =>
        item.key === key ? { ...item, enrichOptions: value } : item
      )
    );
    updateSelectedoGraph(key, 'enrichOptions', value);
  };

  const updateSelectedoGraph = (key, field, value) => {
    const [name] = key.split('-');
    setSelectedoGraph(prevGraph =>
      prevGraph.map(item =>
        item.name === name ? { ...item, [field]: value } : item
      )
    );
  };

  const columnsMapping = [
    {
      title: (
        <div className="flex items-center gap-1.5 ml-1">
          <p className="body_Regular !font-bold">oGraph</p>
        </div>
      ),
      dataIndex: "users",
      key: "users",
      render: (users) => (
        <div className="flex items-center gap-1.5">
          <span>{users}</span>
          <ArrowRightOutlined className="text-secondary ml-6" />
        </div>
      ),
    },
    {
      title: (
        <div className="flex items-center gap-1.5">
          <p className="body_Regular !font-bold">
            {selectedEnrichDestination?.system}.{selectedEnrichDestination?.object}
          </p>
        </div>
      ),
      dataIndex: "hubField",
      key: "hubField",
      render: (hubField, { key }) => (
        <div className="flex items-center gap-1.5">
          <Select
            placeholder="Select a field..."
            showSearch
            value={hubField}
            options={objectColumns}
            className="w-full"
            onChange={(value) => handleHubFieldChange(key, value)}
          />
          <Tooltip title="Edit mapped field">
            <EditOutlined className="text-primary ml-2 cursor-pointer" onClick={() => {}} />
          </Tooltip>
        </div>
      ),
    },
    {
      title: "Examples",
      dataIndex: "examples",
      key: "examples",
      render: (examples) => (
        <div className="w-full flex justify-between items-center">
          <p className="w-2/3 overflow-scroll">e.g. {examples}</p>
          <p className="text-primary cursor-pointer">Advanced</p>
        </div>
      ),
    },
    {
      title: "Enrichment Rule",
      dataIndex: "enrichOptions",
      key: "enrichOptions",
      render: (enrichOptions, { key }) => (
        <div className="flex items-center gap-1.5">
          <Select
            placeholder="Select an option..."
            value={enrichOptions}
            options={[
              {
                label: "Complete if missing",
                value: "Complete if missing",
              },
              {
                label: "Overwrite field",
                value: "Overwrite field",
              },
            ]}
            className="w-full"
            onChange={(value) => handleEnrichOptionsChange(key, value)}
          />
        </div>
      )
    }
  ];

  return (
    <div className="h-full w-full flex flex-col">
        <Table
          dataSource={dataMapping}
          columns={columnsMapping}
          pagination={false}
          className="w-full mt-4 overflow-y-auto"
          loading={isLoading}
        />
        <div className="flex items-center border border-primary bg-even-light-primary w-fit rounded-md p-2 gap-2">
          <BulbFilled className="text-white text-2xl p-4 rounded-md bg-primary" />
          <div className="flex flex-col gap-0.5">
            <p className="h4_Medium text-primary">Optional</p>
            <p className="body_Regular text-character">
                If you want to pre-map enrichment fields, please do so here. Otherwise, you can do the mapping before syncing the template to a source system.
            </p>
          </div>
        </div>
    </div>
  );
};

export default MapTable;
