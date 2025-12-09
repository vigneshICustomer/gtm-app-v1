import React from "react";

import { PlusCircleOutlined, ArrowUpOutlined } from "@ant-design/icons";
import { Input } from "antd";

import {
  copilotRowsAtom,
  copilotInputFilledAtom,
  copilotQuestionAtom,
  toastChatArrayAtom,
  toastLoadingAtom,
  toastQuestionAtom
} from "../../store";
import { useRecoilState } from "recoil";


const { TextArea } = Input;

const InputBoxSidenav = () => {
  const [rows, setRows] = useRecoilState(copilotRowsAtom);
  const [inputFilled, setInputFilled] = useRecoilState(copilotInputFilledAtom);
  const [question, setQuestion] = useRecoilState(toastQuestionAtom);
  const [chatArray, setChatArray] = useRecoilState(toastChatArrayAtom);
  const [loading, setLoading] = useRecoilState(toastLoadingAtom);

  const handleInputChange = (e) => {
    if (e.target.value.trim() === "") {
      setInputFilled(false);
    } else {
      setInputFilled(true);
    }
    const lines = e.target.value.split("\n").length;
    const newRows = Math.min(lines, 5);
    setRows(newRows || 1);
    setQuestion(e.target.value);
  };
  const handleSend = () => {
    console.log(question);
    if (question.toLowerCase().includes("win customers back")) {
      setLoading(false);
      setChatArray([...chatArray, {
          question: question,
          answer: "Tell me a bit more about who you want to target and what you'd like them to do?",
      }]);
    }
    else if (question.toLowerCase().includes("re-engage customers")) {
      setLoading(false);
      setChatArray([...chatArray, {
          question: question,
          answer: "Generating. Please feel free to continue refining with me or click on the Segment tags to modify the suggested segments.",
      }]);
    }
    else if (question.toLowerCase().includes("30 days in our")) {
      setLoading(false);
      setChatArray([...chatArray, {
          question: question,
          answer: "Generating. Please feel free to continue refining with me or click on the Segment tags to modify the suggested segments.",
      }]);
    }
    setQuestion(null)    
  };
  const handlePressEnter = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };
  return (
    <div className="flex items-center w-full bottom-[5%]">
      <div className="border border-[#2966BC] bg-[#2966BC] p-1">
        <div
          className={`border border-[#2966BC] px-1 flex justify-between items-center`}
        >
          <div className="flex gap-2 justify-center items-center">
            <PlusCircleOutlined
              style={{ fontSize: "12px", cursor: "not-allowed", color: "white" }}
            />
            <TextArea
              autoSize={{ minRows: 1, maxRows: 5 }}
              value={question}
              rows={rows}
              onChange={handleInputChange}
              onPressEnter={handlePressEnter}
              placeholder="Message CoPilot"
              className={`text-[12px] w-[90%] laterTextArea`}
              autoFocus
            />
          </div>
          <div className="flex justify-center items-center gap-5 ml-1 mt-0.5">
            <div
              className={`flex justify-center items-center gap-2 border-2 rounded-2xl p-1 ${
                inputFilled
                  ? "bg-[#8EA9D0] cursor-pointer"
                  : "bg-white cursor-not-allowed"
              }`}
              onClick={handleSend}
            >
              <ArrowUpOutlined
                style={{ color: inputFilled ? "white" : "black", fontSize: "10px" }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InputBoxSidenav;
