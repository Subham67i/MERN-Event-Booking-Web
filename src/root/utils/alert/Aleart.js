import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import * as alertReducer from '../../../redux/aleart/aleartReducer'

const  Aleart = () => {

    let alertList = useSelector((state)=>{
          return state[alertReducer.alertFeatureKey]
    })

    
  return (
   <>
    {
     alertList.length > 0 ? <div>
          <div className={`alert alert-${alertList[0].color} alert-dismissible  animated zoomIn m-2`}>
        {
         alertList.map((alert)=>{
            return (
              <>
               <small className='font-weight-bold'>{alert.message} </small>
              </>
            )
          })
        }
     </div>
      
      </div> : null
    }
    

   </>
  ) 
}

export default Aleart