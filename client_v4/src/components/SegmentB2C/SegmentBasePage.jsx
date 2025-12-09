import React from "react";
import AgentCustomBtn from "../AgentCustomBtn/AgentCustomBtn";
import { PlusOutlined } from "@ant-design/icons"
import SegmentHelper from "./SegmentHelper";
import { useRecoilValue, useSetRecoilState } from "recoil";
import { baseActiveAtom, segmentsAtom } from "../../store/atoms/ChampionTrackingAtoms";

const SegmentBasePage = () => {
  const setBaseActive = useSetRecoilState(baseActiveAtom)
  const segments = useRecoilValue(segmentsAtom)
  const handleAddSegment = () => {
    setBaseActive(1)
  }
  return (
    <div className="flex flex-col gap-8 justify-center">
      <div className="flex items-center gap-2 w-full justify-between">
        <div className="flex flex-col gap-2 justify-center">
          <p className="h5_Regular text-character">Segments</p>
          <p className="text-sm text-secondary">
            Define Segments in a prioritized list. Users will only fall into one
            Segment.
          </p>
        </div>
        <AgentCustomBtn otherClasses={"flex items-center gap-2 !py-1 !px-2"} onClick={handleAddSegment}>
          <PlusOutlined />
          <p className="body_Regular">Add Segment</p>
        </AgentCustomBtn>
      </div>
      <div className="flex flex-col gap-3 justify-center">
        <p className="body_Regular text-secondary">Highest Priority</p>
        {segments?.map(({ name, des }, index) => (
          <SegmentHelper name={name} des={des} key={index} />
        ))}
        <p className="body_Regular text-secondary">Lowest Priority</p>
      </div>
    </div>
  );
};

export default SegmentBasePage;
