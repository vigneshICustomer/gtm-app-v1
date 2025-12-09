import { Input, Modal, Select, message } from 'antd'
import React from 'react'
import { useRecoilState, useRecoilValue, useSetRecoilState } from 'recoil'
import { activeEnrichTemplateAtom, templateNameAtom, entityAtom, openFieldAtom, selectedEnrichDestinationAtom, selectedoGraphAtom, isEnrichTemplateCreateModalVisible, refreshEnrichTemplateData } from '../../../store'
import { saveEnrichTemplateDraft } from '../../../services/Settings'
import { getTenantId, getUserName } from '../../../helpers/utilFunctions'
import { loginToken } from '../../../store/atoms/AuthUserAtoms'

const EnrichTemplateName = ({isNameModalOpen, handleCloseNameModal, templateId, resetForm}) => {
    const [activeEnrichTemplate, setActiveEnrichTemplate] = useRecoilState(activeEnrichTemplateAtom)
    const [entity, setEntity] = useRecoilState(entityAtom)
    const [openField, setOpenField] = useRecoilState(openFieldAtom)
    const [selectedoGraph, setSelectedoGraph] = useRecoilState(selectedoGraphAtom)
    const [selectedEnrichDestination, setSelectedEnrichDestination] = useRecoilState(selectedEnrichDestinationAtom)
    const [templateName, setTemplateName] = useRecoilState(templateNameAtom)
    const [isEnrichTempCreateModalVisible, setIsEnrichTempCreateModalVisible] = useRecoilState(isEnrichTemplateCreateModalVisible)
    const setRefreshEnrichTempData = useSetRecoilState(refreshEnrichTemplateData)  
    const jwtToken = useRecoilValue(loginToken)
    const onChange = (e) => {
        console.log(e.target.value)
        setTemplateName({
            ...templateName,
            name: e.target.value,
        })
    }
    const handleChange = (e) => {
        console.log(e)
        setTemplateName({
            ...templateName,
            integration: e
        })
    }
    const handleOk = async () => {
        console.log({templateName})
        const payload = {
            templateId,
            owner: getUserName(jwtToken),
            tenant_id: getTenantId(jwtToken),
            name: templateName.name,
            integration: templateName.integration,
            step: activeEnrichTemplate,
            entity,
            openField,
            selectedoGraph,
            selectedEnrichDestination
          }

          try {
            // setIsNameModalOpen(true)
            const response = await saveEnrichTemplateDraft(payload)
            console.log(response)
            if(response?.data?.status === "success"){
                message.success('Saved successfully')
                resetForm()
                handleCloseNameModal()
                setIsEnrichTempCreateModalVisible(false)
            } else {
                throw Error(response?.data?.message)
            }
          } catch (error) {
            console.error('Error saving draft:', error)
            // Show an error message
            message.error('Error saving draft')
          } finally {
            console.log("Is it coming here!");
            setRefreshEnrichTempData(Date.now())
          }

    }

  return (
    <Modal title="Save Template" open={isNameModalOpen} onOk={handleOk} onCancel={handleCloseNameModal} className='flex flex-col gap-2 my-6 w-[20vw]'>
        <p className='body_Regular !font-bold text-primary'>
            Name of your Template
        </p>
        <Input 
            onChange={onChange}
        />
        {activeEnrichTemplate > 1 && (
            <>
                <p className='body_Regular !font-bold text-primary'>
                    Integration
                </p>
                <Select
                    options={["Salesforce", "Snowflake", "Hubspot", "Google Analytics", "Microsoft Dynamics", "Marketo"]?.map(item => (
                        { label: item, value: item }
                    ))}
                    defaultValue={"Salesforce"}
                    onChange={handleChange}
                />
            </>
        )}
    </Modal>
  )
}

export default EnrichTemplateName