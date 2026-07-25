export const cartReducer = (state, { type, payload }) => {
  switch (type) {
    case "ADD_TO_CART": {
      const product = { ...(payload.product || {}), quantity: 1 };
      return {
        ...state,
        cart: [...state.cart, product],
      };
    }

    case "ADD_TO_WISHLIST": {
      const existing = state.wishlist.find((p) => p.id === payload.product?.id);
      if (existing) {
        return state;
      }
      const product = { ...(payload.product || {}) };
      return {
        ...state,
        wishlist: [...state.wishlist, product],
      };
    }

    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((p) => p.id !== payload.id),
      };

    case "INCREMENT_QTY":
      return {
        ...state,
        cart: state.cart.map((p) =>
          p.id === payload.id ? { ...p, quantity: (p.quantity || 1) + 1 } : p,
        ),
      };

    case "DECREMENT_QTY":
      return {
        ...state,
        cart: state.cart.map((p) =>
          p.id === payload.id
            ? { ...p, quantity: Math.max(1, (p.quantity || 1) - 1) }
            : p,
        ),
      };

    case "MOVE_TO_WISHLIST": {
      const item = state.cart.find((p) => p.id === payload.id);
      return {
        ...state,
        cart: state.cart.filter((p) => p.id !== payload.id),
        wishlist: item
          ? state.wishlist.some((p) => p.id === item.id)
            ? state.wishlist
            : [...state.wishlist, { ...item, quantity: undefined }]
          : state.wishlist,
      };
    }

    case "REMOVE_FROM_WISHLIST":
      return {
        ...state,
        wishlist: state.wishlist.filter((p) => p.id !== payload.id),
      };

    case "MOVE_TO_CART_FROM_WISHLIST": {
      const item = state.wishlist.find((p) => p.id === payload.id);
      const existingCartItem = state.cart.find((p) => p.id === payload.id);
      return {
        ...state,
        wishlist: state.wishlist.filter((p) => p.id !== payload.id),
        cart: item
          ? existingCartItem
            ? state.cart.map((p) =>
                p.id === payload.id
                  ? { ...p, quantity: (p.quantity || 1) + 1 }
                  : p,
              )
            : [...state.cart, { ...item, quantity: 1 }]
          : state.cart,
      };
    }

    default:
      return state;
  }
};
