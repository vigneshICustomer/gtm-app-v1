import React, { useEffect } from "react";
import { leadGumloopChatArrayAtom, leadGumloopLoadingAtom } from "../../store";

import { useRecoilState, useSetRecoilState } from "recoil";

const LeadComplete = () => {
  const [chatArray, setChatArray] = useRecoilState(leadGumloopChatArrayAtom);
  const setLoading = useSetRecoilState(leadGumloopLoadingAtom);

  useEffect(() => {
    setChatArray((prevChatArray) => {
      const lastAnswer = prevChatArray[prevChatArray.length - 1]?.answer;
      if (
        lastAnswer !== "Test ran successfully. Shall I deploy the workflow?"
      ) {
        return [
          ...prevChatArray,
          {
            answer: "Test ran successfully. Shall I deploy the workflow?",
          },
        ];
      }
      return prevChatArray;
    });
    setLoading(false);
  }, []);

  return <div className="text-white"></div>;
};

export default LeadComplete;
