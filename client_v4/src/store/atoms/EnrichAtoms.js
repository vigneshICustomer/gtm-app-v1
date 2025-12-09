import { atom } from "recoil";

const enrichDataSourceAtom = atom({
    key: "enrichDataSource",
    default: [
        {
            key: '1',
            integration: 'Salesforce ',
            name: 'ICP Check Template',
            owner: 'David',
            dateCreated: '08/10/2024',
        },
        {
            key: '2',
            integration: 'Salesforce ',
            name: 'ICP Lead Enrich Template',
            owner: 'Tyler',
            dateCreated: '07/22/2024',
        },
        {
            key: '3',
            integration: 'Salesforce ',
            name: 'ICP Account Enrich Template',
            owner: 'David',
            dateCreated: '07/18/2024',
        },
        {
            key: '4',
            integration: 'Salesforce ',
            name: 'DS Advanced Lead Enrich Template',
            owner: 'David',
            dateCreated: '09/18/2024',
        },
    ]
})

export {
    enrichDataSourceAtom
}