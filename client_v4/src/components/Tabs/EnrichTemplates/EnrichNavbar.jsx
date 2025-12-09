import React from "react";
import { CheckOutlined } from "@ant-design/icons";
import { useRecoilValue } from "recoil";
import { useNavigate } from "react-router-dom";
import { activeEnrichTemplateAtom } from "../../../store";
import AgentCustomBtn from "../../AgentCustomBtn/AgentCustomBtn";

const navItems = [
  "Select Entity",
  "Select oGraph Enrichment Fields",
  "Map Fields to Destination",
];

const EnrichNavbar = () => {
  const activeEnrichTemplate = useRecoilValue(activeEnrichTemplateAtom);

  const navigate = useNavigate();

  return (
    <div className="flex justify-center items-center border-b pb-4 bg-white w-[102%] z-50 px-4 pt-1 sticky top-[4.8rem]">
      {/* <p className="body_Regular">B2B Account Segment</p> */}
      <div className="flex justify-center items-center gap-4 ml-16">
        {navItems.map((nav, index) => (
          <React.Fragment key={index}>
            <div className="flex justify-center items-center gap-2">
              <CheckOutlined
                className={`rounded-full border border-primary ${
                  activeEnrichTemplate > index
                    ? "bg-light-primary text-primary"
                    : activeEnrichTemplate === index
                    ? "bg-primary text-primary"
                    : "bg-white text-white"
                } px-1 py-1 text-[8px]`}
              />
              <p className="text-primary text-center text-[13px]">{nav}</p>
            </div>
            {index !== navItems?.length - 1 && (
              <hr className="w-[15px] border-primary" />
            )}
          </React.Fragment>
        ))}
      </div>
      {/* <AgentCustomBtn
        otherClasses={"!px-4 !py-1"}
        onClick={() => navigate("/audiences")}
      >
        Exit
      </AgentCustomBtn> */}
    </div>
  );
};

export default EnrichNavbar;
