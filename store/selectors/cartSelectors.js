// export const cartTotalPriceSelector = (state) => {
//   return state.cart.cartItems.reduce(
//     (total, cartItem) =>
//       (total +=
//         (cartItem?.dprice
//           ? cartItem?.dprice?.slice(0, -3)
//           : cartItem.price.deliveryPrice
//           ? cartItem.price.deliveryPrice
//           : cartItem.price.salePrice) * cartItem.quantity),
//     0
//   )
// }

// export const cartItemsTotalQuantitySelector = (state) => {
//   return state.cart.cartItems.reduce(
//     (total, cartItem) => (total += cartItem.quantity),
//     0
//   )
// }






// store/selectors/cartSelectors.js

export const cartTotalPriceSelector = (state) => {
  const items = state.cart?.cartItems || []
  return items.reduce((total, item) => {
    if (item.type === 'modifier') return total
    const price = item?.dprice
      ? parseFloat(item.dprice)
      : item?.price?.deliveryPrice || item?.price?.salePrice || 0
    return total + price * (item.quantity || 1)
  }, 0)
}

export const cartItemsTotalQuantitySelector = (state) => {
  const items = state.cart?.cartItems || []
  return items
    .filter((i) => i.type !== 'modifier')
    .reduce((sum, item) => sum + (item.quantity || 1), 0)
}