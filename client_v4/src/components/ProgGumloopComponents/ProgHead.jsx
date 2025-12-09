import React from "react";
import collapseImg from "../../assets/images/collapseImg.png";
import expandImg from "../../assets/images/expandImg.png";
import LoaderComponent from "../LoaderComponent.jsx";
import { useRecoilValue } from "recoil";
import { progNodeInProgressAtom } from "../../store/index.js";

const ProgHead = ({ data }) => {
  console.log(data);
  const nodeInProgress = useRecoilValue(progNodeInProgressAtom)
  return (
    <div
      className={`${
        data?.data?.bgColor === "peach"
          ? "bg-[#ffe8d9]"
          : data?.data?.bgColor === "grey"
          ? "bg-[#D4DCE5]"
          : data?.data?.bgColor === "blue"
          ? "bg-[#C3E6FA]"
          : data?.data?.bgColor === "pink"
          ? "bg-[#FED5D2]"
          : "bg-[#DEF8CF]"
      } w-full flex justofy-between items-center p-2`}
    >
      <div className="flex justify-start items-center w-full gap-2">
        <img src={data?.data?.icon} alt={`${data?.data?.label}`} width={data?.id === "node-13" ? 24 : 20} />
        <div className="flex flex-col justify-center items-start text-[12px]">
          <p>{data?.data?.label}</p>
          {data?.id === "node-13" && <p>& Send to Customer Success</p>}
          <p className="text-[10px]">v0.01</p>
        </div>
        {nodeInProgress === data?.id && (
          <LoaderComponent />
        )}
      </div>
      {/* {data?.id === "node-1" ? (
          <img src={collapseImg} alt="collapse" width={14} className="" />
      ) : (
        <img src={expandImg} alt="expand" width={18} className="" />
      )} */}
    </div>
  );
};

export default ProgHead;