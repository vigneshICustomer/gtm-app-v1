import React from "react";
import { useDrag } from "react-dnd";
import menuPrimary from "../../../assets/images/gripVerticalPrimary.svg";
import menuPurple from "../../../assets/images/gripVerticalPurple.svg";
import menuGreen from "../../../assets/images/gripVerticalGreen.svg";
import menuOrange from "../../../assets/images/gripVerticalOrange.svg";

const DragItem = ({ name, color }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "item",
    item: { name },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      style={{
        opacity: isDragging ? 0.5 : 1,
        cursor: "move",
      }}
      className={`flex justify-center items-center gap-2 p-2 rounded-full 
        ${
          color === "Profile"
            ? "bg-light-primary text-primary"
            : color === "Relevancy Signals"
            ? "bg-green-100 text-main-green"
            : color === "Tech Stack"
            ? "bg-light-purple text-main-purple"
            : "bg-backdrop-orange text-forefront-orange"
        }
      `}
    >
      <img
        src={
          color === "Profile"
            ? menuPrimary
            : color === "Relevancy Signals"
            ? menuGreen
            : color === "Tech Stack"
            ? menuPurple
            : menuOrange
        }
        alt={`menuIcon-${Math.random().toFixed(3)}`}
        width={8}
      />
      <p>{name}</p>
    </div>
  );
};

export default DragItem;
