import React from 'react'
import { EditOutlined, DeleteOutlined } from "@ant-design/icons"

const SegmentHelper = ({ name, des }) => {
  return (
    <div className='bg-gray-200 pl-6 border rounded-md'>
      <div className='bg-white p-4 flex items-center justify-between'>
        <div className='flex flex-col justify-center gap-0.5'>
          <p className='body_Regular text-character'>{name}</p>
          <p className='text-sm text-secondary'>{des}</p>
        </div>
        {
          !des && (
            <div className='flex items-center gap-4'>
              <EditOutlined className='cursor-pointer hover:scale-110 duration-300 ease-in-out hover:shadow-lg'/>
              <DeleteOutlined className='cursor-pointer hover:scale-110 duration-300 ease-in-out text-red-500 hover:shadow-lg'/>
            </div>
          )
        }
      </div>
    </div>
  )
}

export default SegmentHelper