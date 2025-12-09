import React, { useState, useEffect } from "react";
import { Card, Steps } from "antd";
import EditSignals from "./EditSignals";
import EditScoreWeighting from "./EditScoreWeighting";
import { useRecoilState } from "recoil";
import { selectedSignalsAtom } from "../../store/atoms/EditAudienceAtoms";

const { Step } = Steps;

const EditDefine = ({ audienceData }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedSignals, setSelectedSignals] = useRecoilState(selectedSignalsAtom);

  // Initialize signals from audience data
  useEffect(() => {
    // console.log({state});
    if (audienceData?.signalInfo) {
      const positiveSignals = [];
      const negativeSignals = [];

      audienceData.signalInfo.forEach(signal => {
        const weight = parseInt(signal.weight);
        if (weight > 0) {
          positiveSignals.push({ name: signal.name, weight });
        } else {
          negativeSignals.push({ name: signal.name, weight: Math.abs(weight) });
        }
      });

      setSelectedSignals({ positiveSignals, negativeSignals });
    }
  }, [audienceData]);

  const steps = [
    {
      title: "Edit Signals",
      content: <EditSignals />
    },
    {
      title: "Score Weighting",
      content: <EditScoreWeighting 
        audienceId={audienceData?.key}
        initialLookalikeContribution={parseInt(audienceData?.lookALikeContribution) || 50}
      />
    }
  ];

  return (
    <Card className="w-full h-full">
      <div className="flex flex-col h-full">
        <div className="mb-6">
          <h2 className="h4_Medium !font-bold text-primary">Edit Audience Definition</h2>
          <p className="text-sm text-secondary mb-4">
            Modify your audience signals and scoring weights
          </p>
          <Steps current={currentStep} onChange={setCurrentStep}>
            {steps.map(item => (
              <Step key={item.title} title={item.title} />
            ))}
          </Steps>
        </div>
        <div className="flex-grow">
          {steps[currentStep].content}
        </div>
      </div>
    </Card>
  );
};

export default EditDefine;
