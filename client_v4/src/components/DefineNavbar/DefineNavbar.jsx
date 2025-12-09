import React from "react";
import undo from "../../assets/images/undo.png";
import redo from "../../assets/images/redo.png";
import {
  BarChartOutlined,
  TeamOutlined,
  EditOutlined,
  CheckOutlined,
  CloseOutlined,
} from "@ant-design/icons";
import AgentCustomBtn from "../AgentCustomBtn/AgentCustomBtn";
import { useRecoilValue, useRecoilState } from "recoil";
import { 
  newSegmentNameAtom,
  segementFilterCountLoadingAtom,
  selectedAudienceAtom
} from "../../store";
import { Input, Spin } from "antd";

const DefineNavbar = ({ matchedQueryDataCount, onPreviewResults, isPreviewLoading }) => {
  const generateDefaultName = () => {
    const now = new Date();
    const date = now.toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).replace(/\//g, '');
    
    const time = now.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).replace(/:/g, '');
    
    return `segment_${date}_${time}`;
  };

  const [isEditing, setIsEditing] = React.useState(false);
  const [name, setName] = React.useState(generateDefaultName());
  const [newSegmentName, setSegmentName] = useRecoilState(newSegmentNameAtom);
  const [countIsLoading, setCountIsLoading] = useRecoilState(segementFilterCountLoadingAtom);
  const selectedObject = useRecoilValue(selectedAudienceAtom);

  React.useEffect(() => {
    if (!name) {
      console.log("Generating default name");
      const defaultName = generateDefaultName();
      setName(defaultName);
      setSegmentName(defaultName);
    }
    console.log("Generating default name");
    setSegmentName(name);

  }, []);

  function segmentNameChangeHandler(e) {
    setSegmentName(e.target.value);
  }

  function saveNewSegmentNameHandler() {
    setName(newSegmentName);
    setIsEditing(false);
  }

  function cancelEditHandler() {
    setIsEditing(false);
    setSegmentName(name);
  }

  function editHandler() {
    setIsEditing(true);
    setSegmentName(name);
  }

  return (
    <div className="px-32 py-4 bg-gray-100 w-[102%] -ml-4 -mt-4 z-50 sticky top-36">
      <div className="flex justify-between items-center">
        <div className="flex">
          {isEditing ? (
            <>
              <Input
                value={newSegmentName}
                onChange={segmentNameChangeHandler}
                style={{ marginRight: "8px" }}
              />
              <CheckOutlined
                style={{ color: "green", cursor: "pointer", marginRight: "8px" }}
                onClick={saveNewSegmentNameHandler}
              />
              <CloseOutlined
                style={{ color: "red", cursor: "pointer" }}
                onClick={cancelEditHandler}
              />
            </>
          ) : (
            <>
              <b className="cursor-pointer" style={{ marginRight: "8px" }}>
                {name}
              </b>
              <EditOutlined style={{ cursor: "pointer" }} onClick={editHandler} />
            </>
          )}
        </div>
        <div className="flex items-center gap-24">
          {selectedObject.type === "Audience" && <div className="flex items-center gap-1">
            <TeamOutlined />
            <p className="body_Regular">
              Size:{" "}
              {countIsLoading ? (
                <Spin />
              ) : (
                <span className="font-bold">
                  {matchedQueryDataCount ? parseInt(matchedQueryDataCount) : ""}
                </span>
              )}
            </p>
          </div>}
          {selectedObject.type !== "Audience" &&
            <AgentCustomBtn
              otherClasses={"flex items-center gap-2"}
              onClick={onPreviewResults}
              disabled={isPreviewLoading}
            >
              {isPreviewLoading ? (
                <>
                  <Spin size="small" />
                  <p className="body_Regular">Loading...</p>
                </>
              ) : (
                <>
                  <BarChartOutlined />
                  <p className="body_Regular">Preview Results</p>
                </>
              )}
            </AgentCustomBtn>
          }
        </div>
      </div>
    </div>
  );
};

export default DefineNavbar;
