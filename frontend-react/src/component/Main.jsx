import React from 'react'
import Button from "./Button";
const main = () => {
  return (
    <>
   <div className="container py-5">
     <div className='p-5 text-center  rounded-3 bg-light-dark'>
        <h1 className='text-light'>Stock Prediction Portal</h1>
        <p className='text-light'>Predict the future of stocks with our cutting-edge machine learning models. Our portal provides accurate and timely predictions to help you make informed investment decisions. Stay ahead of the market and maximize your returns with our user-friendly interface and powerful analytics tools.</p>
        <Button text='Login' />
     </div>
   </div>
   </>
  )
}

export default main