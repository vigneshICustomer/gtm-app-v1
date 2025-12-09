import React, { useEffect, useState } from 'react'
import EnrichNavbar from './EnrichNavbar'
import SelectEntity from './SelectEntity'
import SelectoGraph from './SelectoGraph'
import MapFields from './MapFields'
import { activeEnrichTemplateAtom, entityAtom, openFieldAtom, selectedEnrichDestinationAtom, selectedoGraphAtom } from '../../../store'
import { useRecoilState, useSetRecoilState } from 'recoil'
import MapTable from './MapTable'
import { message } from 'antd'
import { saveEnrichTemplateDraft } from '../../../services/Settings'
import { templateNameAtom } from '../../../store'
import EnrichTemplateName from './EnrichTemplateName'

const EnrichModal = ({ templateId, handleCancel }) => {
  const [activeEnrichTemplate, setActiveEnrichTemplate] = useRecoilState(activeEnrichTemplateAtom)
  const [entity, setEntity] = useRecoilState(entityAtom)
  const [openField, setOpenField] = useRecoilState(openFieldAtom)
  const [selectedoGraph, setSelectedoGraph] = useRecoilState(selectedoGraphAtom)
  const [selectedEnrichDestination, setSelectedEnrichDestination] = useRecoilState(selectedEnrichDestinationAtom)
  const [templateName, setTemplateName] = useRecoilState(templateNameAtom)
  const [isLoading, setIsLoading] = useState(true)
  const [isNameModalOpen, setIsNameModalOpen] = useState(false);


  useEffect(() => {
    const loadSavedData = async () => {
      setIsLoading(true)
      try {
        // const savedData = await loadDraftData(templateId)
        const savedData = null
        if (savedData) {
          setActiveEnrichTemplate(savedData.step || 0)
          setEntity(savedData.entity || null)
          setOpenField(savedData.openField || null)
          setSelectedoGraph(savedData.selectedoGraph || [])
          setSelectedEnrichDestination(savedData.selectedEnrichDestination || { system: "Salesforce", object: "Account" })
        } else {
          resetForm()
        }
      } catch (error) {
        console.error('Error loading draft data:', error)
        resetForm()
      }
      setIsLoading(false)
    }

    loadSavedData()
  }, [templateId])

  const resetForm = () => {
    setActiveEnrichTemplate(0)
    setEntity(null)
    setOpenField(null)
    setSelectedoGraph([])
    setSelectedEnrichDestination({ system: "Salesforce", object: "Account" })
    setTemplateName({integration: 'Salesforce'})
  }

  const handleSave = async () => {
    try {
      setIsNameModalOpen(true)
    } catch (error) {
      console.error('Error saving draft:', error)
      message.error('Error saving draft')
    }
  }

  const handleNext = () => {
    setActiveEnrichTemplate(prev => Math.min(prev + 1, 3))
  }

  const handlePrevious = () => {
    setActiveEnrichTemplate(prev => Math.max(prev - 1, 0))
  }

  const handleCloseNameModal = () => {
    setIsNameModalOpen(false);
  };

  const components = [
    <SelectEntity templateId={templateId} />,
    <SelectoGraph templateId={templateId} />,
    <MapFields templateId={templateId} />,
    <MapTable templateId={templateId} />
  ]

  if (isLoading) {
    return <div>Loading...</div>
  }

  return (
    <div className="p-4 flex flex-col gap-4 items-center relative h-[80vh] w-[90vw]">
      {isNameModalOpen && <EnrichTemplateName resetForm={resetForm} isNameModalOpen={isNameModalOpen} handleCloseNameModal={handleCloseNameModal} templateId={templateId}/>}
      <EnrichNavbar />
      <div className="h-full w-full flex flex-col justify-center items-center">
        {components[activeEnrichTemplate]}  
      </div>
      {activeEnrichTemplate ?
        <div className="mt-4 flex justify-between w-full">
          <div>
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-primary text-white rounded"
            >
              Save Draft
            </button>
          </div>
          <div className='flex gap-4'>
            <button
              onClick={handlePrevious}
              disabled={activeEnrichTemplate === 0}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded disabled:opacity-50"
            >
              Previous
            </button>
            {activeEnrichTemplate < 3 ? (
              <button
                onClick={handleNext}
                className="px-4 py-2 bg-primary text-white rounded"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-green-700 text-white rounded"
              >
                Save Complete Template
              </button>
            )}
          </div>
          
        </div> : <></>
      }
    </div>
  )
}

export default EnrichModal