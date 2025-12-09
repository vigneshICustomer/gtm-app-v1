import { useCallback } from "react";
import { Handle, Position } from "@xyflow/react";
import HeaderComp from "./HeaderComp";
import NavbarComp from "./NavbarComp";

const handleStyle = { left: 10 };

function TextUpdaterNode({ data, isConnectable }) {
  const onChange = useCallback((evt) => {
    console.log(evt.target.value);
    console.log(data);
  }, []);

  return (
    <div className="border border-[#eee] p-[5px] rounded-[5px] bg-white">
      <Handle
        type="target"
        position={Position.Top}
        isConnectable={isConnectable}
      />
      <div className="flex flex-col justify-start items-start">
        <HeaderComp />
        <NavbarComp />
      </div>
      {data?.id === "node-1" && (
        <Handle
          type="source"
          position={Position.Bottom}
          id="a"
          style={handleStyle}
          isConnectable={isConnectable}
        />
      )}
      <Handle
        type="source"
        position={Position.Bottom}
        id="b"
        isConnectable={isConnectable}
      />
    </div>
  );
}

export default TextUpdaterNode;
