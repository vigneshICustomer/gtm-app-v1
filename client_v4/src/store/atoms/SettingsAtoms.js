import { atom } from "recoil";

const activeEnrichTemplateAtom = atom({
    key: "activeEnrichTemplate",
    default: 0
})

const entityAtom = atom({
    key: "entity",
    default: null
})

const openFieldAtom = atom({
    key: "openField",
    default: null
})

const openDestinationAtom = atom({
    key: "openDestination",
    default: "Salesforce"
})

const selectedoGraphAtom = atom({
    key: "selectedoGraph",
    default: []
})

const selectedEnrichDestinationAtom = atom({
    key: "selectedEnrichDestination",
    default: { system: "Salesforce", object: "Account" }
})

const templateNameAtom = atom({
    key: "templateName",
    default: {integration: "Salesforce"}
})

const isEnrichTemplateCreateModalVisible = atom({
    key: "isEnrichTemplateModalVisible",
    default: false
})

const isEnrichTemplateDemoModalVisible = atom({
    key: "isEnrichTemplateDemoModalVisible",
    default: false
})

const refreshEnrichTemplateData = atom({
    key: 'refreshEnrichTemplateData',
    default: Date.now()
})

export {
    activeEnrichTemplateAtom,
    entityAtom,
    openFieldAtom,
    openDestinationAtom,
    selectedoGraphAtom,
    selectedEnrichDestinationAtom,
    templateNameAtom,
    isEnrichTemplateCreateModalVisible,
    isEnrichTemplateDemoModalVisible,
    refreshEnrichTemplateData
}