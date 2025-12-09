import { Collapse, Progress, Spin, Button } from "antd";
import React, { useState, useEffect } from "react";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import { useRecoilValue } from "recoil";
import {
  isLookALikeModelErrorAtom,
  isLookALikeModelReadyAtom,
  isLookALikeModelRunningAtom,
} from "../../../store";

const phrases = [
  "Preparing your data for a perfect match…",
  "Searching for your data's doppelgängers…",
  "Scanning through the digital world for look-alikes…",
  "Analyzing patterns… Picking up similar signals…",
  "Looking for a perfect match… Almost there!",
  "We're getting closer… Connecting the dots…",
  "Combining insights to find your digital twin…",
  "Searching through the mirror of data…",
  "Uncovering hidden similarities, one match at a time…",
  "Just a moment… Finalizing the best look-alikes…",
  "Almost done… We're finding your top matches…",
  "Data on a mission: Identifying the closest match…",
  "Your look-alike is coming into view…",
  "Refining the list… Pinpointing the best matches…",
  "Success! We've found your closest data doubles.",
];

export default function LookAlikeTimelineLoader({ className }) {
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const isModelRunning = useRecoilValue(isLookALikeModelRunningAtom);
  const isModelError = useRecoilValue(isLookALikeModelErrorAtom);
  const isModelReady = useRecoilValue(isLookALikeModelReadyAtom);

  useEffect(() => {
    if (isModelRunning || currentPhraseIndex < phrases.length - 1) {
      const timer = setTimeout(() => {
        if (currentPhraseIndex < phrases.length - 1) {
          setCurrentPhraseIndex((prevIndex) => prevIndex + 1);
        }
        // Calculate progress, but cap it at 99% while isModelRunning is true
        const newProgress = ((currentPhraseIndex + 1) / phrases.length) * 100;
        setProgress(isModelRunning ? Math.min(newProgress, 92) : newProgress);
      }, 2000); // Change phrase every 2 seconds

      return () => clearTimeout(timer);
    }
  }, [currentPhraseIndex, isModelRunning]);

  useEffect(() => {
    if (!isModelRunning) {
      setCurrentPhraseIndex(phrases.length - 1);
      setProgress(100);
    }
  }, [isModelRunning]);

  return (
    <Collapse
      className={className}
      items={[
        {
          key: "1",
          label: isModelError.error && !isModelReady && !isModelRunning ? (
            <div className="flex justify-between items-center">
              <p className="h2_Medium !font-bold text-red-500">
                Look-alike process failed, Click here for more details
              </p>
              <Button
                variant="outlined"
                color="danger"
                onClick={() => console.log("Retrying")}
              >
                Retry
              </Button>
            </div>
          ) : isModelReady ?
          <div className="flex items-center gap-2">
            <span className="h2_Medium !font-bold text-primary">
                Look-alike process completed successfully
              </span>
              <FaCheckCircle className="text-primary" />
          </div> : (
            <>
              <p className="h2_Medium !font-bold text-primary">
                We are processing look-alike models, which may take a moment. In
                the meantime, please select your preferred signals.
              </p>
              {/* <p>Please do not refresh the window</p> */}
              <div className="flex gap-2">
                <Progress
                  percent={progress}
                  showInfo={false}
                  className="w-full"
                  strokeColor={"#2966bc"}
                />
                <Spin />
              </div>
            </>
          ),
          children: (
            <div className="space-y-4 mt-6">
              {isModelError.error ? (
                <div className="flex items-center gap-2">
                  <FaTimesCircle className="flex-shrink-0 h-6 w-6 text-red-500" />
                  <span className="text-sm text-gray-500">
                    {isModelError.message}
                  </span>
                </div>
              ) : (
                phrases.map((phrase, index) => (
                  <div
                    key={index}
                    className={`flex items-start space-x-3 transition-all duration-500 ease-in-out ${
                      index <= currentPhraseIndex
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-4"
                    }`}
                  >
                    <FaCheckCircle
                      className={`flex-shrink-0 h-6 w-6 ${
                        index < currentPhraseIndex
                          ? "text-primary"
                          : index === currentPhraseIndex &&
                            index !== phrases.length - 1
                          ? "text-primary animate-pulse"
                          : index === phrases.length - 1 && isModelRunning
                          ? "text-gray-300"
                          : index === phrases.length - 1 && !isModelRunning
                          ? "text-primary"
                          : "text-gray-300"
                      }`}
                    />
                    <span
                      className={`text-sm ${
                        index < currentPhraseIndex
                          ? "text-gray-600"
                          : index === currentPhraseIndex
                          ? "text-gray-600"
                          : index === phrases.length - 1
                          ? "text-gray-600"
                          : "text-gray-400"
                      }`}
                    >
                      {phrase}
                    </span>
                  </div>
                ))
              )}
            </div>
          ),
        },
      ]}
    />
  );
}
