import { atom } from "recoil";

const championEmailListAtom = atom({
    key: "championEmailList",
    default: []
})

const championFocusNodeIdAtom = atom({
    key: "championFocusNodeId",
    default: null
})

const championTrackingDataAtom = atom({
    key: "championTrackingData",
    default: null
})

const EmailListIndexAtom = atom({
    key: "EmailListIndex",
    default: -1
})

const workflowDataAtom = atom({
    key: "workflowData",
    default: {
        id: "",
        schedule_config: {
            type: "interval",
            hour: 12,
            minute: 0,
            interval_value: 30,
            interval_unit: "minutes"
        },
        create_new_account: 1,
        pull_query: "SELECT Id, AccountID, Title, Level__c, Email, Phone, Salutation, FirstName, LastName FROM Contact WHERE (IC_Tracked__c = false)",
        tag_old_lead: {
            "IC_AgenticWorkflow__c": "Champion Tracking",
            "IC_Tracked__c": true
        }
    }
})

const lastRecordProcessedAtom = atom({
    key: "lastRecordProcessed",
    default: null
})

const currentProcessingRecordAtom = atom({
    key: "currentProcessingRecord",
    default: null
})

const sfColumnInfoAtom = atom({
    key: "sfColumnInfo",
    default: {}
})

const toggleTestAtom = atom({
    key: "toggleTest",
    default: false
})

const championActiveHeadAtom = atom({
    key: "championActiveHead",
    default: 0
})

const workflowObjectAtom = atom({
    key: "workflowObject",
    default: "Account"
})

const segmentNameAtom = atom({
    key: "segmentName",
    default: "",
});

const segmentsAtom = atom({
    key: "segments",
    default: [
        {
            name: "Everyone Else",
            des: "All users who don't fall into one of the above segments",
        },
    ],
});

const baseActiveAtom = atom({
    key: "baseActive",
    default: 0
})

export {
  championEmailListAtom,
  championFocusNodeIdAtom,
  championTrackingDataAtom,
  EmailListIndexAtom,
  workflowDataAtom,
  lastRecordProcessedAtom,
  currentProcessingRecordAtom,
  sfColumnInfoAtom,
  toggleTestAtom,
  championActiveHeadAtom,
  workflowObjectAtom,
  segmentNameAtom,
  segmentsAtom,
  baseActiveAtom
};
