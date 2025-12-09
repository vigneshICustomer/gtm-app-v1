import React, { useEffect } from "react";
import { enrichGumloopChatArrayAtom, enrichGumloopLoadingAtom } from "../../store";

import { useRecoilState, useSetRecoilState } from "recoil";

const EnrichmentComplete = () => {
  const [chatArray, setChatArray] = useRecoilState(enrichGumloopChatArrayAtom);
  const setLoading = useSetRecoilState(enrichGumloopLoadingAtom);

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

export default EnrichmentComplete;
