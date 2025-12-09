import React from "react";
import { EdgeLabelRenderer, BaseEdge, getSmoothStepPath } from "@xyflow/react";

function EdgeLabel({ transform, label }) {
  return (
    <div
      style={{
        position: "absolute",
        background: "transparent",
        padding: 0,
        color: "black",
        fontSize: 16,
        fontWeight: 800,
        transform,
      }}
      className="nodrag nopan flex flex-col gap-0.25 justify-center items-center"
    >
      {label}
    </div>
  );
}

const WorkflowCustomEdge = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  data,
}) => {
  const [edgePath] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  return (
    <>
      <BaseEdge id={id} path={edgePath} />
      <EdgeLabelRenderer>
        {data?.label && (
          <EdgeLabel
            transform={`${data?.translatePercentage} translate(${targetX}px,${targetY}px)`}
            label={<span className="text-primary bg-white">{data?.label}</span>}
          />
        )}
      </EdgeLabelRenderer>
    </>
  );
};

export default WorkflowCustomEdge;