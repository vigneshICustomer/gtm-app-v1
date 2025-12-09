import React, { useState } from "react";
import { Dropdown, Input, Button, Menu } from "antd";
import AgentCustomBtn from "../AgentCustomBtn/AgentCustomBtn";
import { PlusOutlined } from "@ant-design/icons";
import audienceImg from "../../assets/images/audienceImg.png";
import emailImg from "../../assets/images/emailImg.png";

const DropdownWithSearch = ({ setSelectedItem }) => {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [items, setItems] = useState([
    {
      label: "50-70% LTV",
      icon: (
        <img
          src={audienceImg}
          alt={"50-70% LTV"}
          className="bg-primary rounded-md p-[0.25rem] w-[2rem]"
        />
      ),
    },
    {
      label: "75%+ LTV",
      icon: (
        <img
          src={audienceImg}
          alt={"75%+ LTV"}
          className="bg-primary rounded-md p-[0.25rem] w-[2rem]"
        />
      ),
    },
    {
      label: "Abandoned Cart",
      icon: (
        <img
          src={audienceImg}
          alt={"Abandoned Cart"}
          className="bg-primary rounded-md p-[0.25rem] w-[2rem]"
        />
      ),
    },
    {
      label: "All Users",
      icon: (
        <img
          src={audienceImg}
          alt={"All Users"}
          className="bg-primary rounded-md p-[0.25rem] w-[2rem]"
        />
      ),
    },
    {
      label: "Cart Campaign",
      icon: (
        <img
          src={audienceImg}
          alt={"Cart Campaign"}
          className="bg-primary rounded-md p-[0.25rem] w-[2rem]"
        />
      ),
    },
    {
      label: "Churning Customers",
      icon: (
        <img
          src={audienceImg}
          alt={"Churning Customers"}
          className="bg-primary rounded-md p-[0.25rem] w-[2rem]"
        />
      ),
    },
    {
      label: "CRM Intent",
      icon: (
        <img
          src={audienceImg}
          alt={"CRM Intent"}
          className="bg-primary rounded-md p-[0.25rem] w-[2rem]"
        />
      ),
    },
    {
      label: "Email Address",
      icon: (
        <img
          src={emailImg}
          alt={"Email Address"}
          className="bg-primary rounded-md p-[0.5rem] w-[2rem]"
        />
      ),
    },
  ]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value.toLowerCase());
  };

  const handleItemClick = (key) => {
    const { label, icon } = JSON.parse(key);
    console.log(`Clicked item:`, { label, icon });
    setSelectedItem(JSON.parse(key));
    setOpen(false);
  };

  const filteredItems = items.filter((item) =>
    item.label.toLowerCase().includes(searchTerm)
  );

  const menu = (
    <div
      style={{ padding: "10px", width: "fit-content" }}
      className="bg-gray-300 rounded-md"
    >
      <Input
        placeholder="Search..."
        onChange={handleSearch}
        value={searchTerm}
        style={{ marginBottom: "10px" }}
      />
      <Menu
        onClick={(e) => handleItemClick(e.key)}
        items={
          filteredItems.length > 0
            ? filteredItems.map((item, index) => ({
                key: JSON.stringify({
                  label: item.label,
                  icon: {
                    src: item.icon.props.src,
                    alt: item.icon.props.alt,
                    className: item.icon.props.className,
                  },
                }),
                icon: item.icon, // Add the icon here
                label: item.label, // Add the label here
              }))
            : [{ key: "no-items", label: "No items found", disabled: true }]
        }
        className="h-[15rem] overflow-auto"
      />
    </div>
  );

  return (
    <div>
      <AgentCustomBtn
        otherClasses={"flex items-center gap-2 !py-1 !px-2 !w-fit"}
        onClick={() => setOpen((prev) => !prev)}
      >
        <PlusOutlined />
        <p className="body_Regular">Add Filter</p>
      </AgentCustomBtn>
      <Dropdown
        menu={{ items: [] }} // Placeholder for Menu, actual menu defined separately
        open={open}
        onOpenChange={(flag) => setOpen(flag)}
        trigger={[]}
        dropdownRender={() => menu} // Render custom dropdown content
      >
        <span style={{ display: "inline-block", width: "100px" }} />
      </Dropdown>
    </div>
  );
};

export default DropdownWithSearch;
