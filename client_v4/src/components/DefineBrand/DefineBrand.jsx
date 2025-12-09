import React, { useEffect, useState } from "react";

import {
  DashOutlined,
  DeleteOutlined,
  ProductOutlined,
} from "@ant-design/icons";

import { Select, Dropdown } from "antd";

const DefineBrand = ({ filter, operator, value, filters, setFilters, indexToRemove }) => {
  const [brandOp, setBrandOp] = useState("equals");
  const [brandAff, setBrandAff] = useState("");
  const [selectedOperator, setSelectedOperator] = useState(operator[0])
  const [selectedValue, setSelectedValue] = useState(value[0])

  const subItems = [
    {
      key: "1-a",
      label: "Nike",
      onClick: () => setBrandAff("Nike"),
    },
    {
      key: "1-b",
      label: "Allbirds",
      onClick: () => setBrandAff("Allbirds"),
    },
    {
      key: "1-c",
      label: "Adidas",
      onClick: () => setBrandAff("Adidas"),
    },
  ];

  function handleValueChange(e){
    setSelectedValue(e.target.value);
    const clonedFilters = structuredClone(filters);
    clonedFilters[indexToRemove].selectedValue = e.target.value;
    setFilters(clonedFilters);
  }

  function handleOperatorChange(e){
    setSelectedOperator(e.target.value);
    const clonedFilters = structuredClone(filters);
    clonedFilters[indexToRemove].selectedOperator = e.target.value;
    setFilters(clonedFilters);
  }
  

  const brandItems = [
    {
      key: "1-1-1",
      label: (
        <Select
          options={[
            { label: "equals", value: "equals" },
            { label: "not equals", value: "not equals" },
          ]}
          defaultValue={"equals"}
          className="w-full"
          onChange={(val) => setBrandOp(val)}
        />
      ),
      children: [
        {
          key: "1-1-1-1",
          label: (
            <Dropdown
              menu={{
                items: subItems,
              }}
            >
              <p className="flex items-center border rounded-md w-full px-4 py-1">
                {brandAff || "Select Any Value"}
              </p>
            </Dropdown>
          ),
        },
      ],
    },
  ];

  const handleDelete = () => {
    setFilters(filters?.filter((_, idx) => idx !== indexToRemove))
  }

  return (
    <div className="border-l-[1rem] border-l-light-purple border border-secondary rounded-md py-4 px-6 flex justify-between items-center">
      <div className="flex flex-col justify-center gap-2">
        <div className="flex items-center gap-4">
          {/* <p className="body_Regular">Has property</p> */}
          <div className="flex items-center gap-2 border rounded-md py-1 px-2">
            <ProductOutlined className="border rounded-md p-2 bg-primary text-white" />
            <p className="text-character text-[14px] w-28 overflow-auto">{filter}</p>
          </div>
          {/* <Dropdown
            menu={{
              items: brandItems,
            }}
            trigger={["click"]}
          >
            <div className="flex items-center gap-1 border rounded-md py-1 px-2 min-h-10 cursor-pointer">
              <p className="text-secondary text-[14px]">
                {brandOp || "equals"}
              </p>
              <p className="text-character text-[14px]">
                {brandAff || "any value"}
              </p>
            </div>
          </Dropdown> */}
          <Select
            options={operator?.map(op => ({ label: op, value: op }))}
            className="min-w-20 max-w-26 overflow-auto"
            defaultValue={selectedOperator}
            onChange={handleValueChange}
            placeholder="Select operator..."
          />
          <Select
            options={value?.map(op => ({ label: op, value: op }))}
            defaultValue={selectedValue}
            className="min-w-20 max-w-26 overflow-auto"
            placeholder="Select value..."
            onChange={handleOperatorChange}
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <DashOutlined />
        <DeleteOutlined style={{ color: "red" }} onClick={handleDelete} />
      </div>
    </div>
  );
};

export default DefineBrand;