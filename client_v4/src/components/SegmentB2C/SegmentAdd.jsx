import React, { useState } from 'react'
import { CheckOutlined, CloseOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons"
import DropdownWithSearch from './DropdownWithSearch'
import FilterSegment from './FilterSegment'
import AgentCustomBtn from '../AgentCustomBtn/AgentCustomBtn'
import { Input } from 'antd'
import { useRecoilState, useSetRecoilState } from 'recoil'
import { baseActiveAtom, segmentNameAtom } from '../../store/atoms/ChampionTrackingAtoms'

const SegmentAdd = () => {
  const setBaseActive = useSetRecoilState(baseActiveAtom)

  const [selectedItem, setSelectedItem] = useState("")
  const [segmentEdit, setSegmentEdit] = useState(false)
  const [inputVal, setInputVal] = useState("")

  const [segmentName, setSegmentName] = useRecoilState(segmentNameAtom)

  const onChange = (e) => {
    setInputVal(e.target.value)
  }

  const handleEdit = (type) => {
    if (type === "save") {
      setSegmentName(inputVal)
    } else {
      setInputVal("")
    }
    setSegmentEdit(!segmentEdit)
  }

  return (
    <div className='flex flex-col justify-center gap-4'>
        <div className='flex items-center gap-2'>
            <p className='text-secondary text-sm cursor-pointer hover:scale-110 duration-300 ease-in-out hover:text-gray-600' onClick={() => setBaseActive(0)}>Segment</p>
            <p className='text-secondary text-sm'>/</p>
            <p className='text-gray-600 text-sm'>{segmentName || "Segment 1"}</p>
        </div>
        <div className='flex flex-col justify-center gap-1'>
            <div className='flex items-center gap-3'>
              {segmentEdit ? (
                <>
                  <Input autoFocus className='w-1/3' onChange={onChange} defaultValue={segmentName} onPressEnter={() => handleEdit("save")}/>
                  <CheckOutlined 
                    className='cursor-pointer hover:scale-110 duration-300 ease-in-out hover:shadow-lg text-main-green'
                    onClick={() => handleEdit("save")}
                  />
                  <CloseOutlined 
                    className='cursor-pointer hover:scale-110 duration-300 ease-in-out hover:shadow-lg text-red-500'
                    onClick={() => handleEdit("cancel")}
                  />
                </>
              ) : (
                <>
                  <p className='text-character h5_Regular'>{segmentName || "Segment 1"}</p>
                  <EditOutlined className='cursor-pointer hover:scale-110 duration-300 ease-in-out hover:shadow-lg' onClick={() => setSegmentEdit(!segmentEdit)} />
                </>
              )}
            </div>
            <p className='body_Regular text-secondary'>
                Filter down customers using anything in your underlying data
            </p>
        </div>
        {selectedItem && (
          <>
            <FilterSegment name={selectedItem?.label} icon={selectedItem?.icon} />
            <AgentCustomBtn otherClasses={"!bg-light-primary !w-fit !text-primary !px-3 !py-0.5"}>AND</AgentCustomBtn>
          </>
        )}
        <DropdownWithSearch setSelectedItem={setSelectedItem} />
    </div>
  )
}

export default SegmentAdd