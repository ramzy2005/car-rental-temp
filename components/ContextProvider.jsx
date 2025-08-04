"use client"
import React, { createContext, useReducer, useState } from 'react'
import CartReducer from '@/components/CartReducer'

export const CartContext = createContext()

const ContextProvider = ({children}) => {
    const [cart, dispatch] = useReducer(CartReducer, [])
    const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <CartContext.Provider value={{cart, dispatch, isCartOpen, setIsCartOpen}}>
        {children}
    </CartContext.Provider>
  )
}

export default ContextProvider
