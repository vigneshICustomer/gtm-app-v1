import React from "react";
import company from "../../../assets/images/company.png";
import { UserOutlined } from "@ant-design/icons";
import { activeEnrichTemplateAtom, entityAtom } from "../../../store";
import { useSetRecoilState } from "recoil";

const SelectEntity = ({ templateId }) => {
  const setEntity = useSetRecoilState(entityAtom);
  const setActiveEnrichTemplate = useSetRecoilState(activeEnrichTemplateAtom);

  const handleClick = async (ent) => {
    setEntity(ent);
    setActiveEnrichTemplate(1);
  };

  return (
    <div className="flex justify-center items-center gap-10">
      <div className="flex flex-col justify-center items-center gap-2">
        <UserOutlined
          className="text-[7rem] text-white rounded-full bg-primary p-6 cursor-pointer"
          onClick={() => handleClick("Contact")}
        />
        <p className="h3_Medium text-primary">People</p>
      </div>
      <div className="flex flex-col justify-center items-center gap-2">
        <div
          className="flex justify-center items-center rounded-full bg-primary p-6 cursor-pointer"
          onClick={() => handleClick("Account")}
        >
          <img src={company} alt="company" width={115} className="" />
        </div>
        <p className="h3_Medium text-primary">Company</p>
      </div>
    </div>
  );
};

export default SelectEntity;
