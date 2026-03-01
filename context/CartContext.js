import React, {createContext, useState} from "react";

//create context
export const CartContext = createContext();

//create Provider
export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    //Add to cart
    const addToCart = (product) => {
        setCart([...cart, product]);
    };

    //Remove from cart
    const removeFromCart = (id) => {
        setCart(cart.filter( item => item.id !==id));
    };

    return(
        <CartContext.Provider value={{cart, addToCart, removeFromCart}}>
            {children}
        </CartContext.Provider>
    )

}

