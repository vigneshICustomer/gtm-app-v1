import { atom, selector } from "recoil";

const authUserAtom = atom({
    key: "authUser",
    default: null
})

const loginToken = atom({
    key: "loginToken", 
    default: null
})

const getAuthToken = selector({
    key: 'getAuthToken',
    get: ({get}) => {
        return get(loginToken);
    },
});

export {
   authUserAtom,
   loginToken,
   getAuthToken
}
