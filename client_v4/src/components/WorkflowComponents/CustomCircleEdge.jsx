import {
    EdgeLabelRenderer,
    getSmoothStepPath,
    useReactFlow
} from "@xyflow/react";
import {
    useCallback,
    useMemo,
    useRef,
    useState
} from "react";

function EdgeLabel({ transform, label }) {
  return (
    <div
      style={{
        position: "absolute",
        background: "transparent",
        color: "black",
        padding: 0,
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

const CustomCircleEdge = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
  source,
  target,
  data
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const hoverCount = useRef(0);
  const { getNode } = useReactFlow();
  const sourceNode = getNode(source);
  const targetNode = getNode(target);

  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 16,
  });

  const pathLength = useMemo(() => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", edgePath);
    return path.getTotalLength();
  }, [edgePath]);

  // const distance = Math.sqrt(
  //   Math.pow(targetX - sourceX, 2) + Math.pow(targetY - sourceY, 2)
  // );
  const numCircles = Math.max(3, Math.floor(pathLength / 30));

  const circles = useMemo(() => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", edgePath);

    const result = [];
    for (let i = 0; i < numCircles; i++) {
      const t = i / (numCircles - 1);
      // const x = sourceX + (targetX - sourceX) * t;
      // const y = sourceY + (targetY - sourceY) * t;
      const point = path.getPointAtLength(t * pathLength);

      const sourceColor = sourceNode?.borderColor || "#722ED1";
      const targetColor = targetNode?.borderColor || "#2966BC";
      const color = interpolateColor(sourceColor, targetColor, t);

      result.push({ x: point.x, y: point.y, color, t });
    }
    return result;
  }, [edgePath, pathLength, numCircles, sourceNode, targetNode]);

  const handleMouseEnter = useCallback(() => {
    hoverCount.current += 1;
    setIsHovered(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    hoverCount.current -= 1;
    if (hoverCount.current === 0) {
      setIsHovered(false);
    }
  }, []);

  return (
    <>
      <g style={{ cursor: "grab" }}>
        <path
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          d={edgePath}
          stroke="transparent"
          strokeWidth={20}
          fill="none"
          // style={{ cursor: "grab" }}
        />
        {circles.map((circle, index) => (
          <circle
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            key={`${id}-${index}`}
            cx={circle.x}
            cy={circle.y}
            r={8}
            fill={circle.color}
            style={{
              transition: "opacity 0.3s ease-in-out",
              opacity: isHovered ? 1 : 0.8,
              // cursor: "pointer"
            }}
          />
        ))}
      </g>
      <EdgeLabelRenderer>
        {data?.label && (
          <EdgeLabel
            // transform={`${data?.translatePercentage} translate(${targetX}px,${targetY}px)`}
            transform={`translate(-50%, -50%) translate(${labelX}px,${labelY}px)`}
            label={<span className="text-white bg-primary border border-white py-2 px-4 rounded-full">{data?.label}</span>}
          />
        )}
      </EdgeLabelRenderer>
    </>
  );
};

function interpolateColor(color1, color2, factor) {
  const r1 = parseInt(color1.slice(1, 3), 16);
  const g1 = parseInt(color1.slice(3, 5), 16);
  const b1 = parseInt(color1.slice(5, 7), 16);

  const r2 = parseInt(color2.slice(1, 3), 16);
  const g2 = parseInt(color2.slice(3, 5), 16);
  const b2 = parseInt(color2.slice(5, 7), 16);

  const r = Math.round(r1 + factor * (r2 - r1));
  const g = Math.round(g1 + factor * (g2 - g1));
  const b = Math.round(b1 + factor * (b2 - b1));

  return `#${r.toString(16).padStart(2, "0")}${g
    .toString(16)
    .padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}

export default CustomCircleEdge;
