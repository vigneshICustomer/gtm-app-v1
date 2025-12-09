import React from "react";
import { CheckOutlined } from "@ant-design/icons";
import { useRecoilValue } from "recoil";
import { useNavigate } from "react-router-dom";
import { activeICPAtom } from "../../../store";
import AgentCustomBtn from "../../AgentCustomBtn/AgentCustomBtn";

const navItems = [
  "Target ICP Criteria",
  "Look-a-Like",
  "Account Signals",
  "Signal Weights",
];

const ICP_Scoring_Navbar = ({ onExit }) => {
  const activeICP = useRecoilValue(activeICPAtom);
  const navigate = useNavigate();

  const handleExit = () => {
    onExit(); // Call the onExit function passed from the parent
    navigate("/audiences"); // Navigate to the audiences page
  };

  return (
    <div className="flex justify-between items-center border-b pb-4 bg-white w-[102%] -ml-4 z-50 px-4 pt-1 sticky top-[4.8rem]">
      <p className="body_Regular">Dynamic ABM Segment</p>
      <div className="flex justify-center items-center gap-4">
        {navItems.map((nav, index) => (
          <React.Fragment key={index}>
            <div className="flex justify-center items-center gap-2">
              <CheckOutlined
                className={`rounded-full border border-primary ${
                  activeICP > index
                    ? "bg-light-primary text-primary"
                    : activeICP === index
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
      <AgentCustomBtn
        otherClasses={"!px-4 !py-1"}
        onClick={handleExit}
      >
        Exit
      </AgentCustomBtn>
    </div>
  );
};

export default ICP_Scoring_Navbar;
