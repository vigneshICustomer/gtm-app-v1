import React from 'react'
import logoWOname from '../../assets/images/logoWOname.png'

const HeaderComp = () => {
  return (
    <div className='flex justify-start items-center gap-1 border-b border-b-1 border-[#2966BC] w-[106%] -ml-1 px-1'>
        <img src={logoWOname} alt="logo" width={12} />
        <div className='flex flex-col justify-center items-start text-[8px]'>
            <p>Agent Name</p>
            <p>v 1.0</p>
        </div>    
    </div>
  )
}

export default HeaderComp