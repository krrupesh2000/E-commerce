import { useReducer, useEffect } from "react";
import { cartReducer } from "../reducers/cartReducer";
import { CartContext } from "./cart-context-store";

const CartProvider = ({ children }) => {
  const initializer = () => {
    try {
      const fromStorage = JSON.parse(localStorage.getItem("cart"));
      if (Array.isArray(fromStorage)) {
        return { cart: fromStorage, wishlist: [] };
      }
      return {
        cart: Array.isArray(fromStorage?.cart) ? fromStorage.cart : [],
        wishlist: Array.isArray(fromStorage?.wishlist)
          ? fromStorage.wishlist
          : [],
      };
    } catch {
      return { cart: [], wishlist: [] };
    }
  };

  const [state, cartDispatch] = useReducer(cartReducer, undefined, initializer);
  useEffect(() => {
    try {
      localStorage.setItem(
        "cart",
        JSON.stringify({ cart: state.cart, wishlist: state.wishlist }),
      );
    } catch (e) {
      console.error("Error saving cart to localStorage", e);
    }
  }, [state.cart, state.wishlist]);

  return (
    <CartContext.Provider
      value={{ cart: state.cart, wishlist: state.wishlist, cartDispatch }}
    >
      {children}
    </CartContext.Provider>
  );
};

export { CartProvider };
