import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useRecoilValue, useResetRecoilState } from 'recoil';
import { CheckOutlined } from "@ant-design/icons";
import { activeCreateModelStepAtom, isCreateModelAtom, previewColumnsAtom, previewResultsAtom, previewSqlQueryAtom, selectedSourceAtom, showPreviewResultsAtom } from '../../../../store/atoms/ModelAtoms';
import AgentCustomBtn from "../../../AgentCustomBtn/AgentCustomBtn";


const navItems = [
    "Select Source",
    "Define Model",
    "Finalize Model",  
];

const ModelsNavbar = () => {
  const activeCreateModelStep = useRecoilValue(activeCreateModelStepAtom)
  const navigate = useNavigate()

  const activeCreateModelStepReset = useResetRecoilState(activeCreateModelStepAtom)
  const selectedSourceReset = useResetRecoilState(selectedSourceAtom)
  const isCreateModelReset = useResetRecoilState(isCreateModelAtom)
  const showPreviewResultsReset = useResetRecoilState(showPreviewResultsAtom);
  const previewSqlQueryReset = useResetRecoilState(previewSqlQueryAtom)
  const previewResultsReset = useResetRecoilState(previewResultsAtom);
  const previewColumnsReset = useResetRecoilState(previewColumnsAtom);

  const handleExit = () => {
    activeCreateModelStepReset();
    selectedSourceReset();
    isCreateModelReset();
    showPreviewResultsReset();
    previewSqlQueryReset();
    previewResultsReset();
    previewColumnsReset();
    navigate('/settings')
  }

  return (
    <div className="flex justify-between items-center border-b pb-4 bg-white w-[102%] -ml-4 z-50 px-4 pt-1 sticky top-[4.8rem]">
      <p className="body_Regular">New Model</p>
      <div className="flex justify-center items-center gap-4">
        {navItems.map((nav, index) => (
          <React.Fragment key={index}>
            <div className="flex justify-center items-center gap-2">
              <CheckOutlined
                className={`rounded-full border border-primary ${
                    activeCreateModelStep > index
                    ? "bg-light-primary text-primary"
                    : activeCreateModelStep === index
                    ? "bg-primary text-primary"
                    : "bg-white text-white"
                } px-1 py-1 text-[8px]`}
              />
              <p className="text-primary text-center text-[13px]">
                {nav}
              </p>
            </div>
            {index !== navItems?.length-1 && <hr className="w-[15px] border-primary" />}
          </React.Fragment>
        ))}
      </div>
      <AgentCustomBtn otherClasses={"!px-4 !py-1"} onClick={handleExit}>Exit</AgentCustomBtn>
    </div>
  );
}

export default ModelsNavbar;
