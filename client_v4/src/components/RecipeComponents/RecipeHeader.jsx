import React from 'react'

const RecipeHeader = () => {
  return (
    <div className='border-b border-b-2 pb-2 flex flex-col gap-2 justify-center'>
        <p className='text-primary !font-bold h4_Medium'>Prediction Recipes</p>
        <p className='h5_Medium text-secondary'>iCustomer can help automatically set up popular use cases in your account. Choose a recipe below to get started.</p>
    </div>
  )
}

export default RecipeHeader