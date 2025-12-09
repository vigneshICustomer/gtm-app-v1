import React, { useState, useEffect } from "react";
import { Card, Select, Progress, InputNumber, Spin, Divider, message } from "antd";

import { PlusOutlined, CloseOutlined, MinusOutlined, LoadingOutlined } from "@ant-design/icons";
import piedpiper from "../../../assets/images/piedpiper.png";

import "./ScoreWeighting.css";
import AgentCustomBtn from "../../AgentCustomBtn/AgentCustomBtn";
import { useRecoilState, useRecoilValue, useSetRecoilState, useResetRecoilState } from "recoil";
import { activeICPAtom, customerAccountData, finalSegmentData, sqlQueryAtom, selectedSignalsAtom, dynamicSagmentNameAtom, lookAlikeResultsAtom, selectedIndustryOptionAtom, selectedEmployeeRangeAtom, selectedCountryOptionAtom, selectedRevenueRangeAtom, selectedTechnologyOptionAtom, selectedAdvancedOptionAtom, keywordsAtom, modelDataAtom, columnsDataAtom, queryColumnsAtom, selectedRowKeysAtom, samCriteriaResultsArrived, isLookALikeModelReadyAtom, isLookALikeModelRunningAtom, isLookALikeModelErrorAtom, selectedSubIndustryOptionAtom, reltioSelectedSignalsAtom } from "../../../store";
import DebounceSelect from "./DebounceSelect";
import { processLookALike, saveAudienceCreateTable } from "../../../services/audience";
import LoaderComponent from "../../LoaderComponent";
import { authUserAtom } from "../../../store/atoms/AuthUserAtoms";
import { useNavigate } from "react-router-dom";
import LookAlikeFeatures from "./LookAlikeFeatures";

const { Option } = Select;

const MAX_SIGNALS = 20;

const ScoreWeighting = () => {
  const navigate = useNavigate()
  const setActiveICP = useSetRecoilState(activeICPAtom)
  const authUser = useRecoilValue(authUserAtom)
  const [selectedSignals, setSelectedSignals] = useRecoilState(authUser?.email.includes('reltio') ? reltioSelectedSignalsAtom : selectedSignalsAtom);
  const [selectedOption, setSelectedOption] = useState(50);
  const [overallScore, setOverallScore] = useState(88);
  const [similarityScore, setSimilarityScore] = useState(80);
  const [signalScore, setSignalScore] = useState(88);
  const [selectedAccount, setSelectedAccount] = useState({}) 
  const [finalAccountsData, setFinalAccountsData] = useRecoilState(finalSegmentData)
  const [value, setValue] = useState(null);
  const sqlQuery = useRecoilValue(sqlQueryAtom)
  const selectedData = useRecoilValue(customerAccountData)
  const [isLoading, setIsLoading] = useState(false)
  const newChatName = useRecoilValue(dynamicSagmentNameAtom)
  const lookAlikeResults = useRecoilValue(lookAlikeResultsAtom)
  const selectedIndustryOption = useRecoilValue(selectedIndustryOptionAtom)
  const selectedSubIndustryOption = useRecoilValue(selectedSubIndustryOptionAtom)
  const selectedCountryOption = useRecoilValue(selectedCountryOptionAtom)
  const selectedEmployeeRange = useRecoilValue(selectedEmployeeRangeAtom)
  const selectedRevenueRange = useRecoilValue(selectedRevenueRangeAtom)
  const selectedTechnologyOption = useRecoilValue(selectedTechnologyOptionAtom)
  const selectedAdvancedOption = useRecoilValue(selectedAdvancedOptionAtom)
  const keywords = useRecoilValue(keywordsAtom)

  useEffect(() => {
    if (selectedOption >= 75) {
      setOverallScore(100)
    } else if (selectedOption >= 25) {
      setOverallScore(94)
    } else {
      setOverallScore(88)
    }
  }, [selectedOption])

  const [isPositiveOpen, setIsPositiveOpen] = useState(false);
  const [isNegativeOpen, setIsNegativeOpen] = useState(false);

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
  };

  const signalItems = [
    { name: "Account Positive Signals", num: selectedSignals.positiveSignals.length },
    { name: "Account Negative Signals", num: selectedSignals.negativeSignals.length },
  ];

  const handleWeightChange = (value, signalName, isNegative) => {
    if (value === null) return;

    setSelectedSignals(prevSignals => {
      const newSignals = { ...prevSignals };
      const signalArray = isNegative ? 'negativeSignals' : 'positiveSignals';
      const signalIndex = newSignals[signalArray].findIndex(s => s.name === signalName);
      
      if (signalIndex !== -1) {
        newSignals[signalArray] = [...newSignals[signalArray]];
        newSignals[signalArray][signalIndex] = {
          ...newSignals[signalArray][signalIndex],
          weight: value
        };
      }
      
      return newSignals;
    });
  };

  async function fetchUserList(username, finalAccountsData) {
    await new Promise(resolve => setTimeout(resolve, 100));
    return finalAccountsData.map(account => ({
      label: `${account.account_name}`,
      value: account.key,
    }));
  }

  const onSave = async () => {
    // Get all filter data
    const filterData = {
      inclusion: {
        industry_categories: selectedIndustryOption,
        subindustries: selectedSubIndustryOption,
        countries: selectedCountryOption,
        job_type: keywords.map((keyword) => keyword.value),
        employee_range: selectedEmployeeRange,
        revenue_range: selectedRevenueRange,
        technologies: selectedTechnologyOption,
        signals: selectedAdvancedOption,
      }
    };

    // Prepare signal weights for API
    const signalWeights = [
      ...selectedSignals.positiveSignals.map(signal => ({
        name: signal.name,
        weight: signal.weight || 1
      })),
      ...selectedSignals.negativeSignals.map(signal => ({
        name: signal.name,
        weight: -(signal.weight || 1) // Negate weights for negative signals
      }))
    ];

    // const response = saveAudienceCreateTable({ 
    //   audience_name: newChatName, 
    //   email: authUser?.email,
    //   organisation_id: authUser?.organisation_id,
    //   accounts: lookAlikeResults,
    //   signal_weight: signalWeights,
    //   lookalike_contribution: selectedOption,
    //   size: lookAlikeResults.length,
    //   filter_data: filterData
    // });
    const response = { status: 200, data: {message: "Mocked Flow"}}
    console.log(response)
    handleExit();
    message.success("We're processing your request and it may take some time. Rest assured, we will notify you via email.");
    navigate("/audiences", { state: { selectedView: "audiences" } });
  };

  useEffect(() => {
    if(lookAlikeResults.length > 0){
      setSelectedAccount(lookAlikeResults[0])
    }
  }, []);

  const totalSignals = selectedSignals.positiveSignals.length + selectedSignals.negativeSignals.length;

  return (
    <>
    {isLoading ? <LoaderComponent/> : (
      <Card className="w-3/4 bg-gray-200 scoreCard relative">
        <div className="flex gap-0.5 border shadow-md h-[calc(100vh-200px)]">
          <div className="w-2/3 bg-white p-2 flex flex-col gap-4 overflow-hidden">
            <div className="flex flex-col gap-1 p-2">
              <p className="h4_Medium !font-bold text-primary">
                Customize Signal Weights
              </p>
              <p className="text-sm text-secondary">
                Set your weights for each signal & choose how to combine lookalike
                scores with signal scores.
              </p>
            </div>
            <div className="grid grid-cols-3 items-center gap-4 px-5">
              <p className="body_Regular text-character">
                Look-a-like Contribution %
              </p>
              <div className="col-span-2">
                <InputNumber
                  className="w-1/2"
                  min={0}
                  max={100}
                  value={selectedOption}
                  onChange={(value) => setSelectedOption(value)}
                  formatter={(value) => `${value}%`}
                  parser={(value) => value.replace('%', '')}
                  step={1}
                />
                <p className="text-sm text-secondary mt-1">
                  {selectedOption >= 75 ? "Score will be heavily based on look-a-like matching" :
                   selectedOption >= 25 ? "Balanced weight between look-a-like and signal scores" :
                   "Score will be primarily based on signals"}
                </p>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto px-4">
              {signalItems.map(({ name, num }, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col justify-center gap-3 px-2 border-y ${
                    idx === 0 ? "py-4" : "py-5"
                  }`}
                >
                  <div
                    className={`flex justify-between items-center ${
                      idx === 0 ? "-mb-1" : ""
                    }`}
                  >
                    <p>{name}</p>
                    <div className="flex justify-center items-center gap-2">
                      <p>{num} SIGNALS</p>
                      {idx === 0 ? (
                        isPositiveOpen ? (
                          <MinusOutlined
                            className="mb-1 cursor-pointer"
                            onClick={() => setIsPositiveOpen(!isPositiveOpen)}
                          />
                        ) : (
                          <PlusOutlined
                            className="mb-1 cursor-pointer"
                            onClick={() => setIsPositiveOpen(!isPositiveOpen)}
                          />
                        )
                      ) : (
                        isNegativeOpen ? (
                          <MinusOutlined
                            className="mb-1 cursor-pointer"
                            onClick={() => setIsNegativeOpen(!isNegativeOpen)}
                          />
                        ) : (
                          <PlusOutlined
                            className="mb-1 cursor-pointer"
                            onClick={() => setIsNegativeOpen(!isNegativeOpen)}
                          />
                        )
                      )}
                    </div>
                  </div>
                  <div
                    className={`flex flex-col gap-3 item-children ${
                      idx === 0 ? (isPositiveOpen ? "open" : "") : (isNegativeOpen ? "open" : "")
                    }`}
                  >
                    {(idx === 0 ? selectedSignals.positiveSignals : selectedSignals.negativeSignals).map((signal, id) => (
                      <div
                        key={id}
                        className="grid grid-cols-4 items-center gap-4 w-full"
                        style={{
                          gridTemplateColumns: "1.5fr 0.05fr 0.5fr 1fr",
                        }}
                      >
                        <div className="p-2 border rounded-xl">
                          <div className={`px-3 py-1 rounded-full ${idx === 0 ? "bg-green-100 text-main-green" : "bg-red-100 text-red-600"} text-[12px] w-fit`}>
                            {signal.name}
                          </div>
                        </div>
                        <p className="text-secondary">at</p>
                        <InputNumber
                          min={1}
                          max={30}
                          value={signal.weight || 1}
                          onChange={(value) => handleWeightChange(value, signal.name, idx === 1)}
                          formatter={(value) => `${value}x`}
                          parser={(value) => value?.replace('x', '')}
                          step={1}
                        />
                        <p className="text-secondary">
                          (up to <span className="font-bold">{((signal.weight || 1)).toFixed(1)}%</span> of
                          signal score)
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            {totalSignals > MAX_SIGNALS && (
              <div className="text-red-500 text-center mt-2">
                Maximum of {MAX_SIGNALS} signals reached.
              </div>
            )}
            <div className="w-full mt-4 flex justify-between">
              <AgentCustomBtn otherClasses={"!bg-white !text-primary"} onClick={() => setActiveICP(2)}>
                Back
              </AgentCustomBtn>
              <AgentCustomBtn onClick={() => onSave()}>
                Save
              </AgentCustomBtn>
            </div>
          </div>
          <div className="w-1/3 bg-white flex flex-col overflow-hidden">
            <div className="flex flex-col gap-2 border-b border-gray-300 p-4">
              <p className="body_Regular text-secondary">PREVIEW SIMILARITY SCORE FOR...</p>
              <Select
                showSearch
                style={{ width: '100%' }}
                value={selectedAccount.account_identifier}
                placeholder="Search to Select"
                optionFilterProp="label"
                filterSort={(optionA, optionB) =>
                  optionA.prediction_probability - optionB.prediction_probability
                }
                onChange={(val) => {
                  const selected = lookAlikeResults.filter(acc => acc.account_identifier === val)[0]
                  setSelectedAccount(selected)
                }}
                options={lookAlikeResults.map(acc => ({
                  label: acc.account_identifier,
                  value: acc.account_identifier
                }))}
              />
            </div>
            <div className="flex flex-col gap-4 p-4 overflow-y-auto flex-1">
              <p className="body_Regular text-secondary">SCORE BREAKDOWN</p>
              
              {selectedAccount && 
                <div className="flex flex-col gap-2">
                  <div className="flex flex-col gap-3 rounded-md bg-even-light-primary px-3 py-2">
                    <div className="flex justify-between items-center">
                      <p className="font-bold text-primary">Similarity Score</p>
                      <Progress
                        size={[80]}
                        strokeColor={"#2966BC"}
                        strokeLinecap="2"
                        type="circle"
                        percent={Number(selectedAccount.prediction_probability).toFixed(1)}
                        format={() => (
                          <div className="text-primary">
                            {Number(selectedAccount.prediction_probability).toFixed(1) 
                              ? Number(selectedAccount.prediction_probability).toFixed(1) 
                              : <span className="text-sm">In Progress</span>}
                          </div>
                        )}
                        showInfo={true}
                      />
                    </div>
                    {lookAlikeResults
                      .filter(acc => acc.account_identifier === selectedAccount.account_identifier)
                      .map((x, idx) => (
                        <LookAlikeFeatures key={idx} lookAlikeResult={x} />
                      ))}
                  </div>

                  <div className="flex flex-col gap-3 rounded-md bg-even-light-primary px-3 py-2">
                    <div className="flex justify-between items-center">
                      <p className="font-bold text-primary">Signal Score & Overall Score</p>
                      <Progress
                        size={[80]}
                        strokeColor={"#2966BC"}
                        strokeLinecap="2"
                        type="circle"
                        percent={0}
                        format={() => (
                          <div className="text-primary">
                            <span className="text-sm">In Progress</span>
                          </div>
                        )}
                        showInfo={true}
                      />
                    </div>
                  </div>
                </div>
              }
              <p className="text-primary text-xs mt-2">
                Note: The In-Progress scores will be calculated on proceeding to the further steps after you confirm with Signal Weights
              </p>
            </div>
          </div>
        </div>
      </Card>
    )}
    </>
  );
};

export default ScoreWeighting;
