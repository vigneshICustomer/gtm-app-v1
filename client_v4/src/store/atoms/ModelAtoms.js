import { atom } from "recoil";

const activeCreateModelStepAtom = atom({
  key: "activeCreateModelStep",
  default: 0,
});

const refreshModelsDataAtom = atom({
    key: "refreshModelData",
    default: Date.now()
})

const selectedSourceAtom = atom({
    key: "selctedSource",
    default: {}
})

const isCreateModelAtom = atom({
    key: "isCreateModel",
    default: false
})

const showPreviewResultsAtom = atom({
    key: 'showPreviewResults',
    default: false
})

const previewResultsAtom = atom({
    key: 'previewResults',
    default: []
})

const previewColumnsAtom = atom({
    key: 'previewColumns',
    default: []
})

const previewSqlQueryAtom = atom({
    key: 'previewSqlQuery',
    default: 'SELECT * FROM ${selectedSource.schema}.${selectedSource.name}'
})

export {
    activeCreateModelStepAtom,
    selectedSourceAtom,
    isCreateModelAtom,
    showPreviewResultsAtom,
    previewResultsAtom,
    previewColumnsAtom,
    previewSqlQueryAtom,
    refreshModelsDataAtom
};
