  import React, { useEffect } from "react";
import Define from "./Define";
import LookAlike from "./LookAlike";
import AccountSignals from "./AccountSignals";
import ScoreWeighting from "./ScoreWeighting";
import { useRecoilState, useRecoilValue, useResetRecoilState } from "recoil";
import { activeICPAtom } from "../../../store";

import {
  selectedIndustryOptionAtom,
  selectedEmployeeRangeAtom,
  selectedCountryOptionAtom,
  selectedRevenueRangeAtom,
  selectedTechnologyOptionAtom,
  selectedAdvancedOptionAtom,
  keywordsAtom,
  modelDataAtom,
  columnsDataAtom,
  queryColumnsAtom,
  selectedRowKeysAtom,
  samCriteriaResultsArrived,
  sqlQueryAtom,
  customerAccountData,
  finalSegmentData,
  selectedSignalsAtom,
  dynamicSagmentNameAtom,
  isLookALikeModelReadyAtom,
  isLookALikeModelRunningAtom,
  isLookALikeModelErrorAtom,
  reltioSelectedSignalsAtom
} from "../../../store/atoms/SegmentAtoms";
import AccountTable from "./AccountTable";
import ICP_Scoring_Navbar from "./ICP_Scoring_Navbar";
import { authUserAtom } from "../../../store/atoms/AuthUserAtoms";

const ICP_Persona_Scoring = () => {
  const [activeICP, setActiveICP] = useRecoilState(activeICPAtom);
  const authUser = useRecoilValue(authUserAtom)

  const resetActiveICP = useResetRecoilState(activeICPAtom);
  const resetSelectedIndustryOption = useResetRecoilState(selectedIndustryOptionAtom);
  const resetSelectedEmployeeRange = useResetRecoilState(selectedEmployeeRangeAtom);
  const resetSelectedCountryOption = useResetRecoilState(selectedCountryOptionAtom);
  const resetSelectedRevenueRange = useResetRecoilState(selectedRevenueRangeAtom);
  const resetSelectedTechnologyOption = useResetRecoilState(selectedTechnologyOptionAtom);
  const resetSelectedAdvancedOption = useResetRecoilState(selectedAdvancedOptionAtom);
  const resetKeywords = useResetRecoilState(keywordsAtom);
  const resetModelData = useResetRecoilState(modelDataAtom);
  const resetColumnsData = useResetRecoilState(columnsDataAtom);
  const resetQueryColumns = useResetRecoilState(queryColumnsAtom);
  const resetSelectedRowKeys = useResetRecoilState(selectedRowKeysAtom);
  const resetSamCriteriaResultsArrives = useResetRecoilState(samCriteriaResultsArrived)
  const resetSQLQueryAtom = useResetRecoilState(sqlQueryAtom)
  const resetCustomerAccountData = useResetRecoilState(customerAccountData)
  const resetFinalSegmentData = useResetRecoilState(finalSegmentData)
  const resetSelectedSignalAtom = useResetRecoilState(authUser?.email.includes('reltio') ? reltioSelectedSignalsAtom : selectedSignalsAtom)
  const resetAudienceName = useResetRecoilState(dynamicSagmentNameAtom)
  const resetIsLookALikeModelReady = useResetRecoilState(isLookALikeModelReadyAtom)
  const resetIsLookALikeModelRunning = useResetRecoilState(isLookALikeModelRunningAtom)
  const resetIsLookALikeModelError = useResetRecoilState(isLookALikeModelErrorAtom)

  const components = [
    <Define />,
    <LookAlike />,
    <AccountSignals />,
    <ScoreWeighting />,
    <AccountTable />,
  ];

  useEffect(() => {
    setActiveICP(0);
  }, []);

  const handleExit = () => {
    resetActiveICP();
    resetSelectedIndustryOption();
    resetSelectedEmployeeRange();
    resetSelectedCountryOption();
    resetSelectedRevenueRange();
    resetSelectedTechnologyOption();
    resetSelectedAdvancedOption();
    resetKeywords();
    resetModelData();
    resetColumnsData();
    resetQueryColumns();
    resetSelectedRowKeys();
    resetSamCriteriaResultsArrives();
    resetSQLQueryAtom();
    resetCustomerAccountData();
    resetFinalSegmentData();
    resetSelectedSignalAtom();
    resetAudienceName();
    resetIsLookALikeModelReady();
    resetIsLookALikeModelRunning();
    resetIsLookALikeModelError();
    // Add any additional logic forexiting the ICP Persona Scoring process
  };

  return (
    <div className="p-4 flex flex-col gap-4 items-center h-[92vh]">
      <ICP_Scoring_Navbar onExit={handleExit} />
      <div className="h-full w-full flex justify-center items-center">
        {components[activeICP]}
      </div>
    </div>
  );
};

export default ICP_Persona_Scoring;
