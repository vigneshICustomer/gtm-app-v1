import React, { useEffect, useState } from 'react';
import TextAnswer from './TextAnswer';
import VisualAnswer from './VisualAnswer/VisualAnswer';
import Feedback from './Feedback/Feedback';
import { copilotLoadingAtom } from '../../../../store';
import { useRecoilState } from 'recoil';

const AssistantAnswer = ({ chat, isLast, index, length }) => {
    const [loading, setLoading] = useRecoilState(copilotLoadingAtom);
    return (
        <div className={`bg-[white]`}>
            <TextAnswer chat={chat} isLast={isLast} length={length}/>
            <VisualAnswer chat={chat} isLast={isLast} index={index} />
            {!loading &&
            <Feedback chat={chat} index={index}/>
            }
        </div>
    );
};

export default AssistantAnswer;
