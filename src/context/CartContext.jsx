import { useState, useContext, createContext } from "react";

export const CarritoContext = createContext();

export const useCarrito = () => {
    const context = useContext(CarritoContext);
    if(!context){
        throw new Error('useCart debe ser usado dentro de un CartProvider');
    }
    return context
}

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    
    const addToCart = (product) => {
        const itemInCart = cart.find(item => item.id === product.id);
        if (itemInCart) {
            const updatedCart = cart.map(item =>
                item.id === product.id
                    ? { ...item, cantidad: item.cantidad + 1 }
                    : item
            );
            console.log(updatedCart)
            setCart(updatedCart);
        } else {
            setCart(prevCart => [...prevCart, { ...product, cantidad: 1 }]);
        }
    };

    const removeFromCart = (product) => {
        const itemInCart = cart.find(item => item.id === product.id);
        if (itemInCart) {
            const updatedCart = cart.map(item =>
                item.id === product.id
                    ? { ...item, cantidad: item.cantidad - 1 }
                    : item
                
            )
            .filter(item => item.cantidad > 0);
            setCart(updatedCart);
        }
    };

    const deleteItem = (id) => {
        const itemInCart = cart.find(item => item.id === id);
        if (itemInCart) {
            prevCart.filter(item => item.id != id);
            setCart(updatedCart);
        }
    };

    const getItemQuantity = (id) => {
        const itemInCart = cart.find(item => item.id === id);
        return itemInCart ? itemInCart.cantidad : 0
    };

    const clearCart = () => { setCart([]); };

    const getCartQuantity = () => {
        return cart.reduce((acc, item) => acc + item.cantidad, 0);
    };

    const getCartTotal = () => {
        return cart.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
    };

    return (
        <CarritoContext.Provider value={{ 
            cart, 
            addToCart, 
            removeFromCart,
            clearCart,
            getCartQuantity, 
            getCartTotal,
            getItemQuantity,
            deleteItem
        }}>
                {children}
        </CarritoContext.Provider>
    );
}


