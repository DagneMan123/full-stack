import React, { createContext, useEffect, useState } from "react";

export const ShopContext = createContext(null);

const ShopContextProvider = (props) => {
  const [all_product, setAll_Product] = useState([]);
  const [cartItems, setCartItems] = useState({});
  const [loading, setLoading] = useState(false);
  
  // Load cart data from server when user is authenticated
  useEffect(() => {
    if(localStorage.getItem('auth-token')) {
      fetchCartData();
    }
  }, []);

  const fetchCartData = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:4000/getcart', {
        method: 'GET',
        headers: {
          'auth-token': `${localStorage.getItem('auth-token')}`,
          'Content-Type': 'application/json',
        },
      });
      
      if (response.ok) {
        const cartData = await response.json();
        console.log("Fetched cart data:", cartData);
        setCartItems(cartData || {});
      } else {
        console.error("Failed to fetch cart data");
      }
    } catch (error) {
      console.error("Failed to fetch cart data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch all products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:4000/allproducts');
        if (response.ok) {
          const data = await response.json();
          console.log("Fetched products:", data);
          setAll_Product(data);
        }
      } catch (error) {
        console.error("Failed to fetch products:", error);
      }
    };

    fetchProducts();
  }, []);

  const addToCart = async (itemId) => {
    console.log("Adding to cart, itemId:", itemId);
    
    // Update local state immediately for better UX
    setCartItems((prev) => ({
      ...prev, 
      [itemId]: (prev[itemId] || 0) + 1
    }));
    
    if(localStorage.getItem('auth-token')) {
      try {
        const response = await fetch('http://localhost:4000/addtocart', {
          method: 'POST',
          headers: {
            'Accept': 'application/json',
            'auth-token': `${localStorage.getItem('auth-token')}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({"itemId": itemId}),
        });
        
        const data = await response.json();
        console.log("Add to cart response:", data);
        
        // Update with server data to ensure sync
        if (data.success) {
          setCartItems(data.cartData);
        }
      } catch (error) {
        console.error("Failed to add to cart:", error);
        // Revert local state if API call fails
        setCartItems((prev) => ({
          ...prev, 
          [itemId]: Math.max(0, (prev[itemId] || 0) - 1)
        }));
      }
    }
  };

  const removeFromCart = async (itemId) => {
    console.log("Removing from cart, itemId:", itemId);
    
    setCartItems((prev) => ({
      ...prev, 
      [itemId]: Math.max(0, (prev[itemId] || 0) - 1)
    }));
    
    if(localStorage.getItem('auth-token')) {
      try {
        const response = await fetch('http://localhost:4000/removefromcart', {
          method: 'POST',
          headers: {
            'Accept': 'application/json',
            'auth-token': `${localStorage.getItem('auth-token')}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({"itemId": itemId}),
        });
        
        const data = await response.json();
        console.log("Remove from cart response:", data);
        
        if (data.success) {
          setCartItems(data.cartData);
        }
      } catch (error) {
        console.error("Failed to remove from cart:", error);
        setCartItems((prev) => ({
          ...prev, 
          [itemId]: (prev[itemId] || 0) + 1
        }));
      }
    }
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for(const itemId in cartItems) {
      if(cartItems[itemId] > 0) {
        let itemInfo = all_product.find((product) => product.id === Number(itemId));
        if (itemInfo) {
          totalAmount += itemInfo.new_price * cartItems[itemId];
        }
      }
    }
    return totalAmount;
  };
  
  const getTotalCartItems = () => {
    let totalItem = 0;
    for(const itemId in cartItems) {
      if(cartItems[itemId] > 0) {
        totalItem += cartItems[itemId];
      }
    }
    return totalItem;
  };

  // Get cart count for a specific product
  const getCartItemCount = (itemId) => {
    return cartItems[itemId] || 0;
  };

  const contextValue = {
    getTotalCartItems, 
    getTotalCartAmount, 
    getCartItemCount,
    all_product, 
    cartItems, 
    addToCart, 
    removeFromCart,
    fetchCartData,
    loading
  };

  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;