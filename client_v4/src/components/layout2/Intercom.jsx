import React from 'react';
import Intercom from '@intercom/messenger-js-sdk';
import { useRecoilValue } from 'recoil';
import { authUserAtom } from '../../store/atoms/AuthUserAtoms';

export default function Component() {
    const authUser = useRecoilValue(authUserAtom)
  Intercom({
    app_id: 'zd3i117i',
    user_id: authUser.user_id, // IMPORTANT: Replace "user.id" with the variable you use to capture the user's ID
    name: authUser.name, // IMPORTANT: Replace "user.name" with the variable you use to capture the user's name
    email: authUser.email, // IMPORTANT: Replace "user.email" with the variable you use to capture the user's email
    user_hash: authUser.intercom_hash
    // created_at: authUser.createdAt, // IMPORTANT: Replace "user.createdAt" with the variable you use to capture the user's sign-up date in a Unix timestamp (in seconds) e.g. 1704067200
  });

//   return <div></div>
}