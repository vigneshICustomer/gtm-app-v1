import React from "react";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { Select } from "antd";

const FilterSegment = ({ name, des, icon }) => {
  return (
    <div className="bg-light-primary pl-6 border rounded-md">
      <div className="bg-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <p className="text-secondary">Has Property</p>
          <div className="flex items-center gap-2 border rounded-md px-2 py-1 border-gray-500">
            <img src={icon?.src} alt={icon?.alt} className={icon?.className} />
            <p className="text-sm text-character">{name}</p>
          </div>
          <Select
            options={['exists', 'equals', 'does not equal', 'contains', 'does not contain'].map(item => ({label: item, value: item}))}
            defaultValue={"does not equal"}
            className="w-fit nopan nodrag"
            dropdownStyle={{ width: "fit-content" }}
          />
        </div>

        <div className="flex items-center gap-4">
          <EditOutlined className="cursor-pointer hover:scale-110 duration-300 ease-in-out hover:shadow-lg" />
          <DeleteOutlined className="cursor-pointer hover:scale-110 duration-300 ease-in-out text-red-500 hover:shadow-lg" />
        </div>
      </div>
    </div>
  );
};

export default FilterSegment;
