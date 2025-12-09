import { InputNumber } from "antd";
import React, { useState } from "react";
import PersonaBlocks from "./PersonaBlocks";
import { useSetRecoilState } from "recoil";
import { workflowDataAtom } from "../store/atoms/ChampionTrackingAtoms";

const SetVariableRenderer = () => {
  const [maxLeads, setMaxLeads] = useState(10);
  const setWorkflowData = useSetRecoilState(workflowDataAtom)
  const onChange = (value) => {
    // console.log("changed", value);
    setMaxLeads(value);
    setWorkflowData(prevWorkflowData => ({
      ...prevWorkflowData,
      set_variable: {
        ...prevWorkflowData?.set_variable,
        max_leads_count: value
      }
    }))
  };
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <p>Max Leads per Account:</p>
        <InputNumber
          min={1}
          max={100}
          value={maxLeads}
          onChange={onChange}
          className="nopan nodrag"
        />
      </div>
      <hr />
      <PersonaBlocks />
    </div>
  );
};

export default SetVariableRenderer;
