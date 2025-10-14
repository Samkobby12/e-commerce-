
import { createContext, useContext, useState } from "react"

const CartContext = createContext(); // create Context hook is initialized..


// function Provider component to wrap the whole APp
function CartProvider({ children }) {
    const [cart, setCart] = useState([]); // Cart state holds products (usestate is initialize)
     

    // function to add a Item to cart
    const addToCart = (product) => {
        setCart((prevCart) => {
          const existing = prevCart.find((item) => item.id === product.id);
          if (existing) {
            return prevCart.map((item) =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            );
          } else{
            return [...prevCart, { ...product, quantity: 1 }];
          }
         
        });
      };
    //Function to remove product by Id
    const removeFromCart = (productid) => {
        setCart((prevCart) => prevCart.filter((item) => item.id !== productid));
    };

    //Update Quantity (+ -)
    const updateCartItem =(productid, newQuantity) => {
        if (newQuantity <= 0) {
            removeFromCart(productid);
            return;
        }
        setCart((prevCart) => prevCart.map((item) => item.id === productid ? { ...item, quantity: newQuantity } : item)
        );
    };

    return(
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateCartItem }}>
            {children}
        </CartContext.Provider>
    )

}
//Hook for easier usage
export function useCart() {
    return useContext(CartContext);
}// useCart is a Hook type function

export default CartProvider;