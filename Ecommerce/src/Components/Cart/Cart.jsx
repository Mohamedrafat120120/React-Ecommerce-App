import React, { createContext, useContext } from 'react'

const cart=createContext()
export const CartProvider = ({childern}) => {
  
  return (
    <>
    
    <cart.Provider values={}>{childern}</cart.Provider>
    </>
  )
}
