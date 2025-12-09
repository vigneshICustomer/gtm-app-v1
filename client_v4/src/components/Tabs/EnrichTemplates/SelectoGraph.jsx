import React, { useEffect, useRef, useState } from "react";
import { Checkbox, Input, Table } from "antd";
import { CloseOutlined, RightOutlined, DownOutlined } from "@ant-design/icons";
import { useRecoilState, useRecoilValue } from "recoil";
import { entityAtom, openFieldAtom, selectedoGraphAtom } from "../../../store";
import oGraphItems from "./oGraphItems.json";

import "./SelectoGraph.css";

const { Search } = Input;

const SelectoGraph = ({ templateId }) => {
  const entity = useRecoilValue(entityAtom);
  const [openField, setOpenField] = useRecoilState(openFieldAtom);
  const [selectedoGraph, setSelectedoGraph] = useRecoilState(selectedoGraphAtom);

  const ref = useRef();

  const [searchTerm, setSearchTerm] = useState("");

  const onSearch = (value) => {
    setSearchTerm(value);
    // If searching, expand all categories that have matching items
    if (value) {
      const categoriesToOpen = Object.entries(oGraphItems[entity])
        .filter(([_, listItem]) => filterItems(listItem, value).length > 0)
        .map(([category]) => category);
      if (categoriesToOpen.length === 1) {
        setOpenField(categoriesToOpen[0]);
      }
    } else {
      setOpenField(null);
    }
  };

  const filterItems = (items, term) => {
    if (!term) return items;
    return items.filter(item => 
      item.name.toLowerCase().includes(term.toLowerCase())
    );
  };

  const shouldShowCategory = (listItem) => {
    if (!searchTerm) return true;
    return filterItems(listItem, searchTerm).length > 0;
  };

  const handleOpen = (field) => {
    if (openField !== field) {
      setOpenField(field);
    } else {
      setOpenField(null);
    }
  };

  useEffect(() => {
    let timeout;
    if (ref.current) {
      timeout = setTimeout(() => {
        ref.current.scrollIntoView({ behavior: "smooth", block: "end" });
      }, 500);
    }
    return () => clearTimeout(timeout);
  }, [openField]);

  const onChange = async (e, val) => {
    let newSelectedoGraph;
    if (e.target.checked) {
      if (!selectedoGraph.some(item => item.name === val.name)) {
        newSelectedoGraph = [...selectedoGraph, val];
      } else {
        return; // No change needed
      }
    } else {
      newSelectedoGraph = selectedoGraph.filter(item => item.name !== val.name);
    }
    setSelectedoGraph(newSelectedoGraph);
  };

  const handleClear = async (fieldName) => {
    const newSelectedoGraph = selectedoGraph.filter(item => item.name !== fieldName);
    setSelectedoGraph(newSelectedoGraph);
  };

  return (
    <div className="flex gap-6">
      <div className="h-[60vh] w-[40vw] overflow-y-scroll bg-even-light-primary rounded-md flex flex-col p-4 items-center gap-4">
        <p className="h3_Medium text-primary">
          Select Enrichment Fields from oGraph
        </p>
        <Search
          placeholder="Search by field name"
          onSearch={onSearch}
          enterButton
          className="extendSearch"
          allowClear
        />
        <div className="flex flex-col gap-4 w-full h-[40vh] overflow-y-auto">
          {entity && oGraphItems[entity] ? Object.entries(oGraphItems[entity])?.map(
            ([category, listItem], index) => shouldShowCategory(listItem) && (
              <div key={index} className="flex flex-col gap-0">
                <div
                  className="flex justify-between items-center w-full bg-light-primary rounded-md p-4 cursor-pointer shadow-md"
                  onClick={() => handleOpen(category)}
                >
                  <p className="text-primary h5_Regular">{category}</p>
                  {openField === category ? (
                    <DownOutlined className="text-primary" />
                  ) : (
                    <RightOutlined className="text-primary" />
                  )}
                </div>
                <div
                  className={`bg-white oGraph ${
                    openField === category ? "open" : ""
                  }`}
                  ref={openField === category ? ref : null}
                >
                  <div className="flex flex-col gap-2 p-4">
                    {filterItems(listItem, searchTerm)?.map((item, idx) => (
                      <Checkbox
                        key={idx}
                        checked={selectedoGraph.some(oGraphItem => oGraphItem.name === item.name)}
                        onChange={(e) => onChange(e, item)}
                        className="body_Regular text-character"
                      >
                        {item.name}
                      </Checkbox>
                    ))}
                  </div>
                </div>
              </div>
            )
          ) : <div className="text-center p-4">No entity selected</div>}
        </div>
      </div>
      <div className="h-[60vh] w-[40vw] overflow-y-scroll bg-even-light-primary rounded-md flex flex-col p-4 gap-4">
        <p className="body_Regular text-secondary">{selectedoGraph.length} field{selectedoGraph.length !== 1 && 's'} selected</p>
        <p className="text-primary h4_Medium">Selected Enrichment Fields</p>
        <Table
          columns={[
            {
              title: "Field Name",
              dataIndex: "fieldName",
              key: "fieldName",
              width: "40%"
            },
            {
              title: "Example Value",
              dataIndex: "exampleValue",
              key: "exampleValue",
            },
            {
              title: "",
              dataIndex: "clearItem",
              key: "clearItem",
              width: "2%",
              render: (_, { fieldName }) => (
                <CloseOutlined className="text-red-500 cursor-pointer" onClick={() => handleClear(fieldName)} />
              ),
            },
          ]}
          dataSource={
            selectedoGraph.map(({ name, example }) => ({
              key: name,
              fieldName: name,
              exampleValue: example
            }))
          }
          pagination={false}
          className="w-full overflow-scroll"
        />
      </div>
    </div>
  );
};

export default SelectoGraph;
