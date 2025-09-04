import {  createContext, useContext, useState } from "react";


const CartContext=createContext();

 export const CartProvider=({Children})=>{
  const [cartItems,setCartItem]=useState([])

  const addToCart=(item)=>{
    setCartItem([...cartItems,item])
  }

  const removeFromCart=(item)=>{
    setCartItem(cartItems.filter((apple)=>apple!==item))
  }
  return(
    <CartContext.Provider value={{cartItems,addToCart,removeFromCart}}>
      {Children}
    </CartContext.Provider>
  )
}
export const useCart=  ()=>{
  return useContext(CartContext);
}