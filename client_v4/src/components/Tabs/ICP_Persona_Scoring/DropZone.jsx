import React from "react";
import { useDrop } from "react-dnd";
import menuPrimary from "../../../assets/images/gripVerticalPrimary.svg";
import menuPurple from "../../../assets/images/gripVerticalPurple.svg";
import menuGreen from "../../../assets/images/gripVerticalGreen.svg";
import menuOrange from "../../../assets/images/gripVerticalOrange.svg";

import { CloseCircleOutlined } from "@ant-design/icons";
import { assignItem } from "./SignalItems";

const DropZone = ({ signals, onDrop, handleRemoveItem, isMaxSignalsReached }) => {
  const [{ isOver, canDrop }, drop] = useDrop(() => ({
    accept: "item",
    canDrop: () => !isMaxSignalsReached,
    drop: (item) => {
      if (!isMaxSignalsReached) {
        console.log(item);
        onDrop(item);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  }));

  return (
    <div ref={drop} className="h-full">
      <div
        className={`flex gap-2 flex-wrap`}
        style={{
          padding: "10px",
        }}
      >
        {signals?.map((item, index) => (
          <div
            key={index}
            className={`flex justify-center items-center gap-2 p-2 rounded-full relative w-fit
            ${
              assignItem(item.name) === "Profile"
                ? "bg-light-primary text-primary"
                : assignItem(item.name) === "Relevancy Signals"
                ? "bg-green-100 text-main-green"
                : assignItem(item.name) === "Tech Stack"
                ? "bg-light-purple text-main-purple"
                : "bg-backdrop-orange text-forefront-orange"
            }
          `}
          >
            <img
              src={
                assignItem(item.name) === "Profile"
                  ? menuPrimary
                  : assignItem(item.name) === "Relevancy Signals"
                  ? menuGreen
                  : assignItem(item.name) === "Tech Stack"
                  ? menuPurple
                  : menuOrange
              }
              alt={`menuIcon-${index}`}
              width={8}
            />
            <p>{item.name}</p>
            <CloseCircleOutlined
              onClick={() => handleRemoveItem(index)}
              className="absolute -top-1 -right-1"
            />
          </div>
        ))}
        {isOver && !canDrop && (
          <div className="w-full text-center text-red-500">
            Maximum number of signals reached
          </div>
        )}
      </div>
    </div>
  );
};

export default DropZone;
