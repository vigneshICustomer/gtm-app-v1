import React from 'react';
import { useRecoilValue } from 'recoil';
import { copilotChatArrayAtom } from '../../../store/index.js';
import AssistantQuestion from './AssistantQuestion/AssistantQuestion.jsx';
import AssistantAnswer from './AssistantAnswer/AssistantAnswer.jsx';

const AssistantChatWindow = () => {
    const chatArray = useRecoilValue(copilotChatArrayAtom);

    return (
        <div className='flex flex-col w-full pt-2 overflow-y-auto'>
            {chatArray.map((chat, index) => (
                <div key={index} className='flex flex-col'>
                    {chat?.question && <AssistantQuestion chat={chat} />}
                    <AssistantAnswer
                        chat={chat}
                        isLast={index === chatArray.length - 1}
                        index={index}
                        length = {chatArray.length}
                    />
                </div>
            ))}
        </div>
    );
};

export default AssistantChatWindow;
