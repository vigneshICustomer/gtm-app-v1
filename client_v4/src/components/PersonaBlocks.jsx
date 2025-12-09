import React, { useState, useEffect } from "react";
import { CloseOutlined, DragOutlined } from "@ant-design/icons";
import { Select } from "antd";
import AgentCustomBtn from "./AgentCustomBtn/AgentCustomBtn";
import { useRecoilState, useSetRecoilState } from "recoil";
import { championEmailListAtom, workflowDataAtom } from "../store/atoms/ChampionTrackingAtoms";
import CreatableSelect from "react-select/creatable";

const PersonaBlocks = () => {
  const [blocks, setBlocks] = useState([
    {
      id: "1",
      priority: 1,
      name: "Decision Makers",
      department: ["Management / Leadership / Owner"],
      level: ["C-level / CXO"],
      job_title: []
    },
  ]);
  const [draggedItem, setDraggedItem] = useState(null);

  const addBlock = () => {
    const newPriority = blocks.length + 1;
    setBlocks([
      ...blocks,
      {
        id: String(newPriority),
        priority: newPriority,
        name: `Block ${newPriority}`,
        department: null,
        level: null,
        job_title: []
      },
    ]);
  };

  const deleteBlock = (id) => {
    if (blocks.length === 1) return;
    const newBlocks = blocks.filter((block) => block.id !== id);
    const updatedBlocks = newBlocks.map((block, index) => ({
      ...block,
      priority: index + 1,
    }));
    setBlocks(updatedBlocks);
  };

  const handleChange = (id, field, value) => {
    setBlocks(
      blocks.map((block) =>
        block.id === id ? { ...block, [field]: value } : block
      )
    );
  };

  const handleDragStart = (e, index) => {
    setDraggedItem(index);
    e.dataTransfer.effectAllowed = "move";
    e.target.classList.add("opacity-50");
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    if (draggedItem === null || draggedItem === index) return;

    const items = [...blocks];
    const draggedItemContent = items[draggedItem];
    items.splice(draggedItem, 1);
    items.splice(index, 0, draggedItemContent);

    const updatedItems = items.map((item, idx) => ({
      ...item,
      priority: idx + 1,
    }));

    setBlocks(updatedItems);
    setDraggedItem(index);
  };

  const handleDragEnd = (e) => {
    setDraggedItem(null);
    e.target.classList.remove("opacity-50");
  };

  const handleTitleKeywordsChange = (id, newValue) => {
    handleChange(
      id,
      "job_title",
      newValue ? newValue.map(item => item?.value) : []
    );
  };

  const setWorkflowData = useSetRecoilState(workflowDataAtom)

  useEffect(() => {
    setWorkflowData(prevWorkflowData => ({
      ...prevWorkflowData,
      set_variable: {
        ...prevWorkflowData?.set_variable,
        blocks
      }
    }))
  }, [blocks])

  return (
    <div className="max-w-2xl mx-auto">
      <div className="space-y-4">
        {blocks.map((block, index) => (
          <div
            key={block.id}
            draggable
            onDragStart={(e) => handleDragStart(e, index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDragEnd={handleDragEnd}
            className="nopan nodrag bg-white p-4 rounded-lg shadow border border-gray-200 relative hover:shadow-md transition-shadow"
          >
            <div className="absolute top-2 left-2 cursor-move text-gray-400">
              <DragOutlined />
            </div>

            <button
              onClick={() => deleteBlock(block.id)}
              className="absolute top-2 right-2 text-gray-500 hover:text-red-500"
              disabled={blocks.length === 1}
            >
              <CloseOutlined />
            </button>

            <div className="mt-4 space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Priority
                  </label>
                  <input
                    type="number"
                    value={block.priority}
                    disabled
                    className="w-16 p-2 border rounded bg-gray-50"
                  />
                </div>
                <div className="flex-grow">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    value={block.name}
                    onChange={(e) =>
                      handleChange(block.id, "name", e.target.value)
                    }
                    className="w-full p-2 border rounded"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Department
                </label>
                <Select
                  mode="multiple"
                  value={block.department}
                  onChange={(value) => 
                    handleChange(block.id, "department", value)
                  }
                  className="w-full border rounded nopan nodrag"
                  placeholder="Select Department"
                  options={[
                    "Accounting / Finance",
                    "Administration",
                    "Advanced Analytics / Business Intelligence",
                    "Agency / Program Management",
                    "Business Process Outsourcing / Shared Services",
                    "Business Transformation / Innovation / Digital",
                    "Communications",
                    "Compliance",
                    "Consulting",
                    "Customer Service",
                    "Education",
                    "Engineering",
                    "Health Professional",
                    "Human Resources",
                    "Information Technology",
                    "Information or Cyber Security",
                    "Legal",
                    "Management / Leadership / Owner",
                    "Marketing",
                    "Operations",
                    "Product",
                    "Project Management",
                    "Public Relations",
                    "Real Estate",
                    "Records Management",
                    "Research & Development",
                    "Sales / Business Development",
                    "Security",
                    "Supply Chain",
                  ].map((item) => ({ label: item, value: item }))}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Level
                </label>
                <Select
                  mode="multiple"
                  value={block.level}
                  onChange={(value) => handleChange(block.id, "level", value)}
                  className="w-full border rounded nopan nodrag"
                  placeholder="Select Level"
                  options={[
                    "C-level / CXO",
                    "Vice President",
                    "Director",
                    "Manager",
                  ].map((item) => ({ label: item, value: item }))}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Title Keywords
                </label>
                <CreatableSelect
                  isMulti
                  value={block.job_title.map(keyword => ({
                    label: keyword,
                    value: keyword
                  }))}
                  onChange={(newValue) => handleTitleKeywordsChange(block.id, newValue)}
                  className="w-full nopan nodrag"
                  placeholder="Type and press enter to add keywords"
                  classNamePrefix="react-select"
                />
              </div>

            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center items-center">
        <AgentCustomBtn onClick={addBlock} otherClasses={"mt-4 !w-fit"}>
          Add Persona Criteria Block
        </AgentCustomBtn>
      </div>
    </div>
  );
};

export default PersonaBlocks;
