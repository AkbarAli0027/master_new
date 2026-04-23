// import { cartActionTypes } from './cartActionTypes'

// export const addToCartAction = (product) => (dispatch) => {
//   dispatch({
//     type: cartActionTypes.ADD_TO_CART,
//     payload: product,
//   })
// }
// export const removeFromCartAction = (product) => (dispatch) => {
//   dispatch({
//     type: cartActionTypes.REMOVE_FROM_CART,
//     payload: product,
//   })
// }
// export const reduceCartItemQuantityAction = (product) => (dispatch) => {
//   dispatch({
//     type: cartActionTypes.REDUCE_CART_ITEM_QUANTITY,
//     payload: product,
//   })
// }
// export const clearCartAction = () => ({
//   type: cartActionTypes.CLEAR_CART,
// })
// export const setToCartAction = (product) => (dispatch) => {
//   dispatch({
//     type: cartActionTypes.SET_TO_CART,
//     payload: product,
//   })
// }

// store/actions/cartActions/cartActions.js

export const ADD_TO_CART = 'ADD_TO_CART'
export const REDUCE_CART_ITEM_QUANTITY = 'REDUCE_CART_ITEM_QUANTITY'
export const REMOVE_FROM_CART = 'REMOVE_FROM_CART'
export const CLEAR_CART = 'CLEAR_CART'

export const addToCartAction = (item) => ({
  type: ADD_TO_CART,
  payload: item,
})

export const reduceCartItemQuantityAction = (item) => ({
  type: REDUCE_CART_ITEM_QUANTITY,
  payload: item,
})

export const removeFromCartAction = (item) => ({
  type: REMOVE_FROM_CART,
  payload: item,
})

export const clearCartAction = () => ({
  type: CLEAR_CART,
})
