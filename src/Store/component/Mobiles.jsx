import React from 'react'
import { mobileData } from '../data/proData'
const Mobiles = () => {
  const firstFiveImages=mobileData.slice(0,5)
  return (
    <>
        <div className="proTitle">
    <h2>Mobiles</h2>
    </div>
    <div className='proSection'>
      {
    firstFiveImages.map((item)=>{
        return(
          <div className='imgBox'>
            <img className='proImg' src={item.image} alt="not comming" />
          </div>
        )
      })
      }
    </div>
    </>
  )
}

export default Mobiles