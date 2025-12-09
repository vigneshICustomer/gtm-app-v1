import { atom } from "recoil";

const activeTabAtom = atom({
    key: "activeTab",
    default: 1
})

const dropAtom = atom({
    key: "drop",
    default: "Month"
})

const channelDropAtom = atom({
    key: "channelDropAtom",
    default: "Channels"
})

const dashboardTabAtom = atom({
    key: "dashboardTabAtom",
    default: 0
})

const b2cAtom = atom({
    key: "b2c",
    default: true
})

export {
    activeTabAtom,
    dropAtom,
    dashboardTabAtom,
    channelDropAtom,
    b2cAtom
}