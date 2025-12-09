import React, { useEffect } from 'react'
import AgentTopBar from '../../components/AgentTopBar/AgentTopBar'
import AgentMainComponent from '../../components/AgentMainComponent/AgentMainComponent'
import { useSetRecoilState } from 'recoil'
import { currentProcessingRecordAtom, lastRecordProcessedAtom, workflowDataAtom } from '../../store/atoms/ChampionTrackingAtoms'

const Gallery = () => {
  const setWorkflowData = useSetRecoilState(workflowDataAtom)
  const setLastRecordProcessed = useSetRecoilState(lastRecordProcessedAtom)
  const setCurrentProcessingRecord = useSetRecoilState(currentProcessingRecordAtom)

  useEffect(() => {
    setWorkflowData(null)
    setLastRecordProcessed(null)
    setCurrentProcessingRecord(null)
  }, [])

  return (
    <div className='px-11 mt-4'>
      <AgentTopBar />
      <AgentMainComponent />
    </div>
  )
}

export default Gallery