import { Card } from 'antd'
import React from 'react'
import RecipeHeader from '../../components/RecipeComponents/RecipeHeader.jsx'
import RecipeBody from '../../components/RecipeComponents/RecipeBody.jsx'

const Recipes = () => {
  return (
    <Card className='my-4 mx-10 shadow-md' >
      <div className='flex flex-col gap-4 justify-center px-7'>
        <RecipeHeader />
        <RecipeBody />
      </div>
    </Card>
  )
}

export default Recipes