export const getTotalCartAmmount = (cart) =>
  Array.isArray(cart) && cart.length > 0
    ? cart.reduce((acc, cur) => acc + (cur.price || 0) * (cur.quantity || 1), 0)
    : 0;
