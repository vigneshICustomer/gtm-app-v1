import { Handle, Position } from "@xyflow/react";

import { useState } from "react";
import CustomRightSVGElement from "../CustomRightSVGElement";
import NodeHeader from "../NodeHeader";
import { CheckCircleFilled } from '@ant-design/icons';

const Source = ({ data, isConnectable }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [selectedOption, setSelectedOption] = useState("upload");

  const options = [
    {
      id: "upload",
      title: "Upload Account List",
      description: "Upload a CSV or Excel file containing your account list"
    },
    {
      id: "paste",
      title: "Copy Paste Account List",
      description: "Paste your account list directly into a text field"
    },
    {
      id: "filter",
      title: "Filter by SAM Criteria",
      description: "Define your source list using SAM filtering criteria"
    }
  ];

  const handleOptionClick = (optionId) => {
    setSelectedOption(optionId);
  };

  return (
    <div
      className={`p-2`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <NodeHeader
        type="Trigger"
        label="DEFINE LOOKALIKE SOURCE"
        isHovered={isHovered}
        width="30rem"
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        dataID={data?.id}
      >
      {!collapsed && (
          <div className="bg-white px-12 py-4 flex flex-col gap-4">
            <p className="body_Regular mb-2">Choose one of the following options to define your lookalike source:</p>
            
            {options.map((option) => (
              <div 
                key={option.id}
                className="flex items-center gap-2 p-3 rounded-md cursor-pointer transition hover:bg-gray-50"
                style={{
                  borderColor: selectedOption === option.id ? '#16A34A' : '#dcfce7',
                  background: selectedOption === option.id ? '#dcfce7' : '#fff',
                  borderWidth: 1,
                  borderStyle: 'solid',
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  handleOptionClick(option.id);
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOptionClick(option.id);
                  }
                }}
              >
                {selectedOption === option.id ? (
                  <CheckCircleFilled style={{ color: '#16A34A', fontSize: 22 }} />
                ) : (
                  <span className="inline-block w-5 h-5 rounded-full border-2 border-green-100" style={{ background: '#dcfce7' }} />
                )}
                <div>
                  <p className="text-base font-bold" style={{ color: '#16A34A' }}>{option.title}</p>
                  <p className="text-sm text-gray-500">{option.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </NodeHeader>
      <Handle
        type="source"
        position={Position.Right}
        isConnectable={isConnectable}
        id="a"
        className="!w-0 !h-0 !bg-transparent !border-none"
      >
        <CustomRightSVGElement color="#16A34A" />
      </Handle>
    </div>
  );
}

export default Source;
