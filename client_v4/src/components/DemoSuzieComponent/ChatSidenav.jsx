import React from 'react'

import ChatWindow from './ChatWindow.js';
import InputBox from './InputBox.js';

import { useRecoilValue } from 'recoil';
import { extendedChatAtom } from '../../store/index.js';
import ExtendedChat from './ExtendedChat.js';
import ChatWindowSidenav from './ChatWindowSidenav.js';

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