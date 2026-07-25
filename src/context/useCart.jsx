import { useContext } from "react";
import { CartContext } from "./cart-context-store";

export const useCart = () => useContext(CartContext);
