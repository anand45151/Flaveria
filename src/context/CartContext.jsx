import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem('cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (item, quantity = 1, variant = 'regular') => {
        setCartItems(prevItems => {
            const existingItemIndex = prevItems.findIndex(
                i => i._id === item._id && i.variant === variant
            );

            if (existingItemIndex > -1) {
                const updatedItems = [...prevItems];
                updatedItems[existingItemIndex].quantity += quantity;
                return updatedItems;
            } else {
                return [...prevItems, { ...item, quantity, variant }];
            }
        });
    };

    const removeFromCart = (itemId, variant = 'regular') => {
        setCartItems(prevItems => 
            prevItems.filter(i => !(i._id === itemId && i.variant === variant))
        );
    };

    const updateQuantity = (itemId, quantity, variant = 'regular') => {
        if (quantity <= 0) {
            removeFromCart(itemId, variant);
            return;
        }

        setCartItems(prevItems => {
            return prevItems.map(item => 
                (item._id === itemId && item.variant === variant)
                    ? { ...item, quantity }
                    : item
            );
        });
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const getCartTotal = () => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    const getCartCount = () => {
        return cartItems.reduce((count, item) => count + item.quantity, 0);
    };

    const getItemQuantity = (itemId) => {
        const item = cartItems.find(i => i._id === itemId);
        return item ? item.quantity : 0;
    };

    return (
        <CartContext.Provider value={{
            cartItems,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            getCartTotal,
            getCartCount,
            getItemQuantity
        }}>
            {children}
        </CartContext.Provider>
    );
};
