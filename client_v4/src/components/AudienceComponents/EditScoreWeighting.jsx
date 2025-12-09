import React, { useState } from "react";
import { Card, InputNumber, message } from "antd";
import { PlusOutlined, MinusOutlined } from "@ant-design/icons";
import AgentCustomBtn from "../AgentCustomBtn/AgentCustomBtn";
import { useRecoilValue } from "recoil";
import { selectedSignalsAtom } from "../../store/atoms/EditAudienceAtoms";
import { useNavigate } from "react-router-dom";
import { editAudienceDataTable } from "../../services/audience";

const EditScoreWeighting = ({ audienceId, initialLookalikeContribution }) => {
  const navigate = useNavigate();
  const selectedSignals = useRecoilValue(selectedSignalsAtom);
  const [lookalikeContribution, setLookalikeContribution] = useState(initialLookalikeContribution);
  const [weights, setWeights] = useState(() => {
    const weightMap = {};
    [...selectedSignals.positiveSignals, ...selectedSignals.negativeSignals].forEach(signal => {
      weightMap[signal.name] = signal.weight || 1;
    });
    return weightMap;
  });
  const [isPositiveOpen, setIsPositiveOpen] = useState(true);
  const [isNegativeOpen, setIsNegativeOpen] = useState(true);

  const handleWeightChange = (value, signalName) => {
    if (value === null) return;
    setWeights(prev => ({
      ...prev,
      [signalName]: value
    }));
  };

  const handleUpdate = async () => {
    try {
      // Prepare signals array with weights
      const Signals = [
        ...selectedSignals.positiveSignals.map(signal => ({
          name: signal.name,
          weight: weights[signal.name] || 1
        })),
        ...selectedSignals.negativeSignals.map(signal => ({
          name: signal.name,
          weight: -(weights[signal.name] || 1)
        }))
      ];

      const payload = {
        lookalikecontr: Number(lookalikeContribution),
        audience_id: audienceId,
        signals: Signals
      };

      const response = editAudienceDataTable(payload)

      console.log("Update payload:", payload);
      message.info("Audience update initiated successfully");
      navigate("/audiences");
    } catch (error) {
      message.error("Failed to update audience");
      console.error("Error updating audience:", error);
    }
  };

  const signalItems = [
    { name: "Account Positive Signals", num: selectedSignals.positiveSignals.length, signals: selectedSignals.positiveSignals, isPositive: true },
    { name: "Account Negative Signals", num: selectedSignals.negativeSignals.length, signals: selectedSignals.negativeSignals, isPositive: false }
  ];

  return (
    <Card className="w-full h-full">
      <div className="flex flex-col gap-4 p-4">
        <div className="flex flex-col gap-1">
          <p className="h4_Medium !font-bold text-primary">
            Customize Signal Weights
          </p>
          <p className="text-sm text-secondary">
            Set your weights for each signal & choose how to combine lookalike scores with signal scores.
          </p>
        </div>

        <div className="grid grid-cols-3 items-center gap-4">
          <p className="body_Regular text-character">
            Look-a-like Contribution %
          </p>
          <div className="col-span-2">
            <InputNumber
              className="w-1/2"
              min={0}
              max={100}
              value={lookalikeContribution}
              onChange={setLookalikeContribution}
              formatter={(value) => `${value}%`}
              parser={(value) => value.replace('%', '')}
              step={1}
            />
            <p className="text-sm text-secondary mt-1">
              {lookalikeContribution >= 75 ? "Score will be heavily based on look-a-like matching" :
               lookalikeContribution >= 25 ? "Balanced weight between look-a-like and signal scores" :
               "Score will be primarily based on signals"}
            </p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {signalItems.map(({ name, num, signals, isPositive }, idx) => (
            <div
              key={idx}
              className={`flex flex-col justify-center gap-3 px-2 border-y py-4 ${idx > 0 ? 'mt-4' : ''}`}
            >
              <div className="flex justify-between items-center">
                <p>{name}</p>
                <div className="flex justify-center items-center gap-2">
                  <p>{num} SIGNALS</p>
                  {isPositive ? (
                    isPositiveOpen ? (
                      <MinusOutlined
                        className="cursor-pointer"
                        onClick={() => setIsPositiveOpen(false)}
                      />
                    ) : (
                      <PlusOutlined
                        className="cursor-pointer"
                        onClick={() => setIsPositiveOpen(true)}
                      />
                    )
                  ) : (
                    isNegativeOpen ? (
                      <MinusOutlined
                        className="cursor-pointer"
                        onClick={() => setIsNegativeOpen(false)}
                      />
                    ) : (
                      <PlusOutlined
                        className="cursor-pointer"
                        onClick={() => setIsNegativeOpen(true)}
                      />
                    )
                  )}
                </div>
              </div>
              <div className={`flex flex-col gap-3 ${(isPositive && isPositiveOpen) || (!isPositive && isNegativeOpen) ? '' : 'hidden'}`}>
                {signals.map((signal, id) => (
                  <div
                    key={id}
                    className="grid grid-cols-4 items-center gap-4 w-full"
                    style={{
                      gridTemplateColumns: "1.5fr 0.05fr 0.5fr 1fr",
                    }}
                  >
                    <div className="p-2 border rounded-xl">
                      <div className={`px-3 py-1 rounded-full ${isPositive ? "bg-green-100 text-main-green" : "bg-red-100 text-red-600"} text-[12px] w-fit`}>
                        {signal.name}
                      </div>
                    </div>
                    <p className="text-secondary">at</p>
                    <InputNumber
                      min={1}
                      max={30}
                      value={weights[signal.name] || 1}
                      onChange={(value) => handleWeightChange(value, signal.name)}
                      formatter={(value) => `${value}x`}
                      parser={(value) => value?.replace('x', '')}
                      step={1}
                    />
                    <p className="text-secondary">
                      (up to <span className="font-bold">{((weights[signal.name] || 1)).toFixed(1)}%</span> of signal score)
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-2 mt-4">
          <AgentCustomBtn otherClasses={"!bg-white !text-primary"} onClick={() => navigate("/audiences")}>
            Cancel
          </AgentCustomBtn>
          <AgentCustomBtn onClick={handleUpdate}>
            Update
          </AgentCustomBtn>
        </div>
      </div>
    </Card>
  );
};

export default EditScoreWeighting;
