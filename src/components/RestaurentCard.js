import React from 'react'

export const RestaurentCard = ({resData}) => {
  console.log("resData---", resData)
  return (
    <div className='res-card'>
        <img alt='res-logo' className='res-logo'></img>
        <h3>{resData.info.name}</h3>
        <h4>{resData.info.cuisines}</h4>
        <h4>{resData.info.avgRating}</h4>
        <h4></h4>

    </div>
  )
}
