import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getbrands } from '../../Redux/Redux'

export const BrandsPage = () => {

  const dispatch = useDispatch()

  const { brands, is_loading } = useSelector(({brand}) => brand)

  useEffect(() => {
    dispatch(getbrands())
  }, [])

  return (
    <>
      <div className='container grid grid-cols-4  gap-8 mt-30 mb-30'>
      {is_loading ? (
        <p>Loading...</p>
      ) : (
        brands.map((b, index) => (
           
          <h3 key={index}>{b}</h3>
        ))
      )}
      </div>
    </>
  )
}