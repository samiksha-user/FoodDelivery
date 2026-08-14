import { useEffect, useState } from "react";
import { food_list } from "../assets/assets";
import { StoreContext } from "./StoreContextObj";

const readStorage = (key, fallback) => {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch {
        return fallback;
    }
};

const StoreContextProvider = (props) => {

    const [cartItems, setCartItems] = useState(() => readStorage("cartItems", {}));
    const [orders, setOrders] = useState(() => readStorage("orders", []));
    const [user, setUser] = useState(() => readStorage("user", null));
    const [showLogin, setShowLogin] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }, [cartItems]);

    useEffect(() => {
        localStorage.setItem("orders", JSON.stringify(orders));
    }, [orders]);

    useEffect(() => {
        localStorage.setItem("user", JSON.stringify(user));
    }, [user]);

    const addToCart = (itemId) => {
        if (!itemId) return;
        setCartItems(prev => ({
            ...prev,
            [itemId]: (prev[itemId] || 0) + 1
        }));
    };

    const removeFromCart = (itemId) => {
        if (!itemId) return;
        setCartItems(prev => {
            const currentCount = prev[itemId] || 0;
            if (currentCount <= 1) {
                const updated = { ...prev };
                delete updated[itemId];
                return updated;
            }
            return { ...prev, [itemId]: currentCount - 1 };
        });
    };

    const removeItemFromCart = (itemId) => {
        setCartItems(prev => {
            const updated = { ...prev };
            delete updated[itemId];
            return updated;
        });
    };

    const clearCart = () => setCartItems({});

    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const item in cartItems) {
            if (cartItems[item] > 0) {
                const itemInfo = food_list.find(product => product._id === item);
                if (itemInfo) {
                    totalAmount += itemInfo.price * cartItems[item];
                }
            }
        }
        return totalAmount;
    };

    const placeOrder = (formData) => {
        const items = food_list
            .filter(item => cartItems[item._id] > 0)
            .map(item => ({ ...item, quantity: cartItems[item._id] }));

        const order = {
            _id: `ORD${Date.now()}`,
            items,
            amount: getTotalCartAmount() + 2,
            address: formData,
            status: "Food Processing",
            date: new Date().toLocaleString()
        };

        setOrders(prev => [order, ...prev]);
        setCartItems({});
        return order;
    };

    const updateOrderStatus = (orderId) => {
        const statusFlow = ["Food Processing", "Out for delivery", "Delivered"];
        setOrders(prev => prev.map(order => {
            if (order._id !== orderId) return order;
            const nextIndex = (statusFlow.indexOf(order.status) + 1) % statusFlow.length;
            return { ...order, status: statusFlow[nextIndex] };
        }));
    };

    const login = (userData) => setUser(userData);
    const logout = () => setUser(null);

    const contextValue = {
        food_list,
        cartItems,
        setCartItems,
        addToCart,
        removeFromCart,
        removeItemFromCart,
        clearCart,
        getTotalCartAmount,
        placeOrder,
        orders,
        updateOrderStatus,
        user,
        login,
        logout,
        showLogin,
        setShowLogin,
        searchQuery,
        setSearchQuery
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {props.children}
        </StoreContext.Provider>
    );
};

export default StoreContextProvider;
