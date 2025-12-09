import React, { useEffect } from "react";
import { progGumloopChatArrayAtom, progGumloopLoadingAtom } from "../../store";

import { useRecoilState, useSetRecoilState } from "recoil";

const ProgComplete = () => {
  const [chatArray, setChatArray] = useRecoilState(progGumloopChatArrayAtom);
  const setLoading = useSetRecoilState(progGumloopLoadingAtom);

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

export default ProgComplete;