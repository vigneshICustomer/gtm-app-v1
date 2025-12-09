import React from "react";

const CustomLeftSVGElement = ({ color }) => {
  return (
    <svg
      width="40"
      height="20"
      viewBox="0 0 40 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute pointer-events-none"
      style={{
        transform: `rotate(270deg) translate(-2px, 0px)`,
        top: "50%",
        left: "50%",
        marginLeft: "-24px",
        marginTop: "-16px",
      }}
    >
      <path
        d="M0 16C0 7.16344 7.16344 0 16 0C24.8366 0 32 7.16344 32 16V32H0V16Z"
        fill={color}
      />
    </svg>
  );
};

export default CustomLeftSVGElement;
