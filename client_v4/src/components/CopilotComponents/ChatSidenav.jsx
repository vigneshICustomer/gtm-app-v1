import React from 'react'

import ChatWindow from './ChatWindow.jsx';
import InputBox from './InputBox.jsx';

import { useRecoilValue } from 'recoil';
import { extendedChatAtom } from '../../store/index.js';
import ExtendedChat from './ExtendedChat.jsx';
import ChatWindowSidenav from './ChatWindowSidenav.jsx';

const Copilot = () => {
  const extendedChat = useRecoilValue(extendedChatAtom)
  return (
    <div className='flex flex-col h-[90vh] w-full p-2'>
        <>
          <ChatWindowSidenav />
        </>
    </div>
  )
}

export default Copilot