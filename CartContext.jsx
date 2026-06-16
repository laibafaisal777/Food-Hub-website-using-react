import { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    const addToCart = (item) => setCart([...cart, item]);
    const removeFromCart = (id) => setCart(cart.filter(item => item.id !== id));
    
    const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, totalAmount, setCart }}>
            {children}
        </CartContext.Provider>
    );
};